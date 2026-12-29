# Task icons and appearance

## Set a family reward name and task layout

Edit the **parent card**. In **Reward unit name**, enter the name your family uses, such as *Satoshi* or *Stars*, and leave the field to save it. Home Assistant shares it with the parent, child and overview cards, including dashboards already open on other devices. Look for the new name on Emma’s balance, task rewards, bonuses, shop prices and the parent’s points controls. Clear the field to restore each card’s translated default.

Under **Task columns**, select **Auto**, **1**, **2** or **3**. One choice covers the family. Each card measures its own available width. Auto allows up to three columns, and a number sets the maximum. A narrow card shows one column even on a wide dashboard. Categories remain full-width headings, and a bonus stays with its main task.

[![Emma’s dashboard with rewards in Satoshi and tasks in two columns](../../images/family-task-layout.png)](../../images/family-task-settings.gif)

[Play walkthrough](../../images/family-task-settings.gif) | [Full-size GIF](../../images/family-task-settings.gif)

![The parent’s assigned tasks use the same two-column setting and Satoshi label](../../images/family-parent-layout.png)

## Upload your own artwork

1. Edit the **parent dashboard card** and open **Task icons → Upload image**. Select an SVG, PNG, JPEG or WebP. The filename becomes its label.
2. In the parent card's task form, open **Choose icon**. Look under **Task icons**, or search for the filename.
3. Select the image, then create or update the task. Open the child card to see it beside the task title.

The integration saves a 128 × 128 PNG in Home Assistant and shares the library across dashboards. Transparent areas are preserved.

[![An uploaded football is available in the parent task picker](../../images/icon-picker.png)](../../images/upload-an-icon.gif)

[Play walkthrough](../../images/upload-an-icon.gif) | [Full-size GIF](../../images/upload-an-icon.gif)

![Uploaded icons listed in the parent editor](../../images/uploaded-icon.png)

## Add and edit custom icons from the task form

Open **Choose icon → Custom** in the parent card while creating or editing a task.

1. Search for a built-in icon using an English name such as *dog*, or select **Upload image** to add an SVG, PNG, JPEG or WebP to the shared library.
2. Select the picture and give it a name your family will recognize, such as *Feed the dog*. **Save** selects the icon in the task form.
3. Save the task to show the icon on the child’s dashboard.

![Naming a dog icon in the task form](../../images/custom-icon-name.png)

To change a saved icon, select the pencil beside its name. For a built-in icon you can also choose another picture. If the picture is already saved under another name, both entries stay unchanged. Choose a different picture or edit the existing entry.

[![Changing Feed the dog to Walk the dog with a new picture](../../images/custom-icon-edit.png)](../../images/custom-icon-edit.gif)

[Watch the walkthrough](../../images/custom-icon-edit.gif) | [See the saved icon list](../../images/custom-icon-saved.png)

**Delete** removes the saved entry. Uploaded images disappear from the picker and recent icons, but Home Assistant keeps the file so existing tasks can still display it. Built-in pictures remain available in the full icon catalog.

Uploaded images and their names are shared across dashboards. Saved built-in icons are local to the browser. The picker follows the [card language](../internationalization.md).

## Use an installed icon pack

Enter a complete identifier such as `custom:braces` into the icon picker. Select the preview and save the task. Home Assistant must already have that icon pack available. Built-in Material Design icons use the `mdi:` prefix.

## Change status colors

Open **Parent card editor → Colors**. Expand **Awaiting approval**, **Taken** or **Approved** and choose both a background and a text color. Use **Clear** on either field to restore its default. Parent status badges and corresponding child and bonus statuses use the same colors. Start and complete buttons have their own controls.

[![A child sees the new approval color beside the completed chore](../../images/status-colors.png)](../../images/set-status-colors.gif)

[Play walkthrough](../../images/set-status-colors.gif) | [Full-size GIF](../../images/set-status-colors.gif)

The **Tasks left**, **Overdue tasks** and **Shop locked** groups change the background and text colors of the corresponding child-card badges. See [shop rules and counters](rewards.md#unlock-the-shop-after-chores).

## Completion feedback

Enable confetti in the parent editor and upload a completion sound if desired. The integration shares the sound across dashboards. Use **Delete sound file** to remove it. In the editor you can also adjust child task title, point and button text sizes for wall displays.
