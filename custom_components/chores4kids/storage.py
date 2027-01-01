from __future__ import annotations
from dataclasses import dataclass, asdict, field, replace
from typing import Any, Dict, List, Optional
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util
from calendar import monthrange
from datetime import date, timedelta, datetime, timezone
from uuid import uuid4
import os
import asyncio
import unicodedata
import re

from .const import STORAGE_KEY, STORAGE_VERSION

STATUS_ASSIGNED = "assigned"
STATUS_IN_PROGRESS = "in_progress"
STATUS_AWAITING = "awaiting_approval"
STATUS_APPROVED = "approved"
STATUS_REJECTED = "rejected"

STATUSES = {STATUS_ASSIGNED, STATUS_IN_PROGRESS, STATUS_AWAITING, STATUS_APPROVED, STATUS_REJECTED}


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    value = re.sub(r"[^a-zA-Z0-9]+", "_", value).strip("_")
    return value.lower() or "child"

@dataclass
class Child:
    id: str
    name: str
    points: int = 0
    slug: str = ""
    lifetime_earned: int = 0
    monthly_earned: int = 0
    weekly_earned: int = 0
    last_earned_month: str = ""
    last_earned_week: str = ""

@dataclass
class Category:
    id: str
    name: str
    # Optional hex color (e.g. "#ff0000") used for UI chips. Empty means "no custom color".
    color: str = ""

@dataclass
class Task:
    id: str
    title: str
    points: int
    assigned_to: Optional[str] = None
    status: str = STATUS_ASSIGNED
    description: str = ""
    created: str = ""
    due: Optional[str] = None
    approved_at: Optional[str] = None
    icon: str = ""
    # Weekly repetition: 0=Mon .. 6=Sun (local time). If set, a fresh task is auto-created and assigned on those days.
    repeat_days: list[int] = field(default_factory=list)
    # Task scheduling mode for templates (unassigned tasks):
    # - "" or "repeat": use repeat_days
    # - "weekly": one weekday in repeat_days (Monday by default)
    # - "monthly": on monthly_day (clamped to month end)
    schedule_mode: str = ""
    monthly_day: int = 1
    # If set, this task is an instance spawned from the unassigned repeat template task with this id.
    repeat_template_id: Optional[str] = None
    # Backwards compat: previous versions supported only a single child
    repeat_child_id: Optional[str] = None
    # New: allow multiple children for auto-assign on repeat days
    repeat_child_ids: list[str] = field(default_factory=list)
    # If true, carry the task forward to the next day until approved
    persist_until_completed: bool = False
    # If true, child can mark task done immediately (skip "start" step)
    quick_complete: bool = False
    # If true, task is automatically approved when completed (skip parent approval)
    skip_approval: bool = False
    # If true, the card asks the child to confirm before completing the task
    confirm_done: bool = False
    # Categories (ids)
    categories: list[str] = field(default_factory=list)
    # Flag indicating task was carried over from previous day (for visual indication)
    carried_over: bool = False
    # Timestamp (milliseconds since epoch) when child marked task as completed
    completed_ts: Optional[int] = None
    # Early completion bonus: if completed at least N days before due date, award extra points
    # early_bonus_enabled allows toggling without losing configured values
    early_bonus_enabled: bool = False
    early_bonus_days: int = 0
    early_bonus_points: int = 0
    time_bonus_enabled: bool = False
    time_bonus_before: str = ""   # "HH:MM" 24h, local
    time_bonus_points: int = 0
    time_bonus_awarded: int = 0
    time_bonus_awarded_ts: Optional[int] = None
    # Bonus task (sub-task)
    bonus_enabled: bool = False
    bonus_title: str = ""
    bonus_points: int = 0
    bonus_completed_ts: Optional[int] = None
    bonus_approved: bool = False
    bonus_approved_at: Optional[str] = None

    # If true, multiple children can be assigned the same task template and the first
    # child to start/complete it will "claim" it; other children's copies are marked as taken.
    fastest_wins: bool = False
    # Set on assigned copies spawned from an unassigned template with fastest_wins enabled.
    # Used to identify sibling copies (same template) to remove when claimed.
    fastest_wins_template_id: Optional[str] = None

    # If set, this fastest-wins task has been claimed by another child (or self).
    # Other children's copies remain visible but cannot be started.
    fastest_wins_claimed_by_child_id: Optional[str] = None
    fastest_wins_claimed_by_child_name: Optional[str] = None
    # Timestamp (milliseconds since epoch) when a fastest-wins task was claimed.
    # For non-winning siblings, this represents when the task was "lost/taken".
    fastest_wins_claimed_ts: Optional[int] = None

    # If true, unfinished task carried to next day is marked as overdue (red).
    mark_overdue: bool = True
    multiple_per_day: bool = False
    extra_occurrence: bool = False
    occurrence_renewed: bool = False
    follow_up_id: Optional[str] = None
    due_time: str = ""
    penalty_points: int = 0
    penalty_time: str = ""
    penalty_deadline: int = 0  # Unix milliseconds for this assigned occurrence
    penalty_settled: bool = False
    penalty_template_id: Optional[str] = None

