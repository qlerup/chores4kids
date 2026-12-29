from __future__ import annotations
from homeassistant.components.sensor import SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.config_entries import ConfigEntry
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import device_registry as dr

from .const import CONF_PARENT_USERS, DOMAIN, SIGNAL_CHILDREN_UPDATED, SIGNAL_DATA_UPDATED
from .storage import KidsChoresStore

async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback):
    store: KidsChoresStore = hass.data[DOMAIN]["store"]

    entities: dict[str, KidsChoresPointsSensor] = {}
    all_tasks_sensor: Chores4KidsAllTasksSensor | None = None
    shop_sensor: Chores4KidsShopSensor | None = None
    ui_sensor: Chores4KidsUiSensor | None = None

    async def _cleanup_removed_entities(removed_ids: set[str]):
        registry = er.async_get(hass)
        dev_registry = dr.async_get(hass)
        for rid in removed_ids:
            ent = entities.pop(rid, None)
            if ent is None:
                continue
            # Remove entity from state machine
            await ent.async_remove()
            # Remove from entity registry to avoid leftover 'unavailable' restored entities
            reg_entry = registry.async_get(ent.entity_id)
            device_id = reg_entry.device_id if reg_entry else None
            if reg_entry:
                registry.async_remove(ent.entity_id)
            # Remove device if empty
            if device_id:
                device = dev_registry.async_get(device_id)
                if device:
                    # if no entities left on device, remove it
                    if not [e for e in registry.entities.values() if e.device_id == device_id]:
                        dev_registry.async_remove_device(device_id)

    @callback
    def _sync_entities():
        # Add missing children sensors
        for ch in store.children:
            key = ch.id
            if key not in entities:
                ent = KidsChoresPointsSensor(store, ch.id)
                entities[key] = ent
                async_add_entities([ent])
        # Ensure global tasks sensor exists
        nonlocal all_tasks_sensor
        if all_tasks_sensor is None:
            all_tasks_sensor = Chores4KidsAllTasksSensor(store)
            async_add_entities([all_tasks_sensor])
        # Ensure shop sensor exists
        nonlocal shop_sensor
        if shop_sensor is None:
            shop_sensor = Chores4KidsShopSensor(store)
            async_add_entities([shop_sensor])

        # Ensure UI settings sensor exists
        nonlocal ui_sensor
        if ui_sensor is None:
            ui_sensor = Chores4KidsUiSensor(store, entry)
            async_add_entities([ui_sensor])
        # Remove sensors for deleted children (runtime removal + registry/device cleanup)
        current_ids = {c.id for c in store.children}
        removed_ids = set(entities.keys()) - current_ids
        if removed_ids:
            hass.async_create_task(_cleanup_removed_entities(removed_ids))

        # Purge orphan registry entries from older versions (slug-based unique_ids)
        registry = er.async_get(hass)
        reg_entries = er.async_entries_for_config_entry(registry, entry.entry_id)
        for e in reg_entries:
            if e.platform != "sensor":
                continue
            uid = e.unique_id or ""
            if uid.startswith("chores4kids_points_"):
                suffix = uid.replace("chores4kids_points_", "")
                if suffix not in current_ids:
                    # remove entity and its device
                    device_id = e.device_id
                    registry.async_remove(e.entity_id)
                    if device_id:
                        dev_registry = dr.async_get(hass)
                        device = dev_registry.async_get(device_id)
                        if device and not [x for x in registry.entities.values() if x.device_id == device_id]:
                            dev_registry.async_remove_device(device_id)

    @callback
    def _handle_children_updated():
        _sync_entities()

    @callback
    def _handle_data_updated():
        for ent in entities.values():
            ent.async_schedule_update_ha_state(True)
        if all_tasks_sensor is not None:
            all_tasks_sensor.async_schedule_update_ha_state(True)
        if shop_sensor is not None:
            shop_sensor.async_schedule_update_ha_state(True)
        if ui_sensor is not None:
            ui_sensor.async_schedule_update_ha_state(True)

    async def _options_updated(hass, updated_entry):
        if ui_sensor is not None:
            ui_sensor.async_write_ha_state()

    _sync_entities()
    entry.async_on_unload(entry.add_update_listener(_options_updated))

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_CHILDREN_UPDATED, _handle_children_updated))
    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_DATA_UPDATED, _handle_data_updated))

