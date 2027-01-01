# Tasks and schedules

## Assign a task

In the parent card, create a task with a title and point value. Give it a description if the child needs instructions. Choose a category and icon to help them find it. Assign the task to a child. Its reusable template stays in the parent list. Editing a repeating task after a child has finished today’s copy won’t assign it again or let them earn the same points twice.

The child selects **Start task** and then **Complete task**. The parent sees the completion time in **Awaiting approval**. Approving credits the child’s balance. Enable **One-tap completion** to combine the child’s two actions. Enable **Skip parent approval** to award points as soon as the child finishes. [Ask for confirmation](#confirm-before-finishing-a-chore) to prevent accidental taps.

[![Water the plants awaiting approval on Emma’s dashboard](../../images/awaiting-approval.png)](../../images/complete-a-task.gif)

[Play walkthrough](../../images/complete-a-task.gif) | [Full-size GIF](../../images/complete-a-task.gif)

## Confirm before finishing a chore

In the parent card, create or edit a chore, select **Ask the child to confirm when done**, and save. This setting is off by default. It also applies to the chore’s bonus task and new repeating assignments.

![The confirmation setting selected alongside one-tap completion and automatic approval](../../images/confirm-setting.png)

When Emma taps **Task done** for *Feed the dog*, the card asks whether she has finished. Starting a chore never opens this question.

- **Not yet** leaves the chore and points unchanged. Emma can also tap outside the question or press Escape.
- **Yes, it’s done** sends the chore for parent approval. With **Skip parent approval** enabled, Emma gets her five points immediately. A quick double tap on the original button cannot confirm the chore.

[![Emma can cancel or confirm Feed the dog](../../images/confirm-chore.png)](../../images/confirm-chore.gif)

[Watch Emma cancel, then confirm the chore](../../images/confirm-chore.gif) | [See the five points credited](../../images/confirm-result.png)

The question appears only in the dashboard card. Home Assistant automations and direct service calls continue to work without a prompt.

## Undo a finished chore

If a child finishes a chore by mistake and it has already been approved, select **Undo** beside it in the parent card. This also works for chores with **Skip parent approval**. After you confirm, the chore goes back on the child’s list. Every point it earned is taken back, including early, time and bonus-task points, and its entry leaves **Activity history**.

The child’s balance can go below zero if the points were already spent. Undo is available until the approved chore is cleared away after midnight.

## Set an optional due time

Leave **Due time (optional)** empty for a chore that can be done at any time. For a school-day chore such as *Pack football kit*, enter **07:30** and select the repeat days as usual. Each scheduled copy carries that time. Parents see it beside the task, and children see it on their own cards, even when points are switched off.

![Entering an optional due time on the parent card](../../images/optional-due-time.png)

Edit the task and clear the time field to remove it. Setting a due time by itself does not deduct points. If you separately enable a deduction, its time field can override the task’s due time.

[![The child's task with a 07:30 deadline](../../images/child-task-due-time.png)](../../images/set-task-due-time.gif)

[Play walkthrough](../../images/set-task-due-time.gif) | [Full-size GIF](../../images/set-task-due-time.gif)

## Deduct points for a missed deadline

On the parent card, create or edit a task and enable **Deduct points if late**. Choose a positive whole number to deduct. The normal reward can be zero. Leave the deduction time empty to use the task’s due time, or the end of the day if both fields are empty, in Home Assistant’s time zone. Without a due date, the deadline falls on the assignment day. New and existing tasks start with deductions turned off.

![The parent enables a two-point deduction on a zero-point task](../../images/deadline-deduction-setting.png)

For example, Emma starts with 12 points. Completing *Pack the school bag* by the deadline keeps her at 12, even if a parent approves it later. Missing the deadline takes her to 10. Each missed deadline appears once in **Activity history**, including after a restart. The full deduction applies even if it takes the balance below zero.

[![Activity history with the missed deadline and its deduction](../../images/deadline-deduction-history.png)](../../images/deadline-deduction.gif)

[Play walkthrough](../../images/deadline-deduction.gif) | [Full-size GIF](../../images/deadline-deduction.gif)

## Complete a chore several times a day

Turn on **Allow multiple completions per day** in the task form. For example, Emma can empty the dishwasher after breakfast and again after dinner. A fresh occurrence appears immediately after each completion. Each has its own ID and can be approved independently, even if the morning task is still waiting.

[![One dishwasher occurrence awaiting approval and another ready to start](../../images/repeatable-chore.png)](../../images/repeat-a-chore.gif)

[Play walkthrough](../../images/repeat-a-chore.gif) | [Full-size GIF](../../images/repeat-a-chore.gif)

## Change the order of a child's chores

Signed in as a parent, open the child's card and drag the handle on the left of a chore. You can also focus the handle and press the up or down arrow key. Children don't see the handles.

Chores move within their own category and their daily or weekly section. Finished chores still move to the bottom. The order is shared by every device, and repeating chores keep their place on later days.

[![Make the bed moved to the first position on Emma’s card](../../images/reorder-child-chores.png)](../../images/reorder-child-chores.gif)

[Play walkthrough](../../images/reorder-child-chores.gif) | [Full-size GIF](../../images/reorder-child-chores.gif)

## Repeat on a schedule

Use **Repeat task** to choose weekdays and select children for automatic assignment. Use a weekly or monthly task for a longer schedule. The schedule determines the deadline when enabled. With auto-assignment active, the parent card can disable manual assignment for that template.

Home Assistant checks the schedule at startup and at local midnight. Awaiting approvals survive the daily cleanup. Use **Carry unfinished task to next day** and **Mark unfinished task as overdue** to control how unfinished work appears.

### Choose a day of the week

In **Create task**, enable **Weekly task** and choose **Day of the week**. Under **Auto-assign (repeat)**, select Emma and save with **Create task**. To change the weekday later, edit the template and select **Update task**.

For example, choose **Fri** for *Water the plants*. If you save it on Wednesday, Emma will see it on Friday. Choose today to assign it immediately. Weekly tasks default to Monday, so existing schedules keep their usual day.

**Due time (optional)** sets the deadline. The task can appear before that time. For several days each week, use **Repeat task** instead.

[![Weekly task set to Friday with Emma selected for automatic assignment](../../images/choose-weekly-day.png)](../../images/choose-weekly-day.gif)

[Play walkthrough](../../images/choose-weekly-day.gif) | [Full-size GIF](../../images/choose-weekly-day.gif)

### Choose a day of the month

In **Create task**, enable **Monthly task** and choose **Day of the month**. Under **Auto-assign (repeat)**, select the children and save the task. To change the day later, edit the task template and select **Update task**.

The default is the 1st, including for existing monthly tasks. Choose the 31st for a month-end chore. It falls on April 30 and on February 28 (February 29 in a leap year), then returns to the 31st in longer months.

[![Monthly task set to the 31st with Emma selected for automatic assignment](../../images/choose-monthly-day.png)](../../images/choose-monthly-day.gif)

[Play walkthrough](../../images/choose-monthly-day.gif) | [Full-size GIF](../../images/choose-monthly-day.gif)

## Bonuses and shared tasks

- Add a bonus task with its own title and points. Complete the main task first, then the bonus. Parents can review the bonus along with the main completion.
- Set an early completion bonus against a deadline, or choose a time-of-day bonus such as finishing before breakfast.
- Use **Fastest wins** when several children can claim the same task. Once one child claims it, the others can see who took it. If a parent sends that chore back, undoes it, or deletes it before approval, everyone can claim it again.
- Create categories in the parent card and use the sorting controls to change their display order.