class KidsChoresStore:
    def __init__(self, hass: HomeAssistant):
        self.hass = hass
        self._store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.children: List[Child] = []
        self.tasks: List[Task] = []
        self.activity_history: list[dict] = []
        # Child id -> chore keys (see _task_order_key) in the parents' chosen order.
        # Kept outside Task/Child so an older version can still load the data.
        self.task_order: Dict[str, List[str]] = {}
        self.categories: List[Category] = []
        self.items: List["ShopItem"] = []
        self.purchases: List["Purchase"] = []
        # Global UI settings (shared across users/devices via HA storage)
        self.ui_colors: Dict[str, str] = {}
        self.task_icons: Dict[str, str] = {}
        self.points_label = ""
        self.chore_columns = "auto"
        self.shop_lock_enabled = False
        self.shop_require_approval = False
        self.show_task_counts = False
        self.shop_exempt_categories: list[str] = []
        self.enable_points: bool = True
        self.confetti_enabled: bool = True
        self.notify_service: str = ""
        self.notify_services: List[str] = []
        self.notify_service_settings: Dict[str, Dict[str, bool]] = {}
        self._earned_backfill_done: bool = False

    async def async_load(self):
        data = await self._store.async_load()
        if not data:
            return
        self.children = [Child(**c) for c in data.get("children", [])]
        self.task_icons = dict(data.get("task_icons", {}))
        self.points_label = str(data.get("points_label") or "").strip()
        self.chore_columns = str(data.get("chore_columns", "auto"))
        self.categories = [Category(**c) for c in data.get("categories", [])]
        # Migrate tasks: if early bonus was configured before the explicit toggle existed,
        # enable it automatically so behavior remains unchanged.
        raw_tasks = list(data.get("tasks", []) or [])
        follow_ups = data.get("task_follow_ups") or {}
        confirm_ids = set(data.get("confirm_done_task_ids") or [])
        migrated: list[Task] = []
        for t in raw_tasks:
            try:
                if isinstance(t, dict) and "early_bonus_enabled" not in t:
                    eb_days = int(t.get("early_bonus_days", 0) or 0)
                    eb_points = int(t.get("early_bonus_points", 0) or 0)
                    t["early_bonus_enabled"] = bool(eb_days > 0 and eb_points > 0)
            except Exception:
                # Best-effort migration; fall back to dataclass defaults
                pass
            migrated.append(Task(**{**t, "follow_up_id": follow_ups.get(t["id"]),
                                    "confirm_done": t.get("confirm_done", t["id"] in confirm_ids)}))
        self.tasks = migrated
        raw_order = data.get("task_order")
        self.task_order = {
            str(cid): [str(key) for key in keys]
            for cid, keys in (raw_order.items() if isinstance(raw_order, dict) else ())
            if isinstance(keys, list)
        }
        self.shop_lock_enabled = bool(data.get("shop_lock_enabled", False))
        self.shop_require_approval = bool(data.get("shop_require_approval", False))
        self.show_task_counts = bool(data.get("show_task_counts", False))
        self.shop_exempt_categories = list(data.get("shop_exempt_categories") or [])
        if "activity_history" in data:
            self.activity_history = list(data["activity_history"])
        else:
            # Recover retained approvals before the first startup rollover.
            # Older versions did not store the exact amount awarded per task.
            for task in migrated:
                if task.assigned_to and task.status == STATUS_APPROVED:
                    self._archive_completion(task, None)
                if task.assigned_to and task.bonus_approved:
                    self._archive_completion(task, None, bonus=True)
        # Optional keys for backwards compatibility
        self.items = [ShopItem(**i) for i in data.get("items", [])]
        self.purchases = [Purchase(**p) for p in data.get("purchases", [])]
        try:
            raw_colors = data.get("ui_colors") or {}
            self.ui_colors = {str(k): str(v) for k, v in raw_colors.items() if v is not None}
        except Exception:
            self.ui_colors = {}

        try:
            self.enable_points = bool(data.get("enable_points", True))
        except Exception:
            self.enable_points = True

        try:
            self.confetti_enabled = bool(data.get("confetti_enabled", True))
        except Exception:
            self.confetti_enabled = True

        try:
            raw_list = data.get("notify_services")
            if isinstance(raw_list, list):
                self.notify_services = [str(x).strip() for x in raw_list if str(x).strip()]
            else:
                self.notify_services = []
            self.notify_service = str(data.get("notify_service") or "").strip()
            if self.notify_service and not self.notify_services:
                self.notify_services = [self.notify_service]
        except Exception:
            self.notify_service = ""
            self.notify_services = []

        try:
            raw_settings = data.get("notify_service_settings") or {}
            cleaned: Dict[str, Dict[str, bool]] = {}
            if isinstance(raw_settings, dict):
                for svc, opts in raw_settings.items():
                    if not svc or not isinstance(opts, dict):
                        continue
                    entry: Dict[str, bool] = {}
                    if "task_complete" in opts:
                        entry["task_complete"] = bool(opts.get("task_complete"))
                    if "shop_purchase" in opts:
                        entry["shop_purchase"] = bool(opts.get("shop_purchase"))
                    if "shop_image" in opts:
                        entry["shop_image"] = bool(opts.get("shop_image"))
                    if entry:
                        cleaned[str(svc).strip()] = entry
            self.notify_service_settings = cleaned
        except Exception:
            self.notify_service_settings = {}

        try:
            self._earned_backfill_done = bool(data.get("earned_backfill_done", False))
        except Exception:
            self._earned_backfill_done = False

        if not self._earned_backfill_done:
            try:
                self._backfill_earned_points()
                self._earned_backfill_done = True
                await self.async_save()
            except Exception:
                pass

    async def async_save(self):
        await self._store.async_save({
            "version": STORAGE_VERSION,
            "children": [asdict(c) for c in self.children],
            # 3.5.0 unpacks each task into its dataclass and rejects new fields.
            "tasks": [{k: v for k, v in asdict(t).items() if k not in ("confirm_done", "follow_up_id")} for t in self.tasks],
            "task_follow_ups": {t.id: t.follow_up_id for t in self.tasks if t.follow_up_id},
            "confirm_done_task_ids": [t.id for t in self.tasks if t.confirm_done],
            "activity_history": self.activity_history.copy(),
            "task_order": {cid: list(keys) for cid, keys in self.task_order.items()},
            "categories": [asdict(c) for c in self.categories],
            "items": [asdict(i) for i in self.items],
            "purchases": [asdict(p) for p in self.purchases],
            "ui_colors": dict(self.ui_colors or {}),
            "task_icons": dict(self.task_icons),
            "points_label": self.points_label,
            "chore_columns": self.chore_columns,
            "shop_lock_enabled": self.shop_lock_enabled,
            "shop_require_approval": self.shop_require_approval,
            "show_task_counts": self.show_task_counts,
            "shop_exempt_categories": self.shop_exempt_categories,
            "enable_points": bool(getattr(self, "enable_points", True)),
            "confetti_enabled": bool(getattr(self, "confetti_enabled", True)),
            "notify_service": str(getattr(self, "notify_service", "") or ""),
            "notify_services": list(getattr(self, "notify_services", []) or []),
            "notify_service_settings": dict(getattr(self, "notify_service_settings", {}) or {}),
            "earned_backfill_done": bool(getattr(self, "_earned_backfill_done", False)),
        })

    def _backfill_earned_points(self) -> None:
        now_local = dt_util.now()
        month_key = f"{now_local.year}-{now_local.month:02d}"
        iso_year, iso_week, _ = now_local.isocalendar()
        week_key = f"{iso_year}-W{iso_week:02d}"

        def _task_bonus(task: Task) -> int:
            try:
                eb_enabled = bool(getattr(task, "early_bonus_enabled", False))
                eb_days = int(getattr(task, "early_bonus_days", 0) or 0)
                eb_points = int(getattr(task, "early_bonus_points", 0) or 0)
                due_raw = getattr(task, "due", None)
                comp_ts = getattr(task, "completed_ts", None)
                if not (eb_enabled and eb_days > 0 and eb_points > 0 and due_raw and comp_ts):
                    return 0
                due_dt = dt_util.parse_datetime(str(due_raw))
                due_date = None
                if due_dt is not None:
                    due_date = dt_util.as_local(due_dt).date()
                else:
                    due_d = dt_util.parse_date(str(due_raw))
                    if due_d is not None:
                        due_date = due_d
                if due_date is None:
                    return 0
                completed_dt = dt_util.as_local(dt_util.utc_from_timestamp(int(comp_ts) / 1000.0))
                completed_date = completed_dt.date()

                threshold_date = due_date - timedelta(days=eb_days)
                return eb_points if completed_date <= threshold_date else 0
            except Exception:
                return 0

        def _task_time_bonus(task: Task) -> int:
            try:
                if not bool(getattr(task, "time_bonus_enabled", False)):
                    return 0
                if bool(getattr(task, "carried_over", False)):
                    return 0

                pts = int(getattr(task, "time_bonus_points", 0) or 0)
                if pts <= 0:
                    return 0

                comp_ts = getattr(task, "completed_ts", None)
                if not comp_ts:
                    return 0

                hhmm = str(getattr(task, "time_bonus_before", "") or "").strip()
                m = re.fullmatch(r"([01]\d|2[0-3]):([0-5]\d)", hhmm)
                if not m:
                    return 0

                hh = int(m.group(1))
                mm = int(m.group(2))

                # completion date in HA local time
                completed_local = dt_util.as_local(dt_util.utc_from_timestamp(int(comp_ts) / 1000.0))
                cutoff_local = completed_local.replace(hour=hh, minute=mm, second=0, microsecond=0)
                cutoff_utc = dt_util.as_utc(cutoff_local)
                cutoff_ms = int(cutoff_utc.timestamp() * 1000)

                return pts if int(comp_ts) < cutoff_ms else 0
            except Exception:
                return 0

        def _task_earned_date(task: Task):
            try:
                approved_raw = getattr(task, "approved_at", None)
                if approved_raw:
                    approved_dt = dt_util.parse_datetime(str(approved_raw))
                    if approved_dt is None:
                        approved_dt = datetime.fromisoformat(str(approved_raw))
                    return dt_util.as_local(approved_dt)
            except Exception:
                pass
            try:
                comp_ts = getattr(task, "completed_ts", None)
                if comp_ts:
                    return dt_util.as_local(dt_util.utc_from_timestamp(int(comp_ts) / 1000.0))
            except Exception:
                pass
            try:
                created_raw = getattr(task, "created", None)
                if created_raw:
                    created_dt = dt_util.parse_datetime(str(created_raw))
                    if created_dt is None:
                        created_dt = datetime.fromisoformat(str(created_raw))
                    return dt_util.as_local(created_dt)
            except Exception:
                pass
            return None

        for child in self.children:
            lifetime = 0
            monthly = 0
            weekly = 0
            for task in self.tasks:
                if task.assigned_to != child.id:
                    continue
                if getattr(task, "status", None) != STATUS_APPROVED:
                    continue
                points = int(getattr(task, "points", 0) or 0)
                points += int(_task_bonus(task) or 0)
                points += int(_task_time_bonus(task) or 0)
                lifetime += points
                d = _task_earned_date(task)
                if d is None:
                    continue
                if f"{d.year}-{d.month:02d}" == month_key:
                    monthly += points
                iso_y, iso_w, _ = d.isocalendar()
                if f"{iso_y}-W{iso_w:02d}" == week_key:
                    weekly += points
            child.lifetime_earned = int(lifetime)
            child.monthly_earned = int(monthly)
            child.weekly_earned = int(weekly)
            child.last_earned_month = month_key
            child.last_earned_week = week_key

    async def set_ui_colors(
        self,
        start_task_bg: Optional[str] = None,
        complete_task_bg: Optional[str] = None,
        kid_points_bg: Optional[str] = None,
        start_task_text: Optional[str] = None,
        complete_task_text: Optional[str] = None,
        kid_points_text: Optional[str] = None,
        task_done_bg: Optional[str] = None,
        task_done_text: Optional[str] = None,
        task_points_bg: Optional[str] = None,
        task_points_text: Optional[str] = None,
        kid_task_title_size: Optional[str] = None,
        kid_task_points_size: Optional[str] = None,
        kid_task_button_size: Optional[str] = None,
        enable_points: Optional[bool] = None,
        confetti_enabled: Optional[bool] = None,
        notify_service: Optional[str] = None,
        notify_services: Optional[List[str]] = None,
        notify_service_settings: Optional[Dict[str, Any]] = None,
        awaiting_approval_bg: Optional[str] = None,
        awaiting_approval_text: Optional[str] = None,
        taken_bg: Optional[str] = None,
        taken_text: Optional[str] = None,
        approved_bg: Optional[str] = None,
        approved_text: Optional[str] = None,
        points_label: Optional[str] = None,
        chore_columns: Optional[str] = None,
        shop_lock_enabled: Optional[bool] = None,
        shop_require_approval: Optional[bool] = None,
        show_task_counts: Optional[bool] = None,
        shop_exempt_categories: Optional[list[str]] = None,
        tasks_left_bg: Optional[str] = None,
        tasks_left_text: Optional[str] = None,
        overdue_count_bg: Optional[str] = None,
        overdue_count_text: Optional[str] = None,
        shop_locked_bg: Optional[str] = None,
        shop_locked_text: Optional[str] = None,

    ) -> Dict[str, str]:
        """Set global UI colors. Empty string clears a value."""
        if shop_exempt_categories is not None:
            if not isinstance(shop_exempt_categories, list) or not all(isinstance(cid, str) for cid in shop_exempt_categories):
                raise ValueError("shop_exempt_categories must contain category IDs")
            self.shop_exempt_categories = list(dict.fromkeys(shop_exempt_categories))
        if shop_lock_enabled is not None:
            self.shop_lock_enabled = shop_lock_enabled
        if shop_require_approval is not None:
            self.shop_require_approval = shop_require_approval
        if show_task_counts is not None:
            self.show_task_counts = show_task_counts
        if chore_columns is not None and str(chore_columns) not in ("auto", "1", "2", "3"):
            raise ValueError("invalid_chore_columns")
        if chore_columns is not None:
            self.chore_columns = str(chore_columns)
        if points_label is not None:
            self.points_label = str(points_label).strip()[:48]

        def _set(key: str, value: Optional[str]):
            if value is None:
                return
            v = str(value).strip()
            if not v:
                # clear
                self.ui_colors.pop(key, None)
            else:
                self.ui_colors[key] = v

        _set("awaiting_approval_bg", awaiting_approval_bg)
        _set("awaiting_approval_text", awaiting_approval_text)
        _set("taken_bg", taken_bg)
        _set("taken_text", taken_text)
        _set("tasks_left_bg", tasks_left_bg)
        _set("tasks_left_text", tasks_left_text)
        _set("overdue_count_bg", overdue_count_bg)
        _set("overdue_count_text", overdue_count_text)
        _set("shop_locked_bg", shop_locked_bg)
        _set("shop_locked_text", shop_locked_text)
        _set("approved_bg", approved_bg)
        _set("approved_text", approved_text)
        _set("start_task_bg", start_task_bg)
        _set("complete_task_bg", complete_task_bg)
        _set("kid_points_bg", kid_points_bg)
        _set("start_task_text", start_task_text)
        _set("complete_task_text", complete_task_text)
        _set("kid_points_text", kid_points_text)
        _set("task_done_bg", task_done_bg)
        _set("task_done_text", task_done_text)
        _set("task_points_bg", task_points_bg)
        _set("task_points_text", task_points_text)

        # Kid card font sizes (CSS values, typically px)
        _set("kid_task_title_size", kid_task_title_size)
        _set("kid_task_points_size", kid_task_points_size)
        _set("kid_task_button_size", kid_task_button_size)

        if enable_points is not None:
            if bool(enable_points) != self.enable_points:
                self.settle_due_penalties(dt_util.now())
            self.enable_points = bool(enable_points)

        if confetti_enabled is not None:
            self.confetti_enabled = bool(confetti_enabled)

        if notify_services is not None:
            cleaned = [str(x).strip() for x in (notify_services or []) if str(x).strip()]
            self.notify_services = cleaned
            self.notify_service = cleaned[0] if cleaned else ""
        elif notify_service is not None:
            self.notify_service = str(notify_service).strip()
            self.notify_services = [self.notify_service] if self.notify_service else []

        if notify_service_settings is not None:
            cleaned_settings: Dict[str, Dict[str, bool]] = {}
            if isinstance(notify_service_settings, dict):
                for svc, opts in notify_service_settings.items():
                    if not svc or not isinstance(opts, dict):
                        continue
                    entry: Dict[str, bool] = {}
                    if "task_complete" in opts:
                        entry["task_complete"] = bool(opts.get("task_complete"))
                    if "shop_purchase" in opts:
                        entry["shop_purchase"] = bool(opts.get("shop_purchase"))
                    if "shop_image" in opts:
                        entry["shop_image"] = bool(opts.get("shop_image"))
                    if entry:
                        cleaned_settings[str(svc).strip()] = entry
            self.notify_service_settings = cleaned_settings
        await self.async_save()
        return dict(self.ui_colors)

    # --- Children ---
    async def add_child(self, name: str) -> Child:
        cid = str(uuid4())
        ch = Child(id=cid, name=name.strip(), points=0, slug=slugify(name))
        self.children.append(ch)
        await self.async_save()
        return ch

    async def rename_child(self, child_id: str, new_name: str):
        for c in self.children:
            if c.id == child_id:
                c.name = new_name.strip()
                c.slug = slugify(c.name)
                await self.async_save()
                return c
        raise ValueError("child_not_found")

    async def remove_child(self, child_id: str):
        self.children = [c for c in self.children if c.id != child_id]
        # Orphan tasks: keep but unassign
        for t in self.tasks:
            if t.assigned_to == child_id:
                t.assigned_to = None
        self.task_order.pop(child_id, None)
        await self.async_save()

    # --- Tasks ---
    @staticmethod
    def _task_order_key(task: Task) -> str:
        """Identify a chore across the new copies made for each occurrence."""
        return (task.repeat_template_id or task.fastest_wins_template_id
                or task.penalty_template_id or task.id)

    def get_child_tasks(self, child_id: str) -> list[Task]:
        """Return a child's tasks in display order; chores never ordered go last."""
        rank = {key: i for i, key in enumerate(self.task_order.get(child_id, ()))}
        return sorted((t for t in self.tasks if t.assigned_to == child_id),
                      key=lambda t: rank.get(self._task_order_key(t), len(rank)))

    async def reorder_child_tasks(self, child_id: str, order: list[str]) -> None:
        """Rearrange the given assigned tasks among the places they already hold.

        Chores left out, such as those not scheduled today, keep their places.
        """
        self._get_child(child_id)
        tasks = self.get_child_tasks(child_id)
        keys_by_id = {t.id: self._task_order_key(t) for t in tasks}
        moved = list(dict.fromkeys(keys_by_id[str(i)] for i in order if str(i) in keys_by_id))
        current = list(dict.fromkeys([*self.task_order.get(child_id, ()), *keys_by_id.values()]))
        moving = set(moved)
        replacements = iter(moved)
        self.task_order[child_id] = [next(replacements) if key in moving else key for key in current]
        await self.async_save()

    def _prune_task_order(self) -> None:
        live = {t.id for t in self.tasks} | {self._task_order_key(t) for t in self.tasks}
        self.task_order = {cid: [key for key in keys if key in live]
                           for cid, keys in self.task_order.items()}

    async def add_task(
        self,
        title: str,
        points: int,
        description: str = "",
        due: Optional[str] = None,
        assigned_to: Optional[str] = None,
        repeat_days: Optional[list[int] | list[str]] = None,
        repeat_child_id: Optional[str] = None,
        repeat_child_ids: Optional[list[str]] = None,
        repeat_template_id: Optional[str] = None,
        icon: Optional[str] = None,
        persist_until_completed: Optional[bool] = None,
        quick_complete: Optional[bool] = None,
        skip_approval: Optional[bool] = None,
        confirm_done: Optional[bool] = None,
        categories: Optional[list[str]] = None,
        time_bonus_enabled: Optional[bool] = None,
        time_bonus_before: Optional[str] = None,
        time_bonus_points: Optional[int] = None,
        early_bonus_enabled: Optional[bool] = None,
        early_bonus_days: Optional[int] = None,
        early_bonus_points: Optional[int] = None,
        bonus_enabled: Optional[bool] = None,
        bonus_title: Optional[str] = None,
        bonus_points: Optional[int] = None,
        fastest_wins: Optional[bool] = None,
        fastest_wins_template_id: Optional[str] = None,
        schedule_mode: Optional[str] = None,
        mark_overdue: Optional[bool] = None,
        multiple_per_day: Optional[bool] = None,
        penalty_points: Optional[int] = None,
        penalty_time: Optional[str] = None,
        penalty_template_id: Optional[str] = None,
        due_time: str = "",
        monthly_day: int = 1,
    ) -> Task:
        tid = str(uuid4())
        # normalize repeat days to list[int]
        def _norm_days(days):
            if not days:
                return []
            key = {"mon":0,"tue":1,"wed":2,"thu":3,"fri":4,"sat":5,"sun":6}
            out = []
            for d in days:
                if isinstance(d, int):
                    if 0 <= d <= 6: out.append(int(d))
                else:
                    dd = str(d).strip().lower()[:3]
                    if dd in key: out.append(key[dd])
            return sorted(set(out))

        t = Task(
            id=tid,
            title=title.strip(),
            points=int(points),
            description=description.strip(),
            due=due,
            icon=(icon or "").strip(),
            repeat_template_id=(repeat_template_id or None),
        )
        t.due_time = self._validate_due_time(due_time)
        t.created = datetime.now(timezone.utc).isoformat()

        if early_bonus_enabled is not None:
            t.early_bonus_enabled = bool(early_bonus_enabled)
        if early_bonus_days is not None:
            try:
                t.early_bonus_days = max(0, int(early_bonus_days))
            except Exception:
                t.early_bonus_days = 0
        if early_bonus_points is not None:
            try:
                t.early_bonus_points = max(0, int(early_bonus_points))
            except Exception:
                t.early_bonus_points = 0
        if time_bonus_enabled is not None:
            t.time_bonus_enabled = bool(time_bonus_enabled)
        if time_bonus_before is not None:
            t.time_bonus_before = str(time_bonus_before or "").strip()
        if time_bonus_points is not None:
            try:
                t.time_bonus_points = max(0, int(time_bonus_points))
            except Exception:
                t.time_bonus_points = 0

        if time_bonus_enabled is False:
            t.time_bonus_before = ""
            t.time_bonus_points = 0

        if bonus_enabled is not None:
            t.bonus_enabled = bool(bonus_enabled)
        if bonus_title is not None:
            t.bonus_title = str(bonus_title).strip()
        if bonus_points is not None:
            try:
                t.bonus_points = max(0, int(bonus_points))
            except Exception:
                t.bonus_points = 0
        if bonus_enabled is None:
            try:
                t.bonus_enabled = bool(str(getattr(t, "bonus_title", "") or "").strip() or int(getattr(t, "bonus_points", 0) or 0) > 0)
            except Exception:
                t.bonus_enabled = False
        if bonus_enabled is False:
            t.bonus_title = ""
            t.bonus_points = 0
            t.bonus_completed_ts = None
            t.bonus_approved = False
            t.bonus_approved_at = None

        if fastest_wins is not None:
            t.fastest_wins = bool(fastest_wins)
        if fastest_wins_template_id is not None:
            t.fastest_wins_template_id = str(fastest_wins_template_id).strip() or None
        if mark_overdue is not None:
            t.mark_overdue = bool(mark_overdue)
        # Backwards compat: if caller sets days+points but doesn't pass explicit toggle, auto-enable.
        if early_bonus_enabled is None:
            try:
                t.early_bonus_enabled = bool(int(getattr(t, "early_bonus_days", 0) or 0) > 0 and int(getattr(t, "early_bonus_points", 0) or 0) > 0)
            except Exception:
                t.early_bonus_enabled = False
        if persist_until_completed is not None:
            t.persist_until_completed = bool(persist_until_completed)
        if multiple_per_day is not None:
            t.multiple_per_day = bool(multiple_per_day)
        if quick_complete is not None:
            t.quick_complete = bool(quick_complete)
        if skip_approval is not None:
            t.skip_approval = bool(skip_approval)
        if confirm_done is not None:
            t.confirm_done = bool(confirm_done)
        # optional assignment at creation
        if assigned_to:
            # validate child
            self._get_child(assigned_to)
            t.assigned_to = assigned_to
            t.status = STATUS_ASSIGNED
        # scheduling mode
        try:
            mode = str(schedule_mode or "").strip().lower()
        except Exception:
            mode = ""
        if mode not in ("", "repeat", "weekly", "monthly"):
            mode = ""
        t.schedule_mode = mode
        t.monthly_day = self._validate_monthly_day(monthly_day)

        # optional schedule/repeat config
        if t.schedule_mode == "weekly":
            t.repeat_days = _norm_days(repeat_days)[:1] or [0]
        elif t.schedule_mode == "monthly":
            t.repeat_days = []
        else:
            t.repeat_days = _norm_days(repeat_days)
        # Support multiple repeat children (and legacy single field)
        ids: list[str] = []
        try:
            if repeat_child_ids:
                for cid in repeat_child_ids:
                    if not cid:
                        continue
                    self._get_child(cid)
                    if cid not in ids:
                        ids.append(cid)
        except Exception:
            # if any invalid id, ignore it (but keep others)
            pass
        if repeat_child_id:
            # keep legacy field but also mirror into list if absent
            try:
                self._get_child(repeat_child_id)
                t.repeat_child_id = repeat_child_id
                if repeat_child_id not in ids:
                    ids.append(repeat_child_id)
            except Exception:
                pass
        t.repeat_child_ids = ids

        # Enforce mutual exclusion: weekly/monthly templates cannot carry unfinished.
        try:
            is_template = not (getattr(t, "assigned_to", None) and str(getattr(t, "assigned_to", "")).strip())
        except Exception:
            is_template = False
        if is_template and t.schedule_mode in ("weekly", "monthly"):
            t.persist_until_completed = False
        # categories (validate against known list, ignore unknown)
        try:
            cat_ids: list[str] = []
            for cid in (categories or []):
                if any(c.id == cid for c in self.categories):
                    if cid not in cat_ids:
                        cat_ids.append(cid)
            t.categories = cat_ids
        except Exception:
            t.categories = []

        t.penalty_template_id = penalty_template_id
        self._configure_penalty(t, penalty_points, penalty_time)
        self.tasks.append(t)

        # If this is an unassigned repeat template with early-bonus enabled, create upcoming
        # assigned instance(s) immediately, using repeat_days as the deadline.
        try:
            await self._maybe_spawn_repeat_bonus_instances(t)
        except Exception:
            pass

        await self.async_save()
        return t

    def _repeat_bonus_active(self, t: Task) -> bool:
        try:
            return bool(getattr(t, "early_bonus_enabled", False)) and int(getattr(t, "early_bonus_days", 0) or 0) > 0 and int(getattr(t, "early_bonus_points", 0) or 0) > 0
        except Exception:
            return False

    def _repeat_targets_for_template(self, t: Task) -> list[str]:
        targets: list[str] = []
        try:
            for cid in (getattr(t, "repeat_child_ids", []) or []):
                if cid and cid not in targets:
                    targets.append(cid)
        except Exception:
            pass
        try:
            cid = getattr(t, "repeat_child_id", None)
            if cid and cid not in targets:
                targets.append(cid)
        except Exception:
            pass
        return targets

    def _active_repeat_instance_exists(self, template_id: str, child_id: str) -> bool:
        for x in self.tasks:
            if x.assigned_to != child_id:
                continue
            if getattr(x, "repeat_template_id", None) != template_id:
                continue
            if x.status in (STATUS_ASSIGNED, STATUS_IN_PROGRESS, STATUS_AWAITING):
                return True
        return False

    def _next_repeat_due_iso(self, base_date, repeat_days: list[int], include_today: bool = True) -> Optional[str]:
        try:
            if not repeat_days:
                return None
            wd = int(base_date.weekday())
            best = None
            for d in sorted(set(int(x) for x in repeat_days if 0 <= int(x) <= 6)):
                delta = (d - wd) % 7
                if not include_today and delta == 0:
                    delta = 7
                if best is None or delta < best:
                    best = delta
            if best is None:
                return None
            return (base_date + timedelta(days=int(best))).isoformat()
        except Exception:
            return None

    @staticmethod
    def _validate_monthly_day(day: int) -> int:
        if type(day) is not int or not 1 <= day <= 31:
            raise ValueError("monthly_day must be an integer from 1 to 31")
        return day

    def _next_monthly_due_iso(self, base_date, include_today=True, monthly_day=1):
        if not isinstance(base_date, date):
            return None
        def occurrence(year, month):
            return date(year, month, min(monthly_day, monthrange(year, month)[1]))

        target = occurrence(base_date.year, base_date.month)
        if target < base_date or (target == base_date and not include_today):
            first = base_date.replace(day=1) + timedelta(days=32)
            target = occurrence(first.year, first.month)
        return target.isoformat()

    async def _maybe_spawn_repeat_bonus_instances(self, template: Task):
        """For repeat templates with early-bonus enabled, ensure each target child has one upcoming instance.

        Deadline is derived from template.repeat_days (next occurrence), not from template.due.
        """
        # Only for unassigned templates
        if template.assigned_to:
            return
        # Determine schedule for template
        try:
            mode = str(getattr(template, "schedule_mode", "") or "").strip().lower()
        except Exception:
            mode = ""

        # Backwards compat: if mode is empty but repeat_days exists, treat as repeat.
        has_repeat_days = bool(getattr(template, "repeat_days", None))
        if mode in ("", "repeat") and not has_repeat_days:
            return
        if not self._repeat_bonus_active(template):
            return
        targets = self._repeat_targets_for_template(template)
        if not targets:
            return


        today = dt_util.now().date()  # local
        if mode == "monthly":
            due_iso = self._next_monthly_due_iso(today, monthly_day=template.monthly_day)
        else:
            # repeat + weekly both use repeat-days based next occurrence
            rdays = list(getattr(template, "repeat_days", []) or [])
            if mode == "weekly":
                rdays = rdays[:1] or [0]
            due_iso = self._next_repeat_due_iso(today, rdays, include_today=True)
        if not due_iso:
            return

        for cid in targets:
            try:
                self._get_child(cid)
            except Exception:
                continue
            if self._active_repeat_instance_exists(template.id, cid):
                continue

            inst = Task(
                id=str(uuid4()),
                title=template.title,
                points=int(template.points),
                assigned_to=cid,
                status=STATUS_ASSIGNED,
                description=getattr(template, "description", "") or "",
                created=datetime.now(timezone.utc).isoformat(),
                due=due_iso,
                icon=getattr(template, "icon", "") or "",
                repeat_template_id=template.id,
                persist_until_completed=True,
                multiple_per_day=bool(getattr(template, "multiple_per_day", False)),
                quick_complete=bool(getattr(template, "quick_complete", False)),
                skip_approval=bool(getattr(template, "skip_approval", False)),
                confirm_done=bool(getattr(template, "confirm_done", False)),
                categories=list(getattr(template, "categories", []) or []),
                mark_overdue=bool(getattr(template, "mark_overdue", True)),
                fastest_wins=bool(getattr(template, "fastest_wins", False)),
                fastest_wins_template_id=(template.id if bool(getattr(template, "fastest_wins", False)) else None),
            )
            inst.time_bonus_enabled = bool(getattr(template, "time_bonus_enabled", False))
            inst.time_bonus_before = str(getattr(template, "time_bonus_before", "") or "").strip()
            inst.time_bonus_points = int(getattr(template, "time_bonus_points", 0) or 0)
            inst.early_bonus_enabled = bool(getattr(template, "early_bonus_enabled", False))
            inst.early_bonus_days = int(getattr(template, "early_bonus_days", 0) or 0)
            inst.early_bonus_points = int(getattr(template, "early_bonus_points", 0) or 0)
            inst.bonus_enabled = bool(getattr(template, "bonus_enabled", False))
            inst.bonus_title = str(getattr(template, "bonus_title", "") or "").strip()
            inst.bonus_points = int(getattr(template, "bonus_points", 0) or 0)
            inst.due_time = template.due_time
            self._configure_penalty(inst, template.penalty_points, template.penalty_time)
            self.tasks.append(inst)

    async def assign_task(self, task_id: str, child_id: str):
        t = self._get_task(task_id)
        # validate child exists
        self._get_child(child_id)
        # Treat empty string or None as unassigned
        if not t.assigned_to:
            # Treat unassigned task as a template: spawn a new assigned copy
            # Keep the original in the unassigned list so it can be reused
            repeat_template_id: Optional[str] = None
            try:
                mode = str(getattr(t, "schedule_mode", "") or "").strip().lower()
            except Exception:
                mode = ""
            try:
                if t.multiple_per_day or mode in ("weekly", "monthly", "repeat") or getattr(t, "repeat_days", None):
                    # If the template is scheduled, link spawned copy back to the template
                    # so updates to the template can be propagated to active assigned instances.
                    repeat_template_id = t.id
            except Exception:
                repeat_template_id = None
            await self.add_task(
                title=t.title,
                points=t.points,
                description=t.description,
                due=t.due,
                assigned_to=child_id,
                repeat_template_id=repeat_template_id,
                icon=t.icon,
                persist_until_completed=getattr(t, "persist_until_completed", False),
                multiple_per_day=getattr(t, "multiple_per_day", False),
                quick_complete=getattr(t, "quick_complete", False),
                skip_approval=getattr(t, "skip_approval", False),
                confirm_done=getattr(t, "confirm_done", False),
                categories=list(getattr(t, "categories", []) or []),
                time_bonus_enabled=getattr(t, "time_bonus_enabled", False),
                time_bonus_before=getattr(t, "time_bonus_before", ""),
                time_bonus_points=getattr(t, "time_bonus_points", 0),
                early_bonus_enabled=getattr(t, "early_bonus_enabled", False),
                early_bonus_days=getattr(t, "early_bonus_days", 0),
                early_bonus_points=getattr(t, "early_bonus_points", 0),
                bonus_enabled=getattr(t, "bonus_enabled", False),
                bonus_title=getattr(t, "bonus_title", ""),
                bonus_points=getattr(t, "bonus_points", 0),
                fastest_wins=bool(getattr(t, "fastest_wins", False)),
                fastest_wins_template_id=(t.id if bool(getattr(t, "fastest_wins", False)) else None),
                monthly_day=t.monthly_day,
                schedule_mode=getattr(t, "schedule_mode", None),
                due_time=t.due_time,
                penalty_template_id=t.id, penalty_points=t.penalty_points, penalty_time=t.penalty_time,
                mark_overdue=getattr(t, "mark_overdue", True),
            )
            # add_task persists; nothing else to do
            return
        # If the task is already assigned, reassign it to the new child
        self._settle_penalty(t, dt_util.now())
        self._release_fastest_wins_claim(t)
        t.assigned_to = child_id
        if t.penalty_points:
            t.created = datetime.now(timezone.utc).isoformat()
        t.penalty_settled = False
        self._configure_penalty(t, None, None, True)
        t.status = STATUS_ASSIGNED
        await self.async_save()

    @staticmethod
    def _created_day(task: Task) -> Optional[date]:
        try:
            created = dt_util.parse_datetime(str(task.created)) or datetime.fromisoformat(str(task.created))
            return dt_util.as_local(created).date()
        except Exception:
            return None

    def _fastest_wins_siblings(self, task: Task) -> list[Task]:
        """Return the other assigned copies competing for the same fastest-wins chore."""
        day = self._created_day(task)
        if day is None or not task.fastest_wins:
            return []

        def group(t: Task):
            # Copies without a template id (older flows) are matched by their content.
            return t.fastest_wins_template_id or (
                str(t.title or "").strip().lower(), int(t.points or 0), str(t.due or "").strip())

        return [t for t in self.tasks
                if t.id != task.id and t.assigned_to and t.fastest_wins
                and self._created_day(t) == day and group(t) == group(task)]

    def _release_fastest_wins_claim(self, task: Task) -> None:
        """Let every child compete again when the claiming child's copy is withdrawn."""
        claimant = task.fastest_wins_claimed_by_child_id
        if not claimant or claimant != task.assigned_to:
            return
        siblings = self._fastest_wins_siblings(task)
        if any(t.assigned_to == claimant and t.status != STATUS_ASSIGNED for t in siblings):
            return
        for t in [task, *siblings]:
            if t.fastest_wins_claimed_by_child_id == claimant:
                t.fastest_wins_claimed_by_child_id = None
                t.fastest_wins_claimed_by_child_name = None
                t.fastest_wins_claimed_ts = None

    async def set_task_status(self, task_id: str, status: str, completed_ts: Optional[int] = None, child_id: Optional[str] = None) -> bool:
        if status not in STATUSES:
            raise ValueError("invalid_status")
        t = self._resolve_assigned_task(task_id, child_id)
        task_id = t.id
        if (t.occurrence_renewed and t.status in (STATUS_AWAITING, STATUS_APPROVED)
                and status in (STATUS_IN_PROGRESS, STATUS_AWAITING)):
            return False
        if status == STATUS_APPROVED:
            if completed_ts is not None:
                t.completed_ts = completed_ts
            await self.approve_task(task_id)
            return True

        def _claim_fastest_wins_if_needed(task: Task, next_status: str) -> bool:
            # Claim when moving away from 'assigned' (start or one-tap completion).
            if getattr(task, "status", None) != STATUS_ASSIGNED:
                return False
            if next_status not in (STATUS_IN_PROGRESS, STATUS_AWAITING):
                return False
            if not bool(getattr(task, "fastest_wins", False)):
                return False
            if self._created_day(task) is None:
                return False
            siblings = self._fastest_wins_siblings(task)

            # Determine if the task has already been claimed by someone else.
            existing_claim_id: Optional[str] = None
            existing_claim_name: Optional[str] = None
            existing_claim_ts: Optional[int] = None
            for o in siblings:
                cid = getattr(o, "fastest_wins_claimed_by_child_id", None) or None
                cname = getattr(o, "fastest_wins_claimed_by_child_name", None) or None
                cts = getattr(o, "fastest_wins_claimed_ts", None)
                if cts and not existing_claim_ts:
                    try:
                        existing_claim_ts = int(cts)
                    except Exception:
                        existing_claim_ts = None
                if cid:
                    existing_claim_id = cid
                    existing_claim_name = cname
                    break
                # Backwards-compat: if a sibling already progressed (older versions), treat it as claimed.
                if getattr(o, "status", None) != STATUS_ASSIGNED and getattr(o, "assigned_to", None):
                    existing_claim_id = getattr(o, "assigned_to", None)
                    try:
                        existing_claim_name = self._get_child(existing_claim_id).name
                    except Exception:
                        existing_claim_name = None
                    break

            # If already claimed by another child, mark this task and block the transition.
            my_child_id = getattr(task, "assigned_to", None)
            if existing_claim_id and my_child_id and existing_claim_id != my_child_id:
                task.fastest_wins_claimed_by_child_id = existing_claim_id
                task.fastest_wins_claimed_by_child_name = existing_claim_name
                task.fastest_wins_claimed_ts = existing_claim_ts
                return True

            # Not claimed yet -> this child claims it; mark siblings as taken.
            if not my_child_id:
                return False
            try:
                my_child_name = self._get_child(my_child_id).name
            except Exception:
                my_child_name = None
            task.fastest_wins_claimed_by_child_id = my_child_id
            task.fastest_wins_claimed_by_child_name = my_child_name
            claim_ts = existing_claim_ts
            if not claim_ts:
                claim_ts = int(dt_util.utcnow().timestamp() * 1000)
            task.fastest_wins_claimed_ts = claim_ts
            for o in siblings:
                o.fastest_wins_claimed_by_child_id = my_child_id
                o.fastest_wins_claimed_by_child_name = my_child_name
                o.fastest_wins_claimed_ts = claim_ts
            return False
        # Store completion timestamp if provided
        if completed_ts is not None:
            t.completed_ts = completed_ts

        # Fastest-wins: when a child starts or completes, mark other children's copies as taken
        # and block late claimers.
        blocked = _claim_fastest_wins_if_needed(t, status)
        if blocked:
            await self.async_save()
            raise ValueError("task_already_claimed")

        if status == STATUS_AWAITING and t.completed_ts is None:
            t.completed_ts = int(dt_util.utcnow().timestamp() * 1000)
        self._settle_penalty(t, dt_util.now())
        if status == STATUS_AWAITING and t.multiple_per_day and t.assigned_to:
            self._renew_occurrence(t)

        # If the task is configured to skip approval, auto-approve when it would
        # normally be sent for parent approval.
        if status == STATUS_AWAITING and getattr(t, "skip_approval", False):
            # Set status to awaiting first (approve_task allows other states too,
            # but this keeps the flow consistent with UI expectations).
            t.status = STATUS_AWAITING
            await self.approve_task(task_id)
            return True

        t.status = status
        # Clear timestamp if moving away from awaiting_approval and caller didn't
        # provide a completion timestamp.
        if completed_ts is None and status != STATUS_AWAITING:
            t.completed_ts = None
        # If a task is sent "back" to assigned, consider it (re)assigned today
        # so it appears as a current task for the child, regardless of original day.
        if status == STATUS_ASSIGNED:
            self._release_fastest_wins_claim(t)
            t.created = datetime.now(timezone.utc).isoformat()
            t.bonus_completed_ts = None
            t.bonus_approved = False
            t.bonus_approved_at = None
        await self.async_save()
        return True

    def _renew_occurrence(self, task: Task) -> None:
        if task.occurrence_renewed:
            return
        successor = replace(
            task, id=str(uuid4()), follow_up_id=None, extra_occurrence=True, status=STATUS_ASSIGNED, penalty_deadline=0, penalty_settled=True,
            created=datetime.now(timezone.utc).isoformat(), approved_at=None,
            completed_ts=None, carried_over=False, bonus_completed_ts=None,
            bonus_approved=False, bonus_approved_at=None, time_bonus_awarded=0,
            time_bonus_awarded_ts=None,
        )
        self.tasks.append(successor)
        task.follow_up_id = successor.id
        task.occurrence_renewed = True

    def _add_earned_points(self, child: Child, earned: int) -> None:
        if not earned:
            return
        try:
            now_local = dt_util.now()
            month_key = f"{now_local.year}-{now_local.month:02d}"
            iso_year, iso_week, _ = now_local.isocalendar()
            week_key = f"{iso_year}-W{iso_week:02d}"
            if getattr(child, "last_earned_month", "") != month_key:
                child.monthly_earned = 0
                child.last_earned_month = month_key
            if getattr(child, "last_earned_week", "") != week_key:
                child.weekly_earned = 0
                child.last_earned_week = week_key
            child.lifetime_earned = int(getattr(child, "lifetime_earned", 0) or 0) + earned
            child.monthly_earned = int(getattr(child, "monthly_earned", 0) or 0) + earned
            child.weekly_earned = int(getattr(child, "weekly_earned", 0) or 0) + earned
        except Exception:
            pass
        child.points += earned

    def _completion_row(self, task: Task, points: Optional[int], bonus: bool) -> Optional[dict]:
        ts = task.bonus_completed_ts if bonus else task.completed_ts
        approved = task.bonus_approved_at if bonus else task.approved_at
        try:
            instant = (datetime.fromtimestamp(int(ts) / 1000, timezone.utc) if ts is not None
                       else datetime.fromisoformat(approved))
        except (TypeError, ValueError, OverflowError, OSError):
            return None
        name = next((c.name for c in self.children if c.id == task.assigned_to), task.assigned_to)
        return {
            "task_id": task.id, "title": task.title,
            "bonus_title": task.bonus_title if bonus else None,
            "child_id": task.assigned_to, "child_name": name,
            "completed_ts": int(instant.timestamp() * 1000),
            "day": dt_util.as_local(instant).date().isoformat(), "points": points,
        }

    def _archive_completion(self, task: Task, points: Optional[int], bonus: bool = False) -> None:
        row = self._completion_row(task, points, bonus)
        if row:
            self.activity_history.append({**row, "status": STATUS_APPROVED})

    def get_activity_history(self, start: Optional[str], end: Optional[str]) -> dict:
        today = dt_util.now().date()
        last = date.fromisoformat(end) if end else today
        first = date.fromisoformat(start) if start else last - timedelta(days=6)
        if first > last:
            raise ValueError("invalid_activity_range")
        start_day, end_day = first.isoformat(), last.isoformat()
        rows = [r for r in self.activity_history if start_day <= r["day"] <= end_day]
        for task in self.tasks:
            if not task.assigned_to:
                continue
            for bonus, pending in ((False, task.status == STATUS_AWAITING),
                                   (True, bool(task.bonus_completed_ts) and not task.bonus_approved)):
                if pending:
                    row = self._completion_row(task, 0, bonus)
                    if row and start_day <= row["day"] <= end_day:
                        rows.append({**row, "status": STATUS_AWAITING})
        rows.sort(key=lambda row: row["completed_ts"], reverse=True)
        return {"start": start_day, "end": end_day, "entries": rows}

    async def set_task_bonus_completed(self, task_id: str, completed_ts: Optional[int] = None):
        t = self._get_task(task_id)
        if not bool(getattr(t, "bonus_enabled", False)):
            raise ValueError("bonus_not_enabled")
        if t.status not in (STATUS_AWAITING, STATUS_APPROVED):
            raise ValueError("bonus_not_ready")
        if t.bonus_completed_ts:
            await self.async_save()
            return
        ts = completed_ts
        if ts is None:
            ts = int(dt_util.utcnow().timestamp() * 1000)
        t.bonus_completed_ts = int(ts)
        if bool(getattr(t, "skip_approval", False)):
            await self.approve_bonus_task(task_id)
            return
        await self.async_save()

    async def approve_bonus_task(self, task_id: str):
        t = self._get_task(task_id)
        if not t.assigned_to:
            raise ValueError("task_not_assigned")
        if not bool(getattr(t, "bonus_enabled", False)):
            raise ValueError("bonus_not_enabled")
        if getattr(t, "bonus_approved", False):
            return
        if not getattr(t, "bonus_completed_ts", None):
            raise ValueError("bonus_not_completed")
        child = self._get_child(t.assigned_to)
        t.bonus_approved = True
        t.bonus_approved_at = datetime.now(timezone.utc).isoformat()
        earned = int(getattr(t, "bonus_points", 0) or 0)
        self._archive_completion(t, earned, bonus=True)
        if earned:
            self._add_earned_points(child, earned)
        await self.async_save()

    def _remove_earned_points(self, child: Child, earned: int, approved_at: Optional[str]) -> None:
        """Take back an award. A new month or week has its own totals, so leave those alone."""
        child.points -= earned
        child.lifetime_earned = max(0, int(child.lifetime_earned or 0) - earned)
        try:
            when = dt_util.as_local(datetime.fromisoformat(str(approved_at)))
        except ValueError:
            return
        iso_year, iso_week, _ = when.isocalendar()
        if child.last_earned_month == f"{when.year}-{when.month:02d}":
            child.monthly_earned = max(0, int(child.monthly_earned or 0) - earned)
        if child.last_earned_week == f"{iso_year}-W{iso_week:02d}":
            child.weekly_earned = max(0, int(child.weekly_earned or 0) - earned)

    def _remove_follow_up(self, task: Task) -> None:
        """Remove the untouched copy that finishing this task created."""
        # Older approvals have no link. Never guess based on a title or due date.
        if not task.follow_up_id:
            return
        follow_up = next((t for t in self.tasks if t.id == task.follow_up_id), None)
        if (follow_up and follow_up.status == STATUS_ASSIGNED
                and follow_up.assigned_to == task.assigned_to
                and follow_up.repeat_template_id == task.repeat_template_id):
            self.tasks.remove(follow_up)
            self._prune_task_order()
            task.occurrence_renewed = False
            task.follow_up_id = None

    async def undo_approval(self, task_id: str, child_id: Optional[str] = None):
        """Put an approved task back on the child's list and take back what it earned."""
        t = self._resolve_assigned_task(task_id, child_id)
        if not t.assigned_to:
            raise ValueError("task_not_assigned")
        if t.status != STATUS_APPROVED:
            raise ValueError("task_not_approved")
        child = self._get_child(t.assigned_to)

        kept = []
        for row in self.activity_history:
            if row.get("task_id") != t.id or row.get("status") != STATUS_APPROVED:
                kept.append(row)
                continue
            bonus = row.get("bonus_title") is not None
            earned = row.get("points")
            if earned is None:  # Approved before exact awards were recorded
                earned = t.bonus_points if bonus else t.points + t.time_bonus_awarded
            self._remove_earned_points(child, int(earned or 0), t.bonus_approved_at if bonus else t.approved_at)
        self.activity_history = kept

        self._remove_follow_up(t)
        # A deadline that is still ahead counts again. One that passed stays settled.
        if t.penalty_deadline > dt_util.now().timestamp() * 1000:
            t.penalty_settled = False
        t.approved_at = None
        t.time_bonus_awarded = 0
        t.time_bonus_awarded_ts = None
        await self.set_task_status(t.id, STATUS_ASSIGNED)

    async def approve_task(self, task_id: str, child_id: Optional[str] = None):
        t = self._resolve_assigned_task(task_id, child_id)
        if not t.assigned_to:
            raise ValueError("task_not_assigned")
        child = self._get_child(t.assigned_to)
        if t.status == STATUS_APPROVED and getattr(t, "approved_at", None):
            return
        if t.status != STATUS_AWAITING:
            # allow approving from other states but normalize
            pass
        self._settle_penalty(t, dt_util.now())
        t.penalty_settled = True
        if t.multiple_per_day:
            self._renew_occurrence(t)
        t.status = STATUS_APPROVED
        t.approved_at = datetime.now(timezone.utc).isoformat()
        # Clear carried_over flag when task is approved
        t.carried_over = False
        # Keep completed_ts for historical record (don't clear it)
        bonus = 0
        try:
            eb_enabled = bool(getattr(t, "early_bonus_enabled", False))
            eb_days = int(getattr(t, "early_bonus_days", 0) or 0)
            eb_points = int(getattr(t, "early_bonus_points", 0) or 0)
            due_raw = getattr(t, "due", None)
            comp_ts = getattr(t, "completed_ts", None)

            if eb_enabled and eb_days > 0 and eb_points > 0 and due_raw and comp_ts:
                

                # Parse due as datetime or date (YYYY-MM-DD)
                due_dt = dt_util.parse_datetime(str(due_raw))
                due_date = None
                if due_dt is not None:
                    due_date = dt_util.as_local(due_dt).date()
                else:
                    due_d = dt_util.parse_date(str(due_raw))
                    if due_d is not None:
                        due_date = due_d

                if due_date is not None:
                    completed_dt = dt_util.as_local(dt_util.utc_from_timestamp(int(comp_ts) / 1000.0))
                    completed_date = completed_dt.date()
                    threshold_date = due_date - timedelta(days=eb_days)
                    if completed_date <= threshold_date:
                        bonus = eb_points
        except Exception:
            bonus = 0

        # ADD THIS (time bonus)
        time_bonus = 0
        try:
            # pick ONE of these depending on how _task_time_bonus is defined for you:
            time_bonus = self._task_time_bonus(t)              # if you made it a proper method (has self)
            # time_bonus = KidsChoresStore._task_time_bonus(t)  # if you made it @staticmethod
            # time_bonus = _task_time_bonus(t)                 # if it's a module-level function
        except Exception:
            time_bonus = 0
        t.time_bonus_awarded = int(time_bonus or 0)
        t.time_bonus_awarded_ts = int(dt_util.utcnow().timestamp() * 1000) if time_bonus else None

        earned = int(t.points) + int(bonus) + int(time_bonus)
        self._archive_completion(t, earned)
        if earned:
            self._add_earned_points(child, earned)

        # If this task was spawned from a repeat template, create the next upcoming instance
        # right away (so the child card shows the next deadline without waiting for midnight).
        try:
            tpl_id = getattr(t, "repeat_template_id", None)
            if tpl_id and t.assigned_to:
                template = None
                for x in self.tasks:
                    if x.id == tpl_id and (not x.assigned_to):
                        template = x
                        break
                if template and (template.repeat_days or template.schedule_mode == "monthly") and self._repeat_bonus_active(template):
                    from datetime import datetime as _dt, timezone as _tz
                    # Advance based on the instance deadline (t.due), not "today", so multi-weekday
                    # schedules chain correctly.
                    base = dt_util.now().date()
                    try:
                        due_raw = getattr(t, "due", None)
                        if due_raw:
                            due_dt = dt_util.parse_datetime(str(due_raw))
                            if due_dt is not None:
                                base = dt_util.as_local(due_dt).date()
                            else:
                                due_d = dt_util.parse_date(str(due_raw))
                                if due_d is not None:
                                    base = due_d
                    except Exception:
                        base = dt_util.now().date()
                    if template.schedule_mode == "monthly":
                        next_due = self._next_monthly_due_iso(base, include_today=False, monthly_day=template.monthly_day)
                    else:
                        next_due = self._next_repeat_due_iso(base, list(template.repeat_days), include_today=False)
                    if next_due and not self._active_repeat_instance_exists(template.id, t.assigned_to):
                        inst = Task(
                            id=str(uuid4()),
                            title=template.title,
                            points=int(template.points),
                            assigned_to=t.assigned_to,
                            status=STATUS_ASSIGNED,
                            description=getattr(template, "description", "") or "",
                            created=_dt.now(_tz.utc).isoformat(),
                            due=next_due,
                            icon=getattr(template, "icon", "") or "",
                            repeat_template_id=template.id,
                            persist_until_completed=True,
                            multiple_per_day=bool(getattr(template, "multiple_per_day", False)),
                            quick_complete=bool(getattr(template, "quick_complete", False)),
                            skip_approval=bool(getattr(template, "skip_approval", False)),
                            confirm_done=bool(getattr(template, "confirm_done", False)),
                            categories=list(getattr(template, "categories", []) or []),
                            mark_overdue=bool(getattr(template, "mark_overdue", True)),
                        )
                        inst.early_bonus_enabled = bool(getattr(template, "early_bonus_enabled", False))
                        inst.early_bonus_days = int(getattr(template, "early_bonus_days", 0) or 0)
                        inst.early_bonus_points = int(getattr(template, "early_bonus_points", 0) or 0)
                        inst.bonus_enabled = bool(getattr(template, "bonus_enabled", False))
                        inst.bonus_title = str(getattr(template, "bonus_title", "") or "").strip()
                        inst.bonus_points = int(getattr(template, "bonus_points", 0) or 0)
                        inst.due_time = template.due_time
                        self._configure_penalty(inst, template.penalty_points, template.penalty_time)
                        t.follow_up_id = inst.id
                        self.tasks.append(inst)
        except Exception:
            pass
        await self.async_save()

    async def delete_task(self, task_id: str):
        for t in self.tasks:
            # An approved chore was done, so removing it must not reopen it for others.
            if t.id == task_id and t.status != STATUS_APPROVED:
                self._release_fastest_wins_claim(t)
        self.tasks = [t for t in self.tasks if t.id != task_id]
        self._prune_task_order()
        await self.async_save()

    async def set_task_repeat(
        self,
        task_id: str,
        repeat_days: Optional[list[int] | list[str]] = None,
        repeat_child_id: Optional[str] = None,
        repeat_child_ids: Optional[list[str]] = None,
        schedule_mode: Optional[str] = None,
        monthly_day: Optional[int] = None,
    ):
        t = self._get_task(task_id)

        if monthly_day is not None:
            t.monthly_day = self._validate_monthly_day(monthly_day)

        # Normalize schedule mode
        if schedule_mode is not None:
            try:
                mode = str(schedule_mode or "").strip().lower()
            except Exception:
                mode = ""
            if mode not in ("", "repeat", "weekly", "monthly"):
                mode = ""
            t.schedule_mode = mode

        def _norm_days(days):
            if not days:
                return []
            key = {"mon": 0, "tue": 1, "wed": 2, "thu": 3, "fri": 4, "sat": 5, "sun": 6}
            out = []
            for d in days:
                if isinstance(d, int):
                    if 0 <= d <= 6:
                        out.append(int(d))
                else:
                    dd = str(d).strip().lower()[:3]
                    if dd in key:
                        out.append(key[dd])
            return sorted(set(out))

        # Weekly uses a single weekday and monthly uses monthly_day.
        try:
            mode = str(getattr(t, "schedule_mode", "") or "").strip().lower()
        except Exception:
            mode = ""
        if mode == "weekly":
            days = t.repeat_days if repeat_days is None else repeat_days
            t.repeat_days = _norm_days(days)[:1] or [0]
        elif mode == "monthly":
            t.repeat_days = []
        else:
            t.repeat_days = _norm_days(repeat_days)

        # normalize multi child ids
        ids: list[str] = []
        try:
            for cid in (repeat_child_ids or []):
                if not cid:
                    continue
                self._get_child(cid)
                if cid not in ids:
                    ids.append(cid)
        except Exception:
            pass

        # keep legacy single field for backward compat
        if repeat_child_id:
            try:
                self._get_child(repeat_child_id)
                if repeat_child_id not in ids:
                    ids.append(repeat_child_id)
                t.repeat_child_id = repeat_child_id
            except Exception:
                # clear legacy if invalid
                t.repeat_child_id = None
        else:
            t.repeat_child_id = None

        t.repeat_child_ids = ids

        # Enforce mutual exclusion: weekly/monthly templates cannot carry unfinished.
        try:
            is_template = (t.assigned_to is None) or (str(t.assigned_to).strip() == "")
        except Exception:
            is_template = False
        if is_template and mode in ("weekly", "monthly"):
            t.persist_until_completed = False

        # If this is a template and early-bonus repeat is active, ensure instances exist.
        try:
            await self._maybe_spawn_repeat_bonus_instances(t)
        except Exception:
            pass
        await self.async_save()

    async def rename_task_icon(self, icon_id: str, label: str):
        label = str(label or "").strip()[:80]
        if icon_id not in self.task_icons:
            raise ValueError("icon_not_found")
        if not label:
            raise ValueError("missing_icon_label")
        self.task_icons[icon_id] = label
        await self.async_save()

    async def delete_task_icon(self, icon_id: str):
        """Remove an uploaded icon from the picker.

        The image file stays, because existing chores may still show it.
        """
        if self.task_icons.pop(icon_id, None) is None:
            raise ValueError("icon_not_found")
        await self.async_save()

    async def set_task_icon(self, task_id: str, icon: Optional[str] = None):
        t = self._get_task(task_id)
        t.icon = (icon or "").strip()
        await self.async_save()

    async def update_task(
        self,
        task_id: str,
        title: Optional[str] = None,
        points: Optional[int] = None,
        description: Optional[str] = None,
        due: Optional[str] = None,
        time_bonus_enabled: Optional[bool] = None,
        time_bonus_before: Optional[str] = None,
        time_bonus_points: Optional[int] = None,
        early_bonus_enabled: Optional[bool] = None,
        early_bonus_days: Optional[int] = None,
        early_bonus_points: Optional[int] = None,
        bonus_enabled: Optional[bool] = None,
        bonus_title: Optional[str] = None,
        bonus_points: Optional[int] = None,
        icon: Optional[str] = None,
        persist_until_completed: Optional[bool] = None,
        quick_complete: Optional[bool] = None,
        skip_approval: Optional[bool] = None,
        confirm_done: Optional[bool] = None,
        categories: Optional[list[str]] = None,
        fastest_wins: Optional[bool] = None,
        mark_overdue: Optional[bool] = None,
        multiple_per_day: Optional[bool] = None,
        penalty_points: Optional[int] = None,
        penalty_time: Optional[str] = None,
        due_time: Optional[str] = None,
    ):
        """Update core editable fields on a task.

        Note: Repeat settings are managed via set_task_repeat.
        """
        t = self._get_task(task_id)
        time_changed = due_time is not None and self._validate_due_time(due_time) != t.due_time
        if time_changed:
            t.due_time = due_time
        is_template = False
        try:
            is_template = (t.assigned_to is None) or (str(t.assigned_to).strip() == "")
        except Exception:
            is_template = False
        if title is not None:
            t.title = str(title).strip()
        if points is not None:
            try:
                t.points = int(points)
            except Exception:
                # ignore invalid, keep previous value
                pass
        if description is not None:
            t.description = str(description).strip()
        due_changed = due is not None and (str(due).strip() or None) != t.due
        if due is not None:
            t.due = str(due).strip() or None
        if time_bonus_enabled is not None:
            t.time_bonus_enabled = bool(time_bonus_enabled)

        if time_bonus_before is not None:
            t.time_bonus_before = str(time_bonus_before or "").strip()

        if time_bonus_points is not None:
            try:
                t.time_bonus_points = max(0, int(time_bonus_points))
            except Exception:
                t.time_bonus_points = getattr(t, "time_bonus_points", 0) or 0

        # If explicitly disabled, clear config so UI doesn’t “half-enable”
        if time_bonus_enabled is False:
            t.time_bonus_before = ""
            t.time_bonus_points = 0
        if early_bonus_enabled is not None:
            t.early_bonus_enabled = bool(early_bonus_enabled)
        if early_bonus_days is not None:
            try:
                t.early_bonus_days = max(0, int(early_bonus_days))
            except Exception:
                t.early_bonus_days = getattr(t, "early_bonus_days", 0) or 0
        if early_bonus_points is not None:
            try:
                t.early_bonus_points = max(0, int(early_bonus_points))
            except Exception:
                t.early_bonus_points = getattr(t, "early_bonus_points", 0) or 0
        if bonus_enabled is not None:
            t.bonus_enabled = bool(bonus_enabled)
        if bonus_title is not None:
            t.bonus_title = str(bonus_title).strip()
        if bonus_points is not None:
            try:
                t.bonus_points = max(0, int(bonus_points))
            except Exception:
                t.bonus_points = getattr(t, "bonus_points", 0) or 0
        if bonus_enabled is None and (bonus_title is not None or bonus_points is not None):
            try:
                t.bonus_enabled = bool(str(getattr(t, "bonus_title", "") or "").strip() or int(getattr(t, "bonus_points", 0) or 0) > 0)
            except Exception:
                pass
        if bonus_enabled is False:
            t.bonus_title = ""
            t.bonus_points = 0
            t.bonus_completed_ts = None
            t.bonus_approved = False
            t.bonus_approved_at = None
        if icon is not None:
            t.icon = str(icon).strip()
        if persist_until_completed is not None:
            t.persist_until_completed = bool(persist_until_completed)
        if multiple_per_day is not None:
            t.multiple_per_day = bool(multiple_per_day)
        if quick_complete is not None:
            t.quick_complete = bool(quick_complete)
        if skip_approval is not None:
            t.skip_approval = bool(skip_approval)
        if confirm_done is not None:
            t.confirm_done = bool(confirm_done)
        if categories is not None:
            # set categories to validated list
            new_ids: list[str] = []
            try:
                for cid in (categories or []):
                    if any(c.id == cid for c in self.categories):
                        if cid not in new_ids:
                            new_ids.append(cid)
            except Exception:
                new_ids = []
            t.categories = new_ids

        if fastest_wins is not None:
            t.fastest_wins = bool(fastest_wins)
        if mark_overdue is not None:
            t.mark_overdue = bool(mark_overdue)

        self._configure_penalty(t, penalty_points, penalty_time, due_changed or time_changed)

        # Keep already spawned repeat instances in sync with the template.
        # This addresses the UX expectation that editing a task under "Tasks" updates the
        # already assigned tasks that were created from it.
        if is_template:
            try:
                active_statuses = {STATUS_ASSIGNED, STATUS_IN_PROGRESS, STATUS_AWAITING, STATUS_REJECTED}
                for inst in self.tasks:
                    if not getattr(inst, "assigned_to", None):
                        continue
                    if getattr(inst, "status", None) not in active_statuses:
                        # Keep approved history immutable
                        continue

                    linked = inst.repeat_template_id == t.id
                    if not linked and inst.penalty_template_id != t.id:
                        continue
                    if time_changed:
                        inst.due_time = t.due_time
                    if due_changed and (inst.penalty_points or t.penalty_points):
                        inst.due = t.due
                    self._configure_penalty(inst, t.penalty_points, t.penalty_time, due_changed or time_changed)
                    if not linked:
                        continue
                    inst.title = t.title
                    inst.points = int(t.points)
                    inst.description = getattr(t, "description", "") or ""
                    inst.icon = getattr(t, "icon", "") or ""
                    inst.categories = list(getattr(t, "categories", []) or [])
                    inst.time_bonus_enabled = bool(getattr(t, "time_bonus_enabled", False))
                    inst.time_bonus_before = str(getattr(t, "time_bonus_before", "") or "").strip()
                    inst.time_bonus_points = int(getattr(t, "time_bonus_points", 0) or 0)
                    inst.early_bonus_enabled = bool(getattr(t, "early_bonus_enabled", False))
                    inst.early_bonus_days = int(getattr(t, "early_bonus_days", 0) or 0)
                    inst.early_bonus_points = int(getattr(t, "early_bonus_points", 0) or 0)
                    inst.bonus_enabled = bool(getattr(t, "bonus_enabled", False))
                    inst.bonus_title = str(getattr(t, "bonus_title", "") or "").strip()
                    inst.bonus_points = int(getattr(t, "bonus_points", 0) or 0)
                    inst.persist_until_completed = bool(getattr(t, "persist_until_completed", False))
                    inst.multiple_per_day = bool(getattr(t, "multiple_per_day", False))
                    inst.quick_complete = bool(getattr(t, "quick_complete", False))
                    inst.skip_approval = bool(getattr(t, "skip_approval", False))
                    inst.confirm_done = bool(getattr(t, "confirm_done", False))
                    inst.mark_overdue = bool(getattr(t, "mark_overdue", True))
                    inst.fastest_wins = bool(getattr(t, "fastest_wins", False))
            except Exception:
                pass

        # If this is a template and early-bonus repeat is active, ensure instances exist.
        try:
            await self._maybe_spawn_repeat_bonus_instances(t)
        except Exception:
            pass
        await self.async_save()

    @staticmethod
    def _validate_due_time(value):
        if value is not None and value != "" and (not isinstance(value, str) or not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value)):
            raise ValueError("due_time must be HH:MM or empty")
        return value or ""

    def _configure_penalty(self, task, points, clock, reschedule=False):
        amount = task.penalty_points if points is None else int(points)
        clock = task.penalty_time if clock is None else str(clock).strip()
        if amount < 0 or (clock and not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", clock)):
            raise ValueError("Invalid deadline deduction")
        if not reschedule and (amount, clock) == (task.penalty_points, task.penalty_time):
            return
        task.penalty_points, task.penalty_time = amount, clock
        task.penalty_deadline = 0
        if not amount or not task.assigned_to or task.penalty_settled:
            return
        now = dt_util.now()
        try:
            day = (date.fromisoformat(task.due[:10]) if task.due else
                   dt_util.as_local(datetime.fromisoformat(task.created)).date())
        except (ValueError, TypeError):
            return
        deadline = datetime.fromisoformat(f"{day}T{clock or task.due_time or '23:59:59.999'}").replace(tzinfo=now.tzinfo)
        if deadline.timestamp() >= now.timestamp():
            task.penalty_deadline = int(deadline.timestamp() * 1000)

    def _settle_penalty(self, task, now):
        deadline = task.penalty_deadline
        if task.penalty_settled or not deadline or now.timestamp() * 1000 <= deadline:
            return False
        task.penalty_settled = True
        timely = task.completed_ts is not None and task.completed_ts <= deadline
        taken = task.fastest_wins_claimed_by_child_id not in (None, task.assigned_to)
        child = next((c for c in self.children if c.id == task.assigned_to), None)
        if child and not timely and not taken and self.enable_points:
            child.points -= task.penalty_points
            self.activity_history.append({
                "task_id": task.id, "title": task.title, "child_id": child.id, "child_name": child.name,
                "status": "deadline_missed", "points": -task.penalty_points, "completed_ts": deadline,
                "day": dt_util.as_local(datetime.fromtimestamp(deadline / 1000, timezone.utc)).date().isoformat(),
            })
        return True

    def settle_due_penalties(self, now):
        changed = False
        for task in self.tasks:
            if self._settle_penalty(task, now):
                changed = True
        return changed

    async def daily_rollover(self):
        """Midnight housekeeping: start fresh each day.

                - Remove tasks from previous days unless explicitly configured to carry.
        - Then create today's repeated tasks based on the repeat templates captured
          from the existing tasks before cleanup.
        """


        now = dt_util.now()  # aware, local
        self.settle_due_penalties(now)
        today = now.date()
        weekday = now.weekday()  # 0=Mon..6=Sun

        # Capture scheduled templates BEFORE cleanup so we don't lose the plan
        templates = []
        for t in self.tasks:
            try:
                mode = str(getattr(t, "schedule_mode", "") or "").strip().lower()
            except Exception:
                mode = ""
            # Backwards compat: if no mode but repeat_days exists, treat as repeat.
            is_scheduled = bool(getattr(t, "repeat_days", None)) or (mode in ("weekly", "monthly", "repeat"))
            if not is_scheduled:
                continue

            # targets can be multiple children
            targets = list(getattr(t, "repeat_child_ids", []) or [])
            if not targets and getattr(t, "repeat_child_id", None):
                targets = [t.repeat_child_id]
            templates.append({
                "id": t.id,
                "title": t.title,
                "points": t.points,
                "description": t.description,
                "repeat_days": list(getattr(t, "repeat_days", []) or []),
                "schedule_mode": mode,
                "monthly_day": t.monthly_day,
                "icon": t.icon,
                "due": getattr(t, "due", None),
                "time_bonus_enabled": getattr(t, "time_bonus_enabled", False),
                "time_bonus_before": getattr(t, "time_bonus_before", ""),
                "time_bonus_points": getattr(t, "time_bonus_points", 0),
                "early_bonus_enabled": getattr(t, "early_bonus_enabled", False),
                "early_bonus_days": getattr(t, "early_bonus_days", 0),
                "early_bonus_points": getattr(t, "early_bonus_points", 0),
                "bonus_enabled": getattr(t, "bonus_enabled", False),
                "bonus_title": getattr(t, "bonus_title", ""),
                "bonus_points": getattr(t, "bonus_points", 0),
                "persist_until_completed": getattr(t, "persist_until_completed", False),
                "multiple_per_day": getattr(t, "multiple_per_day", False),
                "quick_complete": getattr(t, "quick_complete", False),
                "skip_approval": getattr(t, "skip_approval", False),
                "confirm_done": getattr(t, "confirm_done", False),
                "categories": list(getattr(t, "categories", []) or []),
                "targets": [x for x in targets if x],
                "due_time": t.due_time,
                "penalty_points": t.penalty_points, "penalty_time": t.penalty_time,
                "mark_overdue": getattr(t, "mark_overdue", True),
                "fastest_wins": bool(getattr(t, "fastest_wins", False)),
            })

        def _local_created_date(task: Task):
            created_raw = getattr(task, "created", None)
            if not created_raw:
                return None
            try:
                created_dt = dt_util.parse_datetime(str(created_raw))
                if created_dt is None:
                    created_dt = datetime.fromisoformat(str(created_raw))
                return dt_util.as_local(created_dt).date()
            except Exception:
                return None

        # 1) Roll/clean older tasks with rules:
        #    - NEVER remove unassigned template tasks (assigned_to is empty)
        #    - Only carry tasks forward when persist_until_completed is true and task is not approved.
        kept: list[Task] = []
        scheduled_ids = {tpl['id'] for tpl in templates}
        for t in self.tasks:
            is_template = not (getattr(t, "assigned_to", None) and str(getattr(t, "assigned_to", "")).strip())
            if is_template:
                kept.append(t)
                continue

            created_date = _local_created_date(t)
            # If created is missing/invalid, treat it as "old" so it doesn't stick around forever.
            is_older = (created_date is None) or (created_date < today)
            if is_older:
                if not t.penalty_settled and t.penalty_deadline and t.status != STATUS_APPROVED:
                    kept.append(t)
                    continue
                if (t.multiple_per_day and t.status in (STATUS_ASSIGNED, STATUS_IN_PROGRESS)
                        and t.repeat_template_id not in scheduled_ids and not t.fastest_wins_claimed_by_child_id):
                    t.created = datetime.now(timezone.utc).isoformat()
                    t.extra_occurrence = False
                    t.penalty_settled = False
                    self._configure_penalty(t, None, None, True)
                    kept.append(t)
                    continue
                if getattr(t, "status", None) == STATUS_AWAITING:
                    kept.append(t)
                    continue
                if bool(getattr(t, "persist_until_completed", False)) and getattr(t, "status", None) != STATUS_APPROVED:
                    if getattr(t, "status", None) == STATUS_ASSIGNED and getattr(t, "fastest_wins_claimed_ts", None) != None:
                        continue
                    from datetime import datetime as _dt, timezone as _tz
                    t.created = _dt.now(_tz.utc).isoformat()
                    t.carried_over = True
                    kept.append(t)
                else:
                    continue
            else:
                kept.append(t)
        self.tasks = kept

        # 2) Auto-create today's repeated tasks from captured templates
        # Prefer using repeat_template_id to detect existing active instances (more robust than title/date).
        def _active_instance_exists(template_id: str, child_id: str) -> bool:
            # Deliberately NOT the same as self._active_repeat_instance_exists():
            # a task carried over from a previous day (kept above because it's
            # still awaiting approval) must not block today's fresh occurrence
            # from spawning - the parent still needs to review that older one
            # separately, and the child still needs a new one to do today.
            # Only a task actually created *today* should count as "already
            # exists" here. Otherwise an unapproved task silently stopped the
            # chore from ever repeating again (#42).
            if not template_id:
                return False
            try:
                for x in self.tasks:
                    if x.assigned_to != child_id:
                        continue
                    if getattr(x, "repeat_template_id", None) != template_id:
                        continue
                    if x.status not in (STATUS_ASSIGNED, STATUS_IN_PROGRESS, STATUS_AWAITING):
                        continue
                    if _local_created_date(x) != today:
                        continue
                    return True
            except Exception:
                pass
            return False

        for tpl in templates:
            rdays = tpl.get("repeat_days") or []
            try:
                mode = str(tpl.get("schedule_mode") or "").strip().lower()
            except Exception:
                mode = ""

            # Backwards compat: if no mode but repeat_days exists, treat as repeat.
            if mode in ("", "repeat"):
                if not rdays:
                    continue
            elif mode == "weekly":
                rdays = rdays[:1] or [0]
            elif mode == "monthly":
                rdays = []
            else:
                # unknown -> ignore
                continue
            targets = tpl.get("targets") or []

            is_bonus_repeat = bool(tpl.get("early_bonus_enabled")) and int(tpl.get("early_bonus_days", 0) or 0) > 0 and int(tpl.get("early_bonus_points", 0) or 0) > 0
            if is_bonus_repeat:
                # Ignore any fixed date in tpl['due']; deadline is derived from schedule.
                tpl_id = str(tpl.get("id") or "")
                if mode == "monthly":
                    due_iso = self._next_monthly_due_iso(today, monthly_day=tpl["monthly_day"])
                else:
                    due_iso = self._next_repeat_due_iso(today, list(rdays), include_today=True)
                if tpl_id and due_iso:
                    for target in targets:
                        if not target:
                            continue
                        if self._active_repeat_instance_exists(tpl_id, target):
                            continue
                        await self.add_task(
                            title=tpl["title"],
                            points=tpl["points"],
                            description=tpl["description"],
                            assigned_to=target,
                            icon=tpl.get("icon") or "",
                            due=due_iso,
                            repeat_template_id=tpl_id,
                            time_bonus_enabled=tpl.get("time_bonus_enabled", False),
                            time_bonus_before=tpl.get("time_bonus_before", ""),
                            time_bonus_points=tpl.get("time_bonus_points", 0),
                            early_bonus_enabled=True,
                            early_bonus_days=int(tpl.get("early_bonus_days", 0) or 0),
                            early_bonus_points=int(tpl.get("early_bonus_points", 0) or 0),
                            bonus_enabled=bool(tpl.get("bonus_enabled", False)),
                            bonus_title=str(tpl.get("bonus_title", "") or ""),
                            bonus_points=int(tpl.get("bonus_points", 0) or 0),
                            persist_until_completed=True,
                            multiple_per_day=tpl.get("multiple_per_day", False),
                            quick_complete=tpl.get("quick_complete", False),
                            skip_approval=tpl.get("skip_approval", False),
                            confirm_done=tpl.get("confirm_done", False),
                            categories=list(tpl.get("categories") or []),
                            due_time=tpl["due_time"],
                            penalty_points=tpl["penalty_points"], penalty_time=tpl["penalty_time"],
                            mark_overdue=tpl.get("mark_overdue", True),
                            fastest_wins=bool(tpl.get("fastest_wins", False)),
                            fastest_wins_template_id=(tpl_id if tpl.get("fastest_wins") else None),
                        )
                continue

            # Scheduled behavior: create on the scheduled boundary.
            should_spawn = False
            if mode in ("", "repeat"):
                should_spawn = weekday in (rdays or [])
            elif mode == "weekly":
                should_spawn = weekday in rdays
            elif mode == "monthly":
                should_spawn = self._next_monthly_due_iso(today, monthly_day=tpl["monthly_day"]) == today.isoformat()

            if should_spawn:
                tpl_id = str(tpl.get("id") or "")
                for target in targets:
                    if not target:
                        continue
                    if _active_instance_exists(tpl_id, target):
                        continue
                    # Fallback de-dupe (in case older data didn't set repeat_template_id)
                    try:
                        if any(
                            (x.assigned_to == target and x.title == tpl.get("title") and _local_created_date(x) == today)
                            for x in self.tasks
                        ):
                            continue
                    except Exception:
                        pass

                    await self.add_task(
                        title=tpl["title"],
                        points=tpl["points"],
                        description=tpl["description"],
                        assigned_to=target,
                        icon=tpl.get("icon") or "",
                        due=tpl.get("due"),
                        repeat_template_id=tpl_id or None,
                        time_bonus_enabled=tpl.get("time_bonus_enabled", False),
                        time_bonus_before=tpl.get("time_bonus_before", ""),
                        time_bonus_points=tpl.get("time_bonus_points", 0),
                        early_bonus_enabled=tpl.get("early_bonus_enabled"),
                        early_bonus_days=tpl.get("early_bonus_days"),
                        early_bonus_points=tpl.get("early_bonus_points"),
                        bonus_enabled=tpl.get("bonus_enabled"),
                        bonus_title=tpl.get("bonus_title"),
                        bonus_points=tpl.get("bonus_points"),
                        persist_until_completed=(tpl.get("persist_until_completed", False) if mode in ("", "repeat") else False),
                        multiple_per_day=tpl.get("multiple_per_day", False),
                        quick_complete=tpl.get("quick_complete", False),
                        skip_approval=tpl.get("skip_approval", False),
                        confirm_done=tpl.get("confirm_done", False),
                        categories=list(tpl.get("categories") or []),
                        due_time=tpl["due_time"],
                        penalty_points=tpl["penalty_points"], penalty_time=tpl["penalty_time"],
                        mark_overdue=tpl.get("mark_overdue", True),
                        fastest_wins=bool(tpl.get("fastest_wins", False)),
                        fastest_wins_template_id=(tpl_id if tpl.get("fastest_wins") else None),
                    )

        self._prune_task_order()
        await self.async_save()

    async def reset_points(self, child_id: Optional[str] = None):
        if child_id:
            c = self._get_child(child_id)
            c.points = 0
        else:
            for c in self.children:
                c.points = 0
        await self.async_save()

    async def add_points(self, child_id: str, points: int):
        c = self._get_child(child_id)
        c.points += int(points)
        await self.async_save()

    # --- Shop API ---
    def _shop_child_ids(self, child_ids):
        if not isinstance(child_ids, list) or not all(isinstance(cid, str) for cid in child_ids):
            raise ValueError("child_ids must be a list of child IDs")
        for cid in child_ids:
            self._get_child(cid)
        return list(dict.fromkeys(child_ids))

    async def add_shop_item(self, title: str, price: int, icon: Optional[str] = None, image: Optional[str] = None, active: bool = True, actions: Optional[List[Dict[str, Any]]] = None, requires_delivery: bool = False, child_ids: Optional[list[str]] = None, action_user_id: Optional[str] = None):
        sid = str(uuid4())
        it = ShopItem(id=sid, title=str(title).strip(), price=int(price), icon=(icon or "").strip(), image=(image or "").strip(), active=bool(active), requires_delivery=requires_delivery,
                      child_ids=self._shop_child_ids(child_ids if child_ids is not None else []))
        try:
            it.actions = self._normalize_actions(actions or [], action_user_id)
        except Exception:
            it.actions = []
        self.items.append(it)
        await self.async_save()
        return it

    async def update_shop_item(self, item_id: str, title: Optional[str] = None, price: Optional[int] = None, icon: Optional[str] = None, image: Optional[str] = None, active: Optional[bool] = None, actions: Optional[List[Dict[str, Any]]] = None, requires_delivery: Optional[bool] = None, child_ids: Optional[list[str]] = None, action_user_id: Optional[str] = None):
        it = self._get_item(item_id)
        if child_ids is not None:
            it.child_ids = self._shop_child_ids(child_ids)
        if requires_delivery is not None:
            it.requires_delivery = requires_delivery
        if title is not None:
            it.title = str(title).strip()
        if price is not None:
            it.price = int(price)
        if icon is not None:
            it.icon = str(icon).strip()
        if image is not None:
            it.image = str(image).strip()
        if active is not None:
            it.active = bool(active)
        if actions is not None:
            try:
                it.actions = self._normalize_actions(actions, action_user_id)
            except Exception:
                it.actions = []
        await self.async_save()
        return it

    async def delete_shop_item(self, item_id: str):
        # capture the item and its image before removing
        try:
            it = self._get_item(item_id)
        except Exception:
            it = None
        img = (getattr(it, "image", "") or "").strip() if it else ""

        self.items = [i for i in self.items if i.id != item_id]
        await self.async_save()

        # Best-effort cleanup of orphaned images stored under /local/chores4kids/
        try:
            if re.fullmatch(r"/local/chores4kids/[a-zA-Z0-9_-][a-zA-Z0-9._-]*", img):
                # only delete if not used by another item or in purchases history
                used_by_item = any((getattr(x, "image", "") or "").strip() == img for x in self.items)
                used_by_purchase = any((getattr(p, "image", "") or "").strip() == img for p in self.purchases)
                if not used_by_item and not used_by_purchase:
                    rel = img[len("/local/"):].lstrip("/")  # e.g. chores4kids/xyz.jpg
                    abs_path = self.hass.config.path("www", *rel.split("/"))
                    def _rm():
                        if os.path.exists(abs_path):
                            try:
                                os.remove(abs_path)
                            except Exception:
                                pass
                    await self.hass.async_add_executor_job(_rm)
        except Exception:
            # Never fail deletion because of cleanup
            pass

    def child_shop_progress(self, child_id, tasks):
        left = overdue = required = approvals = 0
        exempt = set(self.shop_exempt_categories)
        for task in tasks:
            if (task.assigned_to != child_id or task.extra_occurrence or
                    task.fastest_wins_claimed_by_child_id not in (None, child_id)):
                continue
            blocks = not exempt.intersection(task.categories)
            if task.status in (STATUS_ASSIGNED, STATUS_IN_PROGRESS):
                left += 1
                overdue += int(task.mark_overdue and task.carried_over)
                required += int(blocks)
            elif task.status == STATUS_AWAITING and blocks and self.shop_require_approval:
                approvals += 1
        return {"tasks_left": left, "overdue_count": overdue, "required_left": required,
                "required_approvals": approvals, "locked": self.shop_lock_enabled and bool(required or approvals)}

    async def buy_shop_item(self, child_id: str, item_id: str):
        child = self._get_child(child_id)
        it = self._get_item(item_id)
        if self.shop_lock_enabled and self.child_shop_progress(child_id, self.tasks)["locked"]:
            raise ValueError("shop_locked_until_chores_done")
        if it.child_ids and child_id not in it.child_ids:
            raise ValueError("shop_item_unavailable_for_child")
        price = int(it.price)
        if child.points < price:
            raise ValueError("insufficient_points")
        child.points -= price
        pur = Purchase(
            id=str(uuid4()), child_id=child.id, item_id=it.id,
            title=it.title, price=price, icon=it.icon, image=getattr(it, 'image', ''),
            requires_delivery=it.requires_delivery,
            ts=datetime.now(timezone.utc).isoformat(), child_name=child.name
        )
        self.purchases.append(pur)
        await self.async_save()
        # Execute any configured actions asynchronously (non-blocking)
        try:
            actions = getattr(it, "actions", []) or []
            if actions:
                self.hass.async_create_task(self._run_actions(list(actions)))
        except Exception:
            pass
        return pur

    async def mark_purchase_delivered(self, purchase_id: str):
        purchase = next((p for p in self.purchases if p.id == purchase_id), None)
        if purchase is None or not purchase.requires_delivery:
            raise ValueError("Purchase does not exist or does not require delivery")
        if purchase.delivered_at is None:
            purchase.delivered_at = datetime.now(timezone.utc).isoformat()
            await self.async_save()

    async def clear_shop_history(self, child_id: Optional[str] = None):
        """Clear purchase history. If child_id is provided, clear only entries for that child."""
        if child_id:
            # Validate child exists; raises if missing
            self._get_child(child_id)
        self.purchases = [p for p in self.purchases if (child_id and p.child_id != child_id)
                          or (p.requires_delivery and not p.delivered_at)]
        await self.async_save()

    # Helpers
    def _resolve_assigned_task(self, task_id: str, child_id: Optional[str] = None) -> Task:
        """Resolve an explicit instance, or a template plus child, without guessing."""
        task = self._get_task(task_id)
        if not child_id:
            return task
        self._get_child(child_id)
        if task.assigned_to:
            if task.assigned_to != child_id:
                raise ValueError("task_assigned_to_different_child")
            return task
        matches = [t for t in self.tasks
                   if t.repeat_template_id == task_id and t.assigned_to == child_id
                   and t.status not in (STATUS_APPROVED, STATUS_REJECTED)]
        if len(matches) > 1:
            raise ValueError("ambiguous_task_use_assigned_task_id")
        if not matches:
            raise ValueError("assigned_task_not_found_use_assigned_task_id")
        return matches[0]

    def _get_child(self, child_id: str) -> Child:
        for c in self.children:
            if c.id == child_id:
                return c
        raise ValueError("child_not_found")

    def _get_task(self, task_id: str) -> Task:
        for t in self.tasks:
            if t.id == task_id:
                return t
        raise ValueError("task_not_found")

    def _get_category(self, category_id: str) -> Category:
        for cat in self.categories:
            if cat.id == category_id:
                return cat
        raise ValueError("category_not_found")

    # --- Categories ---
    async def add_category(self, name: str, color: str = "") -> Category:
        cid = str(uuid4())
        cat = Category(id=cid, name=str(name).strip(), color=self._normalize_hex_color(color))
        self.categories.append(cat)
        await self.async_save()
        return cat

    async def rename_category(self, category_id: str, new_name: str) -> Category:
        cat = self._get_category(category_id)
        cat.name = str(new_name).strip()
        await self.async_save()
        return cat

    def _normalize_hex_color(self, value: str) -> str:
        v = str(value or "").strip().lower()
        if not v:
            return ""
        if not v.startswith("#"):
            v = "#" + v
        # Expand shorthand #rgb -> #rrggbb
        m3 = re.fullmatch(r"#([0-9a-f]{3})", v)
        if m3:
            r, g, b = m3.group(1)
            return f"#{r}{r}{g}{g}{b}{b}"
        if re.fullmatch(r"#[0-9a-f]{6}", v):
            return v
        raise ValueError("invalid_color")

    async def set_category_color(self, category_id: str, color: str) -> Category:
        cat = self._get_category(category_id)
        cat.color = self._normalize_hex_color(color)
        await self.async_save()
        return cat

    async def reorder_categories(self, order: list[str]) -> None:
        """Persist the admin's chosen category display order to the shared store.

        Previously the display order was kept only in each browser's
        localStorage, so it only ever matched on whichever device last saved
        it - every other device/tablet fell back to raw list order (#37).
        """
        by_id = {c.id: c for c in self.categories}
        ordered: list[Category] = []
        seen: set[str] = set()
        for cid in (order or []):
            cat = by_id.get(str(cid))
            if cat is not None and cat.id not in seen:
                ordered.append(cat)
                seen.add(cat.id)
        # Keep any categories missing from the given order (e.g. added
        # concurrently elsewhere) appended at the end rather than dropped.
        for cat in self.categories:
            if cat.id not in seen:
                ordered.append(cat)
                seen.add(cat.id)
        self.categories = ordered
        await self.async_save()

    async def delete_category(self, category_id: str):
        # remove from tasks and from list
        self.categories = [c for c in self.categories if c.id != category_id]
        for t in self.tasks:
            try:
                if getattr(t, "categories", None):
                    t.categories = [cid for cid in t.categories if cid != category_id]
            except Exception:
                pass
        await self.async_save()

    # shop helpers
    def _get_item(self, item_id: str):
        for i in self.items:
            if i.id == item_id:
                return i
        raise ValueError("item_not_found")

    # ---- Shop action engine ----
    def _normalize_actions(self, actions: Optional[List[Dict[str, Any]]], user_id=None):
        """Normalize incoming action steps into a compact, safe representation.

        Supported formats in input:
        - {type:'delay', seconds: N}
        - {type:'entity_service', entity_id:'switch.xyz', op:'turn_on'}
        - {type:'service', domain:'switch', service:'turn_on', entity_id:'switch.xyz', data:{}}
        """
        out: List[Dict[str, Any]] = []
        if not actions:
            return out
        for step in actions:
            try:
                t = str(step.get("type") or step.get("kind") or "").lower()
                if t == "delay":
                    sec = int(step.get("seconds") or step.get("secs") or 0)
                    if sec > 0:
                        out.append({"type": "delay", "seconds": sec})
                    continue
                if t in ("entity_service", "service", "call_service"):
                    ent = str(step.get("entity_id") or "").strip()
                    if not ent:
                        continue
                    dom = ent.split(".", 1)[0]
                    op = str(step.get("op") or step.get("service") or "turn_on").strip()
                    data = step.get("data") or {}
                    out.append({
                        "type": "service",
                        "user_id": user_id,
                        "domain": step.get("domain") or dom,
                        "service": op,
                        "entity_id": ent,
                        "data": data,
                    })
            except Exception:
                continue
        return out

    async def _run_actions(self, actions: List[Dict[str, Any]]):
        for step in actions:
            try:
                if step.get("type") == "delay":
                    sec = int(step.get("seconds") or 0)
                    if sec > 0:
                        await asyncio.sleep(sec)
                elif step.get("type") == "service":
                    domain = step.get("domain")
                    service = step.get("service")
                    data = dict(step.get("data") or {})
                    ent = step.get("entity_id")
                    if ent:
                        data.setdefault("entity_id", ent)
                    if domain and service:
                        from homeassistant.core import Context
                        user_id = step.get("user_id")
                        if user_id:
                            user = await self.hass.auth.async_get_user(user_id)
                            if user is None or not user.is_active:
                                continue
                        await self.hass.services.async_call(
                            domain, service, data, blocking=False, context=Context(user_id=user_id)
                        )
            except Exception:
                # Keep processing remaining steps
                continue
    @staticmethod
    def _task_time_bonus(task: Task) -> int:
        try:
            if not bool(getattr(task, "time_bonus_enabled", False)):
                return 0
            if bool(getattr(task, "carried_over", False)):
                return 0

            pts = int(getattr(task, "time_bonus_points", 0) or 0)
            if pts <= 0:
                return 0

            comp_ts = getattr(task, "completed_ts", None)
            if not comp_ts:
                return 0

            hhmm = str(getattr(task, "time_bonus_before", "") or "").strip()
            m = re.fullmatch(r"([01]\d|2[0-3]):([0-5]\d)", hhmm)
            if not m:
                return 0

            hh = int(m.group(1))
            mm = int(m.group(2))

            # cutoff on the SAME LOCAL DAY as completion
            completed_local = dt_util.as_local(dt_util.utc_from_timestamp(int(comp_ts) / 1000.0))
            cutoff_local = completed_local.replace(hour=hh, minute=mm, second=0, microsecond=0)
            cutoff_ms = int(dt_util.as_utc(cutoff_local).timestamp() * 1000)

            return pts if int(comp_ts) < cutoff_ms else 0
        except Exception:
            return 0

# ---- Point shop ----

@dataclass
class ShopItem:
    id: str
    title: str
    price: int
    icon: str = ""
    image: str = ""
    active: bool = True
    actions: List[Dict[str, Any]] = field(default_factory=list)
    child_ids: list[str] = field(default_factory=list)
    requires_delivery: bool = False

@dataclass
class Purchase:
    id: str
    child_id: str
    item_id: str
    title: str
    price: int
    icon: str = ""
    image: str = ""
    ts: str = ""

    # Optional denormalized for convenience (filled when saving)
    child_name: str = ""
    requires_delivery: bool = False
    delivered_at: Optional[str] = None

# End of storage