class KidsChoresPointsSensor(SensorEntity):
    _attr_has_entity_name = True

    def __init__(self, store: KidsChoresStore, child_id: str):
        self._store = store
        self._child_id = child_id
        ch = self._child
        # Use stable child id for unique_id so renames don't create orphan entities
        self._attr_unique_id = f"chores4kids_points_{ch.id}"
        self._attr_name = f"Chores4Kids Points {ch.name}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"child_{ch.id}")},
            name=f"Chores4Kids – {ch.name}",
            manufacturer="Chores4Kids",
            model="Virtual Child",
        )

    @property
    def _child(self):
        # simple resolver; raise if missing
        for c in self._store.children:
            if c.id == self._child_id:
                return c
        # fallback dummy to avoid crashes if removed
        return type("X", (), {"id": self._child_id, "name": "(deleted)", "slug": "deleted", "points": 0})

    @property
    def native_value(self):
        return self._child.points

    @property
    def extra_state_attributes(self):
        ch = self._child
        tasks = self._store.get_child_tasks(ch.id)
        counts = {
            "assigned_count": sum(1 for t in tasks if t.status == "assigned"),
            "in_progress_count": sum(1 for t in tasks if t.status == "in_progress"),
            "awaiting_approval_count": sum(1 for t in tasks if t.status == "awaiting_approval"),
            "approved_count": sum(1 for t in tasks if t.status == "approved"),
            "rejected_count": sum(1 for t in tasks if t.status == "rejected"),
        }
        # keep tasks lightweight
        tasks_min = [{
            "id": t.id,
            "order_key": self._store._task_order_key(t),
            "title": t.title,
            "points": t.points,
            "status": t.status,
            "due": t.due,
            "time_bonus_enabled": getattr(t, "time_bonus_enabled", False),
            "time_bonus_before": getattr(t, "time_bonus_before", ""),
            "time_bonus_points": getattr(t, "time_bonus_points", 0),
            "time_bonus_awarded": getattr(t, "time_bonus_awarded", 0),
            "time_bonus_awarded_ts": getattr(t, "time_bonus_awarded_ts", None),
            "early_bonus_enabled": getattr(t, "early_bonus_enabled", False),
            "early_bonus_days": getattr(t, "early_bonus_days", 0),
            "early_bonus_points": getattr(t, "early_bonus_points", 0),
            "bonus_enabled": getattr(t, "bonus_enabled", False),
            "bonus_title": getattr(t, "bonus_title", ""),
            "bonus_points": getattr(t, "bonus_points", 0),
            "bonus_completed_ts": getattr(t, "bonus_completed_ts", None),
            "bonus_approved": getattr(t, "bonus_approved", False),
            "completed_ts": getattr(t, "completed_ts", None),
            "icon": getattr(t, "icon", None),
            "categories": getattr(t, "categories", []),
            "carried_over": getattr(t, "carried_over", False),
            "multiple_per_day": getattr(t, "multiple_per_day", False),
            "quick_complete": getattr(t, "quick_complete", False),
            "skip_approval": getattr(t, "skip_approval", False),
            "confirm_done": getattr(t, "confirm_done", False),
            "fastest_wins": getattr(t, "fastest_wins", False),
            "fastest_wins_claimed_by_child_id": getattr(t, "fastest_wins_claimed_by_child_id", None),
            "fastest_wins_claimed_by_child_name": getattr(t, "fastest_wins_claimed_by_child_name", None),
            "fastest_wins_claimed_ts": getattr(t, "fastest_wins_claimed_ts", None),
            "penalty_deadline": t.penalty_deadline if not t.penalty_settled else 0,
            "due_time": t.due_time,
            "penalty_points": t.penalty_points, "penalty_time": t.penalty_time,
            "mark_overdue": getattr(t, "mark_overdue", True),
        } for t in tasks]
        return {
            "child_id": ch.id,
            "name": ch.name,
            "slug": ch.slug,
            "lifetime_earned": int(getattr(ch, "lifetime_earned", 0) or 0),
            "monthly_earned": int(getattr(ch, "monthly_earned", 0) or 0),
            "weekly_earned": int(getattr(ch, "weekly_earned", 0) or 0),
            "shop_progress": self._store.child_shop_progress(ch.id, tasks),
            "pending_count": counts["awaiting_approval_count"],
            "tasks": tasks_min,
            **counts,
        }


