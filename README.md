# Chores4Kids

[![Latest release downloads](https://img.shields.io/github/downloads/qlerup/chores4kids/latest/total?label=latest%20release%20downloads)](https://github.com/qlerup/chores4kids/releases/latest) [![Support the project on Ko-fi](https://img.shields.io/badge/Ko--fi-Support%20the%20project-ff5e5b?logo=kofi&logoColor=white)](https://ko-fi.com/qlerup)

Give each child a Home Assistant dashboard where they can start chores, earn points and choose rewards. Parents assign tasks and approve completions. The integration and all three dashboard views come in one package. The installed card and its icon search load directly from your Home Assistant server, including on local-network-only tablets.

## [Open the user guide](https://qlerup.github.io/chores4kids/)

[Getting started](https://qlerup.github.io/chores4kids/getting-started/installation.html) | [Feature guides](https://qlerup.github.io/chores4kids/card/features/index.html) | [Integration actions](https://qlerup.github.io/chores4kids/integration/services.html) | [Troubleshooting](https://qlerup.github.io/chores4kids/troubleshooting.html)

### Where do I find it?

| Task | Start here |
| --- | --- |
| Split the parent dashboard into an approvals card, a shop and a setup card | [Parent widgets](https://qlerup.github.io/chores4kids/card/features/parent-widgets.html) |
| Review which chores each child completed during a family week | [Activity history](https://qlerup.github.io/chores4kids/card/features/activity-history.html) |
| Use a family reward name or show chores in columns | [Shared parent and child card settings](https://qlerup.github.io/chores4kids/card/features/appearance.html#set-a-family-reward-name-and-task-layout) |
| Let a child record the same chore twice today | [Multiple completions per day](https://qlerup.github.io/chores4kids/card/features/tasks.html#complete-a-chore-several-times-a-day) |
| Use a drawing or a custom icon on a task | [Upload an icon](https://qlerup.github.io/chores4kids/card/features/appearance.html#upload-your-own-artwork) |
| Change approval colors on the child dashboard | [Status colors](https://qlerup.github.io/chores4kids/card/features/appearance.html#change-status-colors) |
| Set one card to Dutch or Turkish | [Card language](https://qlerup.github.io/chores4kids/card/internationalization.html) |
| Unlock the shop after required chores and show color-coded task counts | [Shop rules and counters](https://qlerup.github.io/chores4kids/card/features/rewards.html#unlock-the-shop-after-chores) |
| Give a recurring chore an optional due time | [Task due times](https://qlerup.github.io/chores4kids/card/features/tasks.html#set-an-optional-due-time) |
| Set an optional point deduction for missing a chore deadline | [Deadline deductions](https://qlerup.github.io/chores4kids/card/features/tasks.html#deduct-points-for-a-missed-deadline) |
| Show a reward to one child or a group of siblings | [Choose who sees a reward](https://qlerup.github.io/chores4kids/card/features/rewards.html#choose-who-sees-a-reward) |
| Track rewards waiting to be handed over | [Per-item reward delivery](https://qlerup.github.io/chores4kids/card/features/rewards.html#hand-over-a-reward) |
| Manage custom task icons | [Add, rename and change icons](https://qlerup.github.io/chores4kids/card/features/appearance.html#add-and-edit-custom-icons-from-the-task-form) |
| Prevent accidental completions | [Ask before finishing a chore](https://qlerup.github.io/chores4kids/card/features/tasks.html#confirm-before-finishing-a-chore) |
| Let a child spend points | [Reward shop](https://qlerup.github.io/chores4kids/card/features/rewards.html) |

New to the card? Follow [Create your first family dashboard](https://qlerup.github.io/chores4kids/getting-started/quick-start.html) to add a child, assign a chore and approve it.

[![Emma’s child card showing three assigned chores and her point balance](docs/images/child-dashboard.png)](https://qlerup.github.io/chores4kids/getting-started/quick-start.html#complete-the-first-task)

[Play the task completion demo in the user guide](https://qlerup.github.io/chores4kids/getting-started/quick-start.html#complete-the-first-task)

[![Open this repository in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=qlerup&repository=chores4kids)

[Releases and downloads](https://github.com/qlerup/chores4kids/releases) | [Report an issue](https://github.com/qlerup/chores4kids/issues) | [Support the project on Ko-fi](https://ko-fi.com/qlerup) | [Guide source](docs/index.md)

## Building the dashboard card

Edit `src/chores4kids-card.js`. Run `npm ci` and `npm run build`, then commit the generated `chores4kids-card.js` alongside the source change. The release ZIP ships this self-contained module.
