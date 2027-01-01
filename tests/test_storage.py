"""Service/store regressions with HA boundary objects stubbed (no HA server needed)."""
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import AsyncMock
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[1] / "custom_components" / "chores4kids"
for name in ("homeassistant", "homeassistant.core", "homeassistant.helpers",
             "homeassistant.helpers.storage", "homeassistant.util", "homeassistant.util.dt",
             "homeassistant.helpers.event", "chores_test"):
    sys.modules.setdefault(name, types.ModuleType(name))
sys.modules["homeassistant.core"].HomeAssistant = object
sys.modules["homeassistant.helpers.storage"].Store = object
sys.modules["homeassistant.helpers.event"].async_call_later = lambda *args: None
dt = sys.modules["homeassistant.util.dt"]
dt.now = dt.utcnow = lambda: datetime.now(timezone.utc)
dt.as_local = lambda value: value

def load(name):
    spec = importlib.util.spec_from_file_location(f"chores_test.{name}", ROOT / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module

load("const")
storage = load("storage")
frontend = load("frontend")

class ResourceTests(unittest.IsolatedAsyncioTestCase):
    async def test_yaml_resources_do_not_schedule_retries(self):
        from unittest.mock import patch
        hass = SimpleNamespace(data={"lovelace": SimpleNamespace(resource_mode="yaml")})
        with patch.object(frontend, "async_call_later") as timer:
            await frontend._ensure_lovelace_resource_retry(hass, 6)
            timer.assert_not_called()

    async def test_delayed_lovelace_registration_runs_on_event_loop(self):
        from inspect import iscoroutinefunction
        from unittest.mock import patch
        hass = SimpleNamespace(data={})
        with patch.object(frontend, "async_call_later") as timer, patch.object(
            frontend, "_ensure_lovelace_resource"
        ) as register:
            await frontend._ensure_lovelace_resource_retry(hass, 2)
            retry = timer.call_args.args[2]
            self.assertTrue(iscoroutinefunction(retry))
            hass.data["lovelace"] = SimpleNamespace(resources=AsyncMock())
            await retry(None)
            register.assert_awaited_once_with(hass)
            timer.assert_called_once()

    async def test_old_hacs_and_local_resource_become_one_current_resource(self):
        entries = [
            {"id": "hacs", "url": "/hacsfiles/lovelace-chores4kids-card/chores4kids-card.js?hacstag=old", "type": "module"},
            {"id": "local", "url": "/local/chores4kids-card.js?v=old", "type": "module"},
            {"id": "other", "url": "/local/other-card.js", "type": "module"},
        ]
        resources = SimpleNamespace(store=object(), loaded=True, async_items=lambda: entries,
            async_create_item=AsyncMock(), async_update_item=AsyncMock(), async_delete_item=AsyncMock())
        async def executor(fn, *args):
            return fn(*args)
        hass = SimpleNamespace(data={"lovelace": {"resources": resources}},
            config=SimpleNamespace(path=lambda *args: str(ROOT / "missing.js")), async_add_executor_job=executor)
        await frontend._ensure_lovelace_resource(hass)
        resources.async_update_item.assert_awaited_once_with("hacs", {"type": "module", "url": "/local/chores4kids-card.js?v=0"})
        resources.async_delete_item.assert_awaited_once_with("local")
        resources.async_create_item.assert_not_awaited()

class AutomationTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.store = storage.KidsChoresStore.__new__(storage.KidsChoresStore)
        self.child = storage.Child("child", "Child")
        self.store.children = [self.child, storage.Child("other", "Other")]
        self.template = storage.Task("template", "Tidy", 5)
        self.instance = storage.Task("instance", "Tidy", 5, assigned_to="child", repeat_template_id="template")
        self.store.tasks = [self.template, self.instance]
        self.store.shop_lock_enabled = False
        self.store.shop_require_approval = False
        self.store.shop_exempt_categories = []
        self.store.activity_history = []
        self.store.task_order = {}
        self.store.async_save = AsyncMock()

    def _titles(self, child="child"):
        return [t.title for t in self.store.get_child_tasks(child)]

    async def test_child_task_order_survives_rollover_and_reload(self):
        self.store.categories = []
        days = list(range(7))
        self.store.tasks = [
            storage.Task(t.lower(), t, 1, repeat_days=days, repeat_child_ids=["child", "other"])
            for t in "ABC"]
        await self.store.daily_rollover()
        first = self.store.get_child_tasks("child")
        await self.store.reorder_child_tasks("child", [first[2].id, first[0].id, first[1].id])
        self.assertEqual(self._titles(), ["C", "A", "B"])
        self.assertEqual(self._titles("other"), ["A", "B", "C"])

        # The next day replaces every assigned copy with a new id.
        for task in self.store.tasks:
            if task.assigned_to:
                task.created = "2020-01-01T00:00:00+00:00"
        dt.parse_datetime = lambda value: datetime.fromisoformat(value)
        await self.store.daily_rollover()
        self.assertTrue({t.id for t in first}.isdisjoint(t.id for t in self.store.tasks))
        self.assertEqual(self._titles(), ["C", "A", "B"])

        saved = {}
        async def save(data): saved.update(data)
        async def load_saved(): return saved
        store = storage.KidsChoresStore.__new__(storage.KidsChoresStore)
        original = storage.Store
        storage.Store = lambda *args: SimpleNamespace(async_save=save, async_load=load_saved)
        try:
            storage.KidsChoresStore.__init__(store, None)
            store.children, store.tasks, store.task_order = self.store.children, self.store.tasks, self.store.task_order
            store._earned_backfill_done = True
            await store.async_save()
            # Older versions build these with Child(**c) and Task(**t).
            self.assertFalse(any("order" in key for row in saved["children"] + saved["tasks"] for key in row))
            restored = storage.KidsChoresStore(None)
            await restored.async_load()
        finally:
            storage.Store = original
        self.assertEqual([t.title for t in restored.get_child_tasks("child")], ["C", "A", "B"])

    async def test_confirmation_storage_is_compatible_with_older_tasks(self):
        from unittest.mock import patch
        backend = AsyncMock()
        with patch.object(storage, "Store", return_value=backend):
            store = storage.KidsChoresStore(None)
        store.tasks = [self.template, self.instance]
        self.template.confirm_done = True
        store._earned_backfill_done = True
        await store.async_save()
        saved = backend.async_save.call_args.args[0]
        self.assertTrue(all("confirm_done" not in t for t in saved["tasks"]))
        backend.async_load.return_value = saved
        await store.async_load()
        self.assertEqual([t.confirm_done for t in store.tasks], [True, False])
        del saved["confirm_done_task_ids"]
        await store.async_load()
        self.assertFalse(any(t.confirm_done for t in store.tasks))

    async def test_uploaded_icons_can_be_renamed_and_deleted(self):
        icon = "/local/chores4kids/icons/a.png"
        self.store.task_icons = {icon: "Scan 001"}
        await self.store.rename_task_icon(icon, "  Chicken scraps ")
        self.assertEqual(self.store.task_icons, {icon: "Chicken scraps"})
        with self.assertRaisesRegex(ValueError, "missing_icon_label"):
            await self.store.rename_task_icon(icon, " ")
        self.instance.icon = icon
        await self.store.delete_task_icon(icon)
        self.assertEqual(self.store.task_icons, {})
        self.assertEqual(self.instance.icon, icon)
        for change in (self.store.delete_task_icon(icon), self.store.rename_task_icon(icon, "x")):
            with self.assertRaisesRegex(ValueError, "icon_not_found"):
                await change

    async def test_fastest_wins_claim_is_released_when_withdrawn(self):
        dt.parse_datetime = lambda value: datetime.fromisoformat(value)
        self.store.categories = []

        async def race(**options):
            self.store.tasks = []
            await self.store.add_task("Dishes", 1, fastest_wins=True, **options)
            for child in ("child", "other"):
                await self.store.assign_task(self.store.tasks[0].id, child)
            first, second = self.store.tasks[1:]
            await self.store.set_task_status(first.id, "awaiting_approval")
            self.assertEqual(second.fastest_wins_claimed_by_child_id, "child")
            with self.assertRaisesRegex(ValueError, "task_already_claimed"):
                await self.store.set_task_status(second.id, "awaiting_approval")
            return first, second

        def claims():
            return {t.fastest_wins_claimed_by_child_id for t in self.store.tasks if t.assigned_to}

        # Sent back by a parent: either child can now claim it.
        first, second = await race()
        await self.store.set_task_status(first.id, "assigned")
        self.assertEqual(claims(), {None})
        self.assertIsNone(second.fastest_wins_claimed_ts)
        await self.store.set_task_status(second.id, "awaiting_approval")
        self.assertEqual(claims(), {"other"})
        with self.assertRaisesRegex(ValueError, "task_already_claimed"):
            await self.store.set_task_status(first.id, "awaiting_approval")
        # Resetting the copy of the child who lost leaves the winner's claim alone.
        await self.store.set_task_status(first.id, "assigned")
        self.assertEqual(claims(), {"other"})

        # Deleted, or moved to another child, before it was approved.
        first, second = await race()
        await self.store.delete_task(first.id)
        self.assertEqual(claims(), {None})
        first, second = await race()
        await self.store.assign_task(first.id, "other")
        self.assertEqual(claims(), {None})

        # A finished chore stays claimed when its copy is cleared away.
        first, second = await race(skip_approval=True)
        self.assertEqual(first.status, "approved")
        await self.store.delete_task(first.id)
        self.assertEqual(claims(), {"child"})

        # Other chores and children are not affected.
        first, second = await race()
        unrelated = storage.replace(second, id="unrelated", fastest_wins_template_id="different")
        self.store.tasks.append(unrelated)
        await self.store.set_task_status(first.id, "assigned")
        self.assertEqual(unrelated.fastest_wins_claimed_by_child_id, "child")

    async def test_undo_takes_back_everything_an_approval_did(self):
        dt.parse_datetime = lambda value: datetime.fromisoformat(value)
        child, task = self.child, self.instance
        with self.assertRaisesRegex(ValueError, "task_not_approved"):
            await self.store.undo_approval(task.id)
        await self.store.set_task_status("instance", "awaiting_approval")
        with self.assertRaisesRegex(ValueError, "task_not_approved"):
            await self.store.undo_approval(task.id)
        await self.store.set_task_status("instance", "assigned")

        # Main chore, its time bonus and its bonus task, without parent approval.
        child.points = 3
        task.skip_approval = True
        task.time_bonus_enabled, task.time_bonus_before, task.time_bonus_points = True, "23:59", 2
        task.bonus_enabled, task.bonus_title, task.bonus_points = True, "Extra", 4
        task.penalty_points, task.penalty_deadline = 1, int((dt.now().timestamp() + 3600) * 1000)
        self.store.activity_history = [{"task_id": "another", "status": "approved", "points": 7}]
        await self.store.set_task_status(task.id, "awaiting_approval")
        await self.store.set_task_bonus_completed(task.id)
        earned = child.points - 3
        self.assertGreaterEqual(earned, 9)
        self.assertEqual(len(self.store.activity_history), 3)
        task.points = 50  # A later edit must not change what is taken back.
        await self.store.undo_approval(task.id)
        self.assertEqual((child.points, child.lifetime_earned, child.monthly_earned, child.weekly_earned), (3, 0, 0, 0))
        self.assertEqual([r["task_id"] for r in self.store.activity_history], ["another"])
        self.assertEqual((task.status, task.approved_at, task.completed_ts, task.bonus_completed_ts,
                          task.bonus_approved, task.time_bonus_awarded, task.penalty_settled),
                         ("assigned", None, None, None, False, 0, False))
        with self.assertRaisesRegex(ValueError, "task_not_approved"):
            await self.store.undo_approval(task.id)
        self.assertEqual(child.points, 3)

        # Totals of a newer week and month are left alone.
        await self.store.set_task_status(task.id, "awaiting_approval")
        child.last_earned_month = child.last_earned_week = "later"
        child.monthly_earned = child.weekly_earned = 6
        await self.store.undo_approval(task.id)
        self.assertEqual((child.points, child.monthly_earned, child.weekly_earned), (3, 6, 6))

    async def test_undo_reopens_a_fastest_wins_chore_without_approval(self):
        dt.parse_datetime = lambda value: datetime.fromisoformat(value)
        self.store.categories, self.store.tasks = [], []
        await self.store.add_task("Scraps", 2, fastest_wins=True, skip_approval=True)
        for child in ("child", "other"):
            await self.store.assign_task(self.store.tasks[0].id, child)
        first, second = self.store.tasks[1:]
        await self.store.set_task_status(first.id, "awaiting_approval")
        self.assertEqual(self.child.points, 2)
        await self.store.undo_approval(first.id)
        self.assertEqual(self.child.points, 0)
        await self.store.set_task_status(second.id, "awaiting_approval")
        self.assertEqual(second.status, "approved")
        self.assertEqual(first.fastest_wins_claimed_by_child_id, "other")

    async def test_undo_preserves_later_occurrences(self):
        self.instance.multiple_per_day = self.instance.skip_approval = True
        await self.store.set_task_status("instance", "awaiting_approval")
        second = self.store.tasks[-1]
        await self.store.set_task_status(second.id, "awaiting_approval")
        third = self.store.tasks[-1]
        await self.store.undo_approval("instance")
        self.assertIn(third, self.store.tasks)
        await self.store.undo_approval(second.id)
        self.assertNotIn(third, self.store.tasks)

    async def test_undo_removes_the_copy_that_finishing_created(self):
        dt.parse_datetime = lambda value: datetime.fromisoformat(value)
        # Several times a day: one copy stays open, not two.
        self.instance.multiple_per_day = self.instance.skip_approval = True
        for _ in range(2):
            await self.store.set_task_status("instance", "awaiting_approval")
            self.assertEqual(len(self.store.tasks), 3)
            await self.store.undo_approval("instance")
            self.assertEqual(self.store.tasks, [self.template, self.instance])
        # A next copy that was already started is kept, and no further one appears.
        await self.store.set_task_status("instance", "awaiting_approval")
        await self.store.set_task_status(self.store.tasks[-1].id, "in_progress")
        await self.store.undo_approval("instance")
        await self.store.set_task_status("instance", "awaiting_approval")
        self.assertEqual(len(self.store.tasks), 3)

        # Early bonus: the next scheduled copy is created on approval.
        today = dt.now().date()
        for t in (self.template, self.instance):
            t.multiple_per_day = t.occurrence_renewed = False
            t.early_bonus_enabled, t.early_bonus_days, t.early_bonus_points = True, 1, 1
        self.template.repeat_days = list(range(7))
        self.instance.status, self.instance.approved_at, self.instance.due = "assigned", None, today.isoformat()
        self.store.tasks = [self.template, self.instance]
        await self.store.set_task_status("instance", "awaiting_approval")
        self.assertEqual(len(self.store.tasks), 3)
        await self.store.undo_approval("instance")
        self.assertEqual(self.store.tasks, [self.template, self.instance])

    async def test_confirm_done_reaches_assigned_copies(self):
        self.store.categories = []
        self.store.tasks = []
        await self.store.add_task("Daily", 1, repeat_days=list(range(7)), repeat_child_ids=["child"], confirm_done=True)
        await self.store.add_task("Once", 1, confirm_done=True)
        await self.store.add_task("Plain", 1)
        await self.store.daily_rollover()
        for template in [t for t in self.store.tasks if t.title in ("Once", "Plain")]:
            await self.store.assign_task(template.id, "child")
        copies = {t.title: t for t in self.store.get_child_tasks("child")}
        self.assertEqual({title: t.confirm_done for title, t in copies.items()},
                         {"Daily": True, "Once": True, "Plain": False})
        await self.store.update_task(copies["Daily"].repeat_template_id, confirm_done=False)
        self.assertFalse(copies["Daily"].confirm_done)

    async def test_partial_reorder_keeps_hidden_chores_in_place(self):
        def copy(key):
            return storage.Task(f"{key}1", key, 1, assigned_to="child", repeat_template_id=key)
        templates = [storage.Task(key, key, 1) for key in "ABCD"]
        self.store.tasks = templates + [copy(key) for key in "ACD"]  # B isn't scheduled today
        self.store.task_order = {"child": ["A", "B", "C", "D"]}
        await self.store.reorder_child_tasks("child", ["D1", "A1", "missing", "D1"])
        self.assertEqual(self.store.task_order["child"], ["D", "B", "C", "A"])
        self.store.tasks += [storage.Task("E", "E", 1), copy("E")]
        self.assertEqual(self._titles(), ["D", "C", "A", "E"])
        with self.assertRaisesRegex(ValueError, "child_not_found"):
            await self.store.reorder_child_tasks("nobody", [])

    async def test_order_is_cleaned_up_with_its_chores_and_child(self):
        self.store.task_order = {"child": ["template", "gone"], "other": ["template"]}
        await self.store.delete_task("instance")
        self.assertEqual(self.store.task_order["child"], ["template"])
        await self.store.remove_child("child")
        self.assertEqual(self.store.task_order, {"other": ["template"]})

    async def test_shop_lock_uses_child_status_and_protects_checkout(self):
        self.store.items = [storage.ShopItem("movie", "Movie", 2)]
        self.store.purchases = []
        self.child.points = 10
        self.instance.multiple_per_day = True
        self.instance.bonus_enabled = True
        self.instance.carried_over = True
        self.store.shop_lock_enabled = True
        self.store.shop_exempt_categories = ["optional"]
        self.store.tasks.extend([
            storage.Task("extra", "Drawing", 1, assigned_to="child", categories=["optional"]),
            storage.Task("taken", "Table", 1, assigned_to="child", fastest_wins_claimed_by_child_id="other"),
            storage.Task("sibling", "Bed", 1, assigned_to="other"),
        ])
        def progress():
            return self.store.child_shop_progress("child", self.store.tasks)
        self.assertEqual(progress()["tasks_left"], 2)
        self.assertEqual(progress()["overdue_count"], 1)
        self.assertEqual(progress()["required_left"], 1)
        with self.assertRaisesRegex(ValueError, "shop_locked"):
            await self.store.buy_shop_item("child", "movie")
        self.assertEqual(self.child.points, 10)
        self.assertFalse(self.store.purchases)
        await self.store.set_task_status("instance", "awaiting_approval")
        self.assertFalse(progress()["locked"])
        self.assertEqual(progress()["tasks_left"], 1)
        self.store.shop_require_approval = True
        self.assertTrue(progress()["locked"])
        self.assertEqual(progress()["required_approvals"], 1)
        await self.store.approve_task("instance")
        self.assertFalse(progress()["locked"])
        await self.store.buy_shop_item("child", "movie")
        self.assertEqual(len(self.store.purchases), 1)

    async def test_weekly_day_create_edit_and_rollover(self):
        from unittest.mock import patch
        self.store.tasks = []
        task = await self.store.add_task("Recycling", 2, schedule_mode="weekly")
        self.assertEqual(task.repeat_days, [0])
        await self.store.set_task_repeat(task.id, repeat_days=["sun"], repeat_child_ids=["child"])
        await self.store.set_task_repeat(task.id, repeat_child_ids=["child"])
        self.assertEqual(task.repeat_days, [6])
        for day, expected in [(22, 0), (27, 0), (28, 1), (28, 1)]:
            with patch.object(dt, "now", return_value=datetime(2027, 2, day, tzinfo=timezone.utc)):
                await self.store.daily_rollover()
            self.assertEqual(sum(t.assigned_to == "child" for t in self.store.tasks), expected)
        for day in range(7):
            task = await self.store.add_task("Weekly chore", 2, schedule_mode="weekly", repeat_days=[day])
            self.assertEqual(task.repeat_days, [day])

    async def test_monthly_calendar(self):
        from datetime import date
        due = self.store._next_monthly_due_iso
        self.assertEqual(due(date(2026, 12, 31)), "2027-01-01")
        self.assertEqual(due(date(2028, 2, 1), monthly_day=31), "2028-02-29")
        self.assertEqual(due(date(2027, 2, 28), monthly_day=31), "2027-02-28")
        self.assertEqual(due(date(2027, 2, 28), False, 31), "2027-03-31")

    async def test_monthly_edit_and_assignment(self):
        from unittest.mock import patch
        self.store.tasks = []
        task = await self.store.add_task("Check supplies", 2, schedule_mode="monthly")
        self.assertEqual(task.monthly_day, 1)
        await self.store.set_task_repeat(task.id, repeat_child_ids=["child"], monthly_day=31)
        with self.assertRaises(ValueError):
            await self.store.set_task_repeat(task.id, monthly_day=32)
        for day, expected in [(27, 0), (28, 1), (28, 1)]:
            with patch.object(dt, "now", return_value=datetime(2027, 2, day, tzinfo=timezone.utc)):
                await self.store.daily_rollover()
            self.assertEqual(sum(t.assigned_to == "child" for t in self.store.tasks), expected)

    async def test_optional_due_time_propagates_to_recurring_tasks(self):
        self.store.tasks = []
        template = await self.store.add_task("Pack kit", 0, schedule_mode="repeat",
                                             repeat_days=[dt.now().weekday()], repeat_child_ids=["child"])
        self.assertEqual(template.due_time, "")
        await self.store.update_task(template.id, due_time="07:30")
        await self.store.daily_rollover()
        occurrence = next(t for t in self.store.tasks if t.assigned_to == "child")
        self.assertEqual(occurrence.due_time, "07:30")
        self.assertFalse(occurrence.penalty_points)
        await self.store.update_task(template.id, title="Sports kit")
        self.assertEqual(occurrence.due_time, "07:30")
        with self.assertRaises(ValueError):
            await self.store.update_task(template.id, due_time="24:05")
        await self.store.update_task(template.id, due_time="")
        self.assertEqual(occurrence.due_time, "")

    async def test_deadline_opt_in_and_restart(self):
        self.store.enable_points = True
        self.store.categories = []
        today = dt.now().date()
        future = (today + storage.timedelta(days=2)).isoformat()
        template = await self.store.add_task("Pack bag", 0, due=future)
        await self.store.assign_task(template.id, self.child.id)
        task = self.store.tasks[-1]
        self.assertEqual(task.penalty_deadline, 0)
        await self.store.update_task(template.id, penalty_time="20:00", penalty_points=2)
        deadline = datetime.fromisoformat(future + "T20:00:00+00:00")
        self.assertEqual(task.penalty_deadline, int(deadline.timestamp() * 1000))
        late = deadline + storage.timedelta(minutes=1)
        self.assertFalse(self.store.settle_due_penalties(deadline))
        self.assertTrue(self.store.settle_due_penalties(late))
        self.store.tasks = [storage.Task(**storage.asdict(task))]
        self.assertFalse(self.store.settle_due_penalties(late))
        self.assertEqual(self.child.points, -2)
        self.assertEqual(self.store.get_activity_history(future, future)["entries"][0]["status"], "deadline_missed")

    async def test_deadline_uses_submission_and_excludes_claimed_copies(self):
        self.store.enable_points = True
        now = dt.now()
        deadline = int(now.timestamp()*1000) - 1000
        self.instance.penalty_deadline = deadline
        self.instance.penalty_points = 2
        await self.store.set_task_status(self.instance.id, "awaiting_approval", deadline)
        await self.store.approve_task(self.instance.id)
        self.assertEqual(self.child.points, 5)
        late = storage.replace(self.instance, id="late", completed_ts=deadline+1, penalty_settled=False)
        taken = storage.replace(late, id="taken", fastest_wins_claimed_by_child_id="other")
        self.store.tasks.extend([late, taken])
        self.store.settle_due_penalties(now)
        self.assertEqual(self.child.points, 3)
        self.assertEqual([r["task_id"] for r in self.store.activity_history if r["points"] < 0], ["late"])

    async def test_shop_audience_is_enforced_before_payment(self):
        self.store.items = []
        self.store.purchases = []
        self.child.points = 12
        item = await self.store.add_shop_item("Movie", 3, child_ids=["other"])
        with self.assertRaisesRegex(ValueError, "unavailable"):
            await self.store.buy_shop_item(self.child.id, item.id)
        self.assertEqual(self.child.points, 12)
        self.assertEqual(self.store.purchases, [])
        await self.store.update_shop_item(item.id, title="Choose movie")
        self.assertEqual(item.child_ids, ["other"])
        await self.store.update_shop_item(item.id, child_ids=["other", self.child.id])
        await self.store.buy_shop_item(self.child.id, item.id)
        self.assertEqual(self.child.points, 9)
        await self.store.update_shop_item(item.id, child_ids=[])
        self.assertEqual(item.child_ids, [])
        self.assertEqual(storage.ShopItem(id="old", title="Game", price=1).child_ids, [])

    async def test_reward_delivery_is_snapshotted_and_idempotent(self):
        self.store.items = []
        self.store.purchases = []
        self.child.points = 12
        item = await self.store.add_shop_item("Board game", 3)
        instant = await self.store.buy_shop_item(self.child.id, item.id)
        await self.store.update_shop_item(item.id, requires_delivery=True)
        first = await self.store.buy_shop_item(self.child.id, item.id)
        second = await self.store.buy_shop_item(self.child.id, item.id)
        await self.store.update_shop_item(item.id, requires_delivery=False)
        with self.assertRaises(ValueError):
            await self.store.mark_purchase_delivered(instant.id)
        await self.store.mark_purchase_delivered(first.id)
        timestamp = first.delivered_at
        self.assertIsNotNone(timestamp)
        await self.store.mark_purchase_delivered(first.id)
        self.assertEqual(first.delivered_at, timestamp)
        self.assertIsNone(second.delivered_at)
        self.assertEqual(self.child.points, 3)
        await self.store.clear_shop_history()
        self.assertEqual(self.store.purchases, [second])

    async def test_multiple_completions_are_independent_and_rewarded_once(self):
        self.instance.multiple_per_day = True
        for occurrence, timestamp in [(0, 1000), (1, 2000)]:
            task = self.store.tasks[occurrence + 1]
            await self.store.set_task_status(task.id, "awaiting_approval", timestamp)
            await self.store.set_task_status(task.id, "awaiting_approval", timestamp + 1)
            self.assertEqual(task.completed_ts, timestamp)
        self.assertEqual([t.status for t in self.store.tasks[1:]],
                         ["awaiting_approval", "awaiting_approval", "assigned"])
        self.assertEqual(self.child.points, 0)
        for task in self.store.tasks[1:3]:
            await self.store.approve_task(task.id)
            await self.store.approve_task(task.id)
        self.assertEqual(self.child.points, 10)
        self.assertEqual(len(self.store.tasks), 4)

    async def test_unscheduled_multi_use_task_is_still_available_tomorrow(self):
        self.instance.multiple_per_day = True
        await self.store.set_task_status("instance", "awaiting_approval", 1000)
        successor = self.store.tasks[-1]
        successor.created = "2020-01-01T08:00:00+00:00"
        await self.store.daily_rollover()
        self.assertIn(successor, self.store.tasks)
        self.assertIn(self.instance, self.store.tasks)
        self.assertEqual(successor.status, "assigned")

    async def test_multiple_completions_with_automatic_approval(self):
        self.instance.multiple_per_day = self.instance.skip_approval = True
        await self.store.set_task_status("instance", "awaiting_approval", 1000)
        await self.store.set_task_status("instance", "awaiting_approval", 1001)
        self.assertEqual(self.child.points, 5)
        self.assertEqual(len(self.store.tasks), 3)
        successor = self.store.tasks[-1]
        self.assertEqual(successor.assigned_to, self.instance.assigned_to)
        self.assertIsNone(successor.completed_ts)
        await self.store.set_task_status(successor.id, "awaiting_approval", 2000)
        self.assertEqual(self.child.points, 10)

    async def test_history_tracks_occurrences_bonus_and_actual_awards_across_rollover(self):
        self.instance.multiple_per_day = self.instance.bonus_enabled = True
        self.instance.bonus_points, self.instance.bonus_title = 3, "Sort recycling"
        ts = int(datetime(2025, 2, 8, 12, tzinfo=timezone.utc).timestamp() * 1000)
        self.instance.created = "2025-02-08T08:00:00+00:00"
        await self.store.set_task_status("instance", "awaiting_approval", ts)
        await self.store.set_task_bonus_completed("instance", ts + 60_000)
        second = self.store.tasks[-1]
        await self.store.set_task_status(second.id, "awaiting_approval", ts + 120_000)
        week = lambda: self.store.get_activity_history("2025-02-08", "2025-02-14")["entries"]
        self.assertEqual([r["points"] for r in week()], [0, 0, 0])
        await self.store.approve_bonus_task("instance")
        await self.store.approve_task("instance")
        await self.store.approve_task("instance")
        self.child.name = "New name"
        await self.store.daily_rollover()
        self.assertNotIn(self.instance, self.store.tasks)
        rows = week()
        self.assertEqual([r["points"] for r in rows], [0, 3, 5])
        self.assertEqual(rows[1]["bonus_title"], "Sort recycling")
        self.assertEqual(rows[2]["child_name"], "Child")
        self.assertEqual(self.store.get_activity_history("2025-02-09", "2025-02-14")["entries"], [])
        with self.assertRaises(ValueError):
            self.store.get_activity_history("2025-02-10", "2025-02-08")

    async def test_template_and_child_approves_assigned_copy(self):
        await self.store.approve_task("template", child_id="child")
        self.assertEqual(self.instance.status, "approved")
        self.assertEqual(self.template.status, "assigned")
        self.assertEqual(self.child.points, 5)

    async def test_status_approved_awards_points_once(self):
        await self.store.set_task_status("template", "approved", child_id="child")
        await self.store.set_task_status("instance", "approved", child_id="child")
        self.assertEqual(self.child.points, 5)

    async def test_never_approves_another_childs_copy(self):
        with self.assertRaisesRegex(ValueError, "different_child"):
            await self.store.approve_task("instance", child_id="other")
        self.assertEqual(self.child.points, 0)

    async def test_ambiguous_copies_require_instance_id(self):
        self.store.tasks.append(storage.Task("second", "Tidy", 5, assigned_to="child", repeat_template_id="template"))
        with self.assertRaisesRegex(ValueError, "ambiguous_task"):
            await self.store.approve_task("template", child_id="child")

    async def test_unassigned_template_does_not_award_points(self):
        with self.assertRaisesRegex(ValueError, "task_not_assigned"):
            await self.store.approve_task("template")


class FrontendSetupTests(unittest.IsolatedAsyncioTestCase):
    async def test_copy_and_resource_hash_do_not_read_files_on_event_loop(self):
        import asyncio
        import hashlib
        import tempfile
        import threading
        from unittest.mock import Mock, patch

        frontend = load("frontend")
        loop_thread = threading.get_ident()
        resources = SimpleNamespace(store=object(), loaded=True, async_items=lambda: [],
                                    async_create_item=AsyncMock(), async_update_item=AsyncMock())
        with tempfile.TemporaryDirectory() as work:
            root = Path(work)
            src = root / "package/www" / frontend.JS_FILENAME
            src.parent.mkdir(parents=True)
            src.write_bytes(b"bundled card")
            hass = SimpleNamespace(config=SimpleNamespace(path=lambda *p: str(root.joinpath(*p))),
                                   async_add_executor_job=asyncio.to_thread,
                                   data={"lovelace": {"resources": resources}})
            deployed = root / "www" / frontend.JS_FILENAME
            original_open = Path.open
            def guarded_open(path, *args, **kwargs):
                self.assertNotEqual(threading.get_ident(), loop_thread)
                return original_open(path, *args, **kwargs)
            with patch.object(frontend, "__file__", str(root / "package/frontend.py")), patch.object(Path, "open", guarded_open):
                await frontend._ensure_js_in_www(hass)
                await frontend._ensure_js_in_www(hass)
                await frontend._ensure_lovelace_resource(hass)
                legacy = Mock(async_load=AsyncMock(return_value=[]), async_save=AsyncMock())
                with patch.object(frontend, "Store", return_value=legacy):
                    hass.data = {}
                    await frontend._ensure_lovelace_resource(hass)
            token = frontend._token_from_hash(hashlib.sha256(src.read_bytes()).hexdigest())
            self.assertEqual(deployed.read_bytes(), src.read_bytes())
            expected = frontend.RESOURCE_URL + "?v=" + token
            self.assertEqual(resources.async_create_item.await_args.args[0]["url"], expected)
            self.assertEqual(legacy.async_save.await_args.args[0][0]["url"], expected)

if __name__ == "__main__":
    unittest.main()