class Chores4KidsAllTasksSensor(SensorEntity):
    _attr_has_entity_name = True
    _attr_name = "Chores4Kids Tasks"
    _attr_unique_id = "chores4kids_tasks_all"

    def __init__(self, store: KidsChoresStore):
        self._store = store
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "tasks")},
            name="Chores4Kids – Tasks",
            manufacturer="Chores4Kids",
            model="Task Index",
        )

    @property
    def native_value(self):
        return len(self._store.tasks)

    @property
    def extra_state_attributes(self):
        def child_name(cid: str | None):
            if not cid:
                return None
            for c in self._store.children:
                if c.id == cid:
                    return c.name
            return None
        tasks = [{
            "id": t.id,
            "title": t.title,
            "points": t.points,
            "status": t.status,
            "description": getattr(t, "description", "") or "",
            "due": t.due,
            "repeat_template_id": getattr(t, "repeat_template_id", None),
            "time_bonus_enabled": getattr(t, "time_bonus_enabled", False),
            "time_bonus_before": getattr(t, "time_bonus_before", ""),
            "time_bonus_points": getattr(t, "time_bonus_points", 0),
            "time_bonus_awarded": getattr(t, "time_bonus_awarded", 0),
            "time_bonus_awarded_ts": getattr(t, "time_bonus_awarded_ts", None),
            "early_bonus_enabled": getattr(t, "early_bonus_enabled", False),
            "early_bonus_days": getattr(t, "early_bonus_days", 0),
            "early_bonus_points": getattr(t, "early_bonus_points", 0),
            "bonus_enabled": getattr(t, "bonus_enabled", False),
            "bonus_title": getattr(t, "bonus_title", ""),
            "bonus_points": getattr(t, "bonus_points", 0),
            "bonus_completed_ts": getattr(t, "bonus_completed_ts", None),
            "bonus_approved": getattr(t, "bonus_approved", False),
            "completed_ts": getattr(t, "completed_ts", None),
            "assigned_to": t.assigned_to,
            "assigned_to_name": child_name(t.assigned_to),
            "created": getattr(t, "created", None),
            "icon": getattr(t, "icon", None),
            "repeat_days": t.repeat_days,
            "monthly_day": t.monthly_day,
            "schedule_mode": getattr(t, "schedule_mode", ""),
            "repeat_child_id": getattr(t, "repeat_child_id", None),
            "repeat_child_ids": getattr(t, "repeat_child_ids", []),
            "persist_until_completed": getattr(t, "persist_until_completed", False),
            "multiple_per_day": getattr(t, "multiple_per_day", False),
            "quick_complete": getattr(t, "quick_complete", False),
            "skip_approval": getattr(t, "skip_approval", False),
            "confirm_done": getattr(t, "confirm_done", False),
            "categories": getattr(t, "categories", []),
            "carried_over": getattr(t, "carried_over", False),
            "fastest_wins": getattr(t, "fastest_wins", False),
            "fastest_wins_template_id": getattr(t, "fastest_wins_template_id", None),
            "fastest_wins_claimed_by_child_id": getattr(t, "fastest_wins_claimed_by_child_id", None),
            "fastest_wins_claimed_by_child_name": getattr(t, "fastest_wins_claimed_by_child_name", None),
            "fastest_wins_claimed_ts": getattr(t, "fastest_wins_claimed_ts", None),
            "penalty_deadline": t.penalty_deadline if not t.penalty_settled else 0,
            "due_time": t.due_time,
            "penalty_points": t.penalty_points, "penalty_time": t.penalty_time,
            "mark_overdue": getattr(t, "mark_overdue", True),
        } for t in self._store.tasks]
        categories = [
            {
                "id": cat.id,
                "name": cat.name,
                "color": getattr(cat, "color", ""),
            }
            for cat in getattr(self._store, "categories", [])
        ]
        return {"tasks": tasks, "categories": categories}


class Chores4KidsUiSensor(SensorEntity):
    _attr_has_entity_name = True
    _attr_name = "Chores4Kids UI"
    _attr_unique_id = "chores4kids_ui"

    def __init__(self, store: KidsChoresStore, entry: ConfigEntry):
        self._entry = entry
        self._store = store
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "ui")},
            name="Chores4Kids – UI",
            manufacturer="Chores4Kids",
            model="UI Settings",
        )

    @property
    def native_value(self):
        try:
            return "configured" if bool(getattr(self._store, "ui_colors", {}) or {}) else "default"
        except Exception:
            return "default"

    @property
    def extra_state_attributes(self):
        colors = getattr(self._store, "ui_colors", {}) or {}
        # expose explicit keys for stable frontend lookup
        return {
            "parent_users": self._entry.options.get(CONF_PARENT_USERS, []),
            "task_icons": dict(self._store.task_icons),
            "points_label": self._store.points_label,
            "chore_columns": self._store.chore_columns,
            "shop_lock_enabled": self._store.shop_lock_enabled,
            "shop_require_approval": self._store.shop_require_approval,
            "show_task_counts": self._store.show_task_counts,
            "shop_exempt_categories": self._store.shop_exempt_categories,
            "tasks_left_bg": colors.get("tasks_left_bg", ""),
            "tasks_left_text": colors.get("tasks_left_text", ""),
            "overdue_count_bg": colors.get("overdue_count_bg", ""),
            "overdue_count_text": colors.get("overdue_count_text", ""),
            "shop_locked_bg": colors.get("shop_locked_bg", ""),
            "shop_locked_text": colors.get("shop_locked_text", ""),

            "enable_points": bool(getattr(self._store, "enable_points", True)),
            "confetti_enabled": bool(getattr(self._store, "confetti_enabled", True)),
            "notify_service": str(getattr(self._store, "notify_service", "") or ""),
            "notify_services": list(getattr(self._store, "notify_services", []) or []),
            "notify_service_settings": dict(getattr(self._store, "notify_service_settings", {}) or {}),
            "awaiting_approval_bg": colors.get("awaiting_approval_bg", ""),
            "awaiting_approval_text": colors.get("awaiting_approval_text", ""),
            "taken_bg": colors.get("taken_bg", ""),
            "taken_text": colors.get("taken_text", ""),
            "approved_bg": colors.get("approved_bg", ""),
            "approved_text": colors.get("approved_text", ""),
            "start_task_bg": colors.get("start_task_bg", ""),
            "complete_task_bg": colors.get("complete_task_bg", ""),
            "kid_points_bg": colors.get("kid_points_bg", ""),
            "start_task_text": colors.get("start_task_text", ""),
            "complete_task_text": colors.get("complete_task_text", ""),
            "kid_points_text": colors.get("kid_points_text", ""),
            "task_done_bg": colors.get("task_done_bg", ""),
            "task_done_text": colors.get("task_done_text", ""),
            "task_points_bg": colors.get("task_points_bg", ""),
            "task_points_text": colors.get("task_points_text", ""),
            "kid_task_title_size": colors.get("kid_task_title_size", ""),
            "kid_task_points_size": colors.get("kid_task_points_size", ""),
            "kid_task_button_size": colors.get("kid_task_button_size", ""),
        }


class Chores4KidsShopSensor(SensorEntity):
    _attr_has_entity_name = True
    _attr_name = "Chores4Kids Shop"
    _attr_unique_id = "chores4kids_shop"

    def __init__(self, store: KidsChoresStore):
        self._store = store
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "shop")},
            name="Chores4Kids – Shop",
            manufacturer="Chores4Kids",
            model="Point Shop",
        )

    @property
    def native_value(self):
        return len([i for i in self._store.items if i.active])

    @property
    def extra_state_attributes(self):
        # denormalize child name on purchases
        def child_name(cid: str | None):
            if not cid:
                return None
            for c in self._store.children:
                if c.id == cid:
                    return c.name
            return None
        items = [{
            "id": i.id,
            "title": i.title,
            "price": i.price,
            "icon": i.icon,
            "image": getattr(i, 'image', ''),
            "active": i.active,
            "child_ids": list(i.child_ids),
            "requires_delivery": i.requires_delivery,
            "actions": getattr(i, 'actions', []),
        } for i in self._store.items]
        purchases = [{
            "id": p.id,
            "child_id": p.child_id,
            "child_name": p.child_name or child_name(p.child_id),
            "item_id": p.item_id,
            "title": p.title,
            "price": p.price,
            "icon": p.icon,
            "image": getattr(p, 'image', ''),
            "ts": p.ts,
            "requires_delivery": p.requires_delivery,
            "delivered": bool(p.delivered_at),
            "delivered_at": p.delivered_at,
        } for p in self._store.purchases]
        return {"items": items, "purchases": purchases}
