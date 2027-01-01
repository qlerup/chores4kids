import { LitElement, html, css } from "lit";

// Card distribution version: 3.3.1
// Unified i18n (admin + child keys)
const C4K_ADMIN_SECTIONS = {
	children: 'section.children', categories: 'section.categories', create: 'section.new_task',
	tasks: 'section.tasks', assigned: 'overview.title', approvals: 'lbl.awaiting',
	finished: 'overview.finished_title', history: 'history.title', scoreboard: 'section.scoreboard', shop: 'shop.title', deliveries: 'delivery.pending',
};

const C4K_I18N = {
	en: {
		'delivery.required': 'Requires delivery', 'delivery.pending': 'Awaiting delivery', 'delivery.mark': 'Mark as delivered', 'delivery.done': 'Delivered',
		'shop.lock_setting': 'Lock shop until chores are done',
		'shop.approval_setting': 'Require parent approval to unlock',
		'shop.exempt': 'Exempt categories',
		'editor.task_counts': 'Show task counts on child cards',
		'status.tasks_left': 'Tasks left',
		'status.overdue_count': 'Overdue tasks',
		'status.shop_locked': 'Shop locked',
		'task.due_time': 'Due time (optional)',
		'shop.visible_to': 'Visible to', 'shop.all_children': 'All children',
		'penalty.enable': 'Deduct points if late', 'status.deadline_missed': 'Deadline missed',
		'editor.sections': 'Sections on this card',
		'history.title': 'Activity history',
		'history.from': 'From',
		'history.through': 'Through',
		'history.empty': 'No completions in this period.',
		'history.error': 'Could not load activity history.',
		'history.refresh': 'Refresh',
		'history.loading': 'Loading…',
		'editor.unit_name': 'Reward unit name',
		'editor.task_columns': 'Task columns',
		'editor.columns_auto': 'Auto',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Early bonus ({unit})',
		'ph.time_bonus_points.custom': 'Time bonus ({unit})',
		'btn.add_points.custom': 'Add {unit}',
		'btn.reset_points.custom': 'Reset {unit}',
		'points.title.custom': 'Add {unit} to {name}',
		'err.points_required.custom': 'Enter an amount in {unit}',
		'err.points_number.custom': 'Enter a number for {unit}',
		'err.points_positive.custom': 'Enter zero or more {unit}',
		'shop.title.custom': '{unit} shop',
		'lbl.early_bonus_by.custom': '+{points} {unit} if done by {date}',
		'editor.enable_points_help.custom': 'Show the balance, shop and actions for {unit}',
		'editor.color_group_kid_points.custom': 'Total balance ({unit})',
		'editor.color_group_task_points.custom': 'Task reward ({unit})',
		'icon.custom': 'Custom',
		'icon.recent': 'Recent',
		'icon.all': 'All',
		'icon.custom_title': 'Choose custom icon',
		'icon.custom_search': 'Search in English (e.g. home, car, star, heart)',
		'icon.none_found': 'No icons found for “{q}”',
		'icon.try': 'Try: home, car, star, heart, light, door',
		'icon.more': 'Scroll down to see more',
		'icon.showing': 'Showing {shown} of {total} icons',
		'icon.selected': 'Selected icon',
		'icon.id': 'Icon ID',
		'icon.name': 'Name your icon',
		'icon.name_ph': 'e.g. My home, Favourite star',
		'icon.saved': 'Saved icons',
		'icon.edit_hint': 'Editing icon',
		'icon.duplicate': 'This icon is already saved. Choose another icon or edit the saved one.',
		'icon.save_failed': 'Could not save the icon',
		'alert.bonus_failed': 'Could not mark the bonus task as done: {error}',
		'alert.approve_failed': 'Could not approve the task: {error}',
		'icon.library': 'Task icons', 'icon.upload_failed': 'Upload failed',
		'ui.multiple_per_day': 'Allow multiple completions per day',
		'editor.language_name': 'English', 'editor.language': 'Language', 'editor.language_auto': 'Auto detect',
		// Shared/admin
		'overview.title': 'Assigned tasks',
		'overview.finished_title': 'Finished tasks',
		'overview.show_all': 'Show all ({pending} pending)',
		'overview.none_active': 'No active tasks right now.',
		'overview.none': 'No tasks yet.',
		'overview.finished_none': 'No finished tasks yet.',
		'card.admin_title': 'Chores4Kids – Parents',
		'input.new_child_name': 'New child — name',
			'input.new_category_name': 'New category — name',
		'btn.add_child': 'Add child',
			'btn.add_category': 'Add category',
		'section.children': 'Children',
			'section.categories': 'Categories',
		'th.name': 'Name', 'th.color': 'Color', 'th.points': 'Points', 'th.pending': 'Pending', 'th.actions': 'Actions', 'th.status':'Status', 'th.assign':'Assigned to',
		'th.categories':'Categories', 'th.completed':'Completed',
		'btn.rename': 'Rename', 'btn.delete': 'Delete',
		'section.new_task': 'Create Task',
			'ph.title': 'Title', 'ph.points': 'Points', 'ph.description': 'Description (optional)',
			'ph.bonus_title': 'Bonus task title', 'ph.bonus_points': 'Bonus points',
			'ph.due': 'Deadline (date)',
			'ph.early_bonus_days': 'Early bonus days',
			'ph.early_bonus_points': 'Early bonus points',
			'ui.early_bonus_enabled': 'Enable early completion bonus',
			'warn.repeat_overrides_due': 'Repeat is enabled, so the deadline is based on the selected weekdays instead of this date.',
			'warn.schedule_overrides_due': 'A schedule is enabled, so the deadline is based on the schedule instead of this date.',
			'schedule.weekly': 'Weekly task',
			'schedule.monthly': 'Monthly task', 'schedule.monthly_day': 'Day of the month',
			'ph.categories': 'Categories',
		'select.assign_child': 'Assign child',
			'select.categories': 'Select categories',
		'ph.icon': 'Icon (mdi:...)',
		'icon.choose': 'Choose icon', 'icon.clear': 'Clear icon', 'icon.none': 'None', 'icon.search': 'Search icon',
		'btn.create_task': 'Create task', 'btn.update_task': 'Update task', 'btn.edit': 'Edit', 'editor.loaded_task': 'Editing existing task',
		'section.unassigned': 'Unassigned tasks', 'btn.assign': 'Assign',
		'section.tasks_per_child': 'Tasks per child',
		'btn.start': 'Start', 'btn.undo': 'Undo', 'confirm.undo_approval': 'Undo “{title}” for {name}? The chore goes back on the list and any points it earned are taken back.', 'undo_approval.failed': 'Could not undo the chore',
		'btn.back': 'Reassign', 'btn.awaiting': 'Awaiting', 'btn.approve': 'Approve', 'btn.approve_bonus': 'Approve bonus', 'btn.approve_all': 'Approve all', 'btn.approve_partial': 'Partial approve', 'lbl.approved': 'Approved',
		'section.scoreboard': 'Scoreboard',
		'confirm.delete_child': 'Delete {name}?', 'confirm.delete_task': 'Delete task?',
		'alert.choose_child_first': 'Choose a child first',
		'ui.auto_recycle': 'Auto recycle approved tasks',
		'ui.quick_complete': 'One-tap completion',
		'ui.skip_approval': 'Skip parent approval',
		'ui.bonus_task': 'Enable bonus task',
			'ui.fastest_wins': 'Fastest wins (first child claims the task)',
		'ui.time_bonus_enabled': 'Enable before-time bonus',
		'ph.time_bonus_before': 'Bonus if done before (HH:MM)',
		'ph.time_bonus_points': 'Time bonus points',
		'ui.persist_until_done': 'Carry unfinished task to next day',
		'ui.persist_help': 'Unfinished task will automatically move to next day',
		'ui.mark_overdue': 'Mark unfinished task as overdue',
		'ui.toggle_off_on': 'Off/On',
		'section.tasks': 'Tasks',
		'form.save': 'Save', 'form.add':'Add', 'form.cancel':'Cancel', 'form.close':'Close', 'form.clear':'Clear',
		'repeat.label': 'Repeat', 'repeat.enable': 'Repeat task', 'repeat.auto_assign': 'Auto-assign (repeat)', 'repeat.save': 'Save plan',
		'schedule.weekly_day': 'Day of the week',
		'repeat.days.mon':'Mon','repeat.days.tue':'Tue','repeat.days.wed':'Wed','repeat.days.thu':'Thu','repeat.days.fri':'Fri','repeat.days.sat':'Sat','repeat.days.sun':'Sun',
		'assign.disabled_auto': 'Disabled: auto-assign (repeat) is active',
		'assign.auto_to': 'Auto-assigned to {names}',
			'btn.add_points': 'Add points', 'btn.reset_points': 'Reset points',
			'debug.mark_overdue': '[TEST] Mark overdue',
		'ui.confirm_done': 'Ask the child to confirm when done',
			'complete.question': 'Have you finished this chore?', 'complete.yes': 'Yes, it’s done', 'complete.no': 'Not yet',
			'task.reorder': 'Drag to change the order',
			'sort.configure': 'Sorting', 'sort.title': 'Choose order', 'sort.categories_order': 'Categories order', 'sort.none': 'No category', 'sort.save': 'Save', 'sort.reset': 'Reset',
		'points.title': 'Add points to {name}', 'points.quick':'Quick add', 'points.remove':'Quick remove', 'points.custom':'Custom amount',
		'err.title_required':'Title is required','err.points_required':'Points are required','err.points_number':'Points must be a number','err.points_positive':'Points must be 0 or more',
		'status.assigned':'Assigned','status.in_progress':'In progress','status.awaiting_approval':'Awaiting approval','status.approved':'Approved','status.rejected':'Rejected','status.unassigned':'Unassigned','status.taken':'Taken',
		'status.overdue':'Overdue','overdue.reassign_prompt':'This task is also scheduled for today. Assign it again?','overdue.yes':'Yes, assign again','overdue.no':'No thanks',
		// Shop
		'shop.title':'Point shop','shop.open':'Open shop','shop.item':'Item','shop.price':'Price','shop.icon':'Icon','shop.image':'Image','shop.upload':'Upload image','shop.add_item':'Add item','shop.history':'Purchase history','shop.child':'Child','shop.when':'When','shop.date':'Date','shop.time':'Time','shop.advanced':'Advanced actions','shop.entity':'Entity','shop.operation':'Operation','shop.add_action':'Add action','shop.add_delay':'Add delay','shop.steps':'Steps','shop.seconds':'Seconds','shop.minutes':'Minutes','shop.hours':'Hours','shop.delay':'Delay','shop.active':'Active','shop.buy':'Buy','shop.bought':'Bought','shop.clear_history':'Clear history','confirm.clear_history':'Clear all purchase history?',
		// Child specific
		'card.child_title_fallback': 'Chores4Kids – {name}',
		'msg.child_not_found': 'Child not found. Check the name in card configuration.',
		'msg.no_tasks': 'No tasks right now.',
			'btn.done': 'Done', 'btn.start_task': 'Start task', 'btn.complete_task': 'Complete task', 'btn.task_done': 'Task done', 'btn.complete_bonus': 'Complete bonus',
			'lbl.awaiting':'Awaiting approval', 'lbl.bonus':'Bonus task', 'lbl.bonus_locked':'Complete main task first',
			'lbl.taken_by':'Task taken by {name}',
			'lbl.points': 'points',
			'section.daily_tasks': 'Today',
			'section.weekly_tasks': 'Weekly tasks',
			'lbl.deadline': 'Deadline: {date}',
			'lbl.early_bonus_by': '+{points} bonus points if done on {date} or before',
			// Editor UI
			'parent.settings':'Shared settings', 'parent.access_required':'This card requires parent access.', 'editor.mode':'Mode', 'editor.mode_admin':'Parents', 'editor.mode_kid':'Kid', 'editor.mode_overview':'Recent tasks',
			'editor.child_label':'Child', 'editor.child_placeholder':'Child name', 'editor.child_select_prompt':'— Select child —', 'editor.child_hint':'No children found yet — type the name manually.',
			'editor.developer_mode':'Developer Mode',
			'editor.developer_mode_help':'Shows debug controls like manual overdue marking',
			'editor.enable_points':'Points',
			'editor.enable_points_help':'Show points, point shop, and point actions',
			'editor.completion_sound':'Completion Sound',
			'editor.completion_sound_help':'Saved as /local/chores4kids/completion.<ext> and used across dashboards',
			'editor.delete_sound':'Delete sound file',
			'editor.delete_sound_confirm':'Delete the uploaded completion sound file?',
			'editor.delete_sound_failed':'Failed to delete sound file',
			'editor.confetti':'Confetti',
			'editor.confetti_help':'Show confetti animation on completion',
			'editor.notify_target':'Completion notification',
			'editor.notify_target_help':'Send a push notification when a child marks a task done.',
			'editor.notify_target_none':'Add person',
			'editor.notify_toggle_complete':'Notify on task completion',
			'editor.notify_toggle_shop':'Notify on shop purchase',
			'editor.notify_toggle_shop_image':'Show image in shop notification',
			'section.notifications':'Notifications',
			'editor.colors':'Colors',
			'editor.color_field_bg':'Background',
			'editor.color_field_text':'Text',
			'editor.color_group_start':'Start task button',
			'editor.color_group_complete':'Complete task button',
			'editor.color_group_kid_points':'Kids Total Points',
			'editor.color_group_task_points':'Task points',
			'editor.color_start_bg':'Start task button (background)',
			'editor.color_start_text':'Start task button (text)',
			'editor.color_complete_bg':'Complete task button (background)',
			'editor.color_complete_text':'Complete task button (text)',
			'editor.color_kid_points_bg':'Kids Total Points (background)',
			'editor.color_kid_points_text':'Kids Total Points (text)',
			'editor.color_task_points_bg':'Task points (background)',
			'editor.color_task_points_text':'Task points (text)',
			'editor.color_empty_default':'Empty = default'
	},
	nl: {
		'delivery.required': 'Overhandiging vereist', 'delivery.pending': 'Wacht op overhandiging', 'delivery.mark': 'Markeer als overhandigd', 'delivery.done': 'Overhandigd',
		'shop.lock_setting': 'Winkel vergrendelen tot de taken klaar zijn',
		'shop.approval_setting': 'Goedkeuring van een ouder vereist',
		'shop.exempt': 'Vrijgestelde categorieën',
		'editor.task_counts': 'Taaktellers op kinderkaarten tonen',
		'status.tasks_left': 'Resterende taken',
		'status.overdue_count': 'Te late taken',
		'status.shop_locked': 'Winkel vergrendeld',
		'task.due_time': 'Tijdstip deadline (optioneel)',
		'shop.visible_to': 'Zichtbaar voor', 'shop.all_children': 'Alle kinderen',
		'penalty.enable': 'Punten aftrekken bij te laat afronden', 'status.deadline_missed': 'Deadline gemist',
		'editor.sections': 'Onderdelen op deze kaart',
		'history.title': 'Activiteitengeschiedenis',
		'history.from': 'Van',
		'history.through': 'Tot en met',
		'history.empty': 'Geen voltooide taken in deze periode.',
		'history.error': 'Laden van de geschiedenis mislukt.',
		'history.refresh': 'Vernieuwen',
		'history.loading': 'Laden…',
		'editor.unit_name': 'Naam van de beloningseenheid',
		'editor.task_columns': 'Taakkolommen',
		'editor.columns_auto': 'Automatisch',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Vroege bonus ({unit})',
		'ph.time_bonus_points.custom': 'Tijdbonus ({unit})',
		'btn.add_points.custom': '{unit} toevoegen',
		'btn.reset_points.custom': '{unit} resetten',
		'points.title.custom': '{unit} toevoegen aan {name}',
		'err.points_required.custom': 'Vul een bedrag in {unit} in',
		'err.points_number.custom': 'Voer een getal in voor {unit}',
		'err.points_positive.custom': 'Vul minstens 0 {unit} in',
		'shop.title.custom': 'Winkel voor {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} indien klaar op of voor {date}',
		'editor.enable_points_help.custom': 'Toon saldo, winkel en acties voor {unit}',
		'editor.color_group_kid_points.custom': 'Totaalsaldo ({unit})',
		'editor.color_group_task_points.custom': 'Taakbeloning ({unit})',
		'icon.custom': 'Aangepast',
		'icon.recent': 'Recent',
		'icon.all': 'Alle',
		'icon.custom_title': 'Kies een aangepast icoon',
		'icon.custom_search': 'Zoek in het Engels (bijv. home, car, star, heart)',
		'icon.none_found': 'Geen iconen gevonden voor “{q}”',
		'icon.try': 'Probeer: home, car, star, heart, light, door',
		'icon.more': 'Scroll omlaag om meer te zien',
		'icon.showing': '{shown} van {total} iconen',
		'icon.selected': 'Gekozen icoon',
		'icon.id': 'Icoon-ID',
		'icon.name': 'Geef je icoon een naam',
		'icon.name_ph': 'bijv. Mijn huis, Favoriete ster',
		'icon.saved': 'Opgeslagen iconen',
		'icon.edit_hint': 'Icoon bewerken',
		'icon.duplicate': 'Dit pictogram is al opgeslagen. Kies een ander of bewerk het opgeslagen pictogram.',
		'icon.save_failed': 'Het icoon kon niet worden opgeslagen',
		'alert.bonus_failed': 'De bonustaak kon niet als klaar worden gemarkeerd: {error}',
		'alert.approve_failed': 'De taak kon niet worden goedgekeurd: {error}',
		'icon.library': 'Taakpictogrammen', 'icon.upload_failed': 'Uploaden mislukt',
		'ui.multiple_per_day': 'Meerdere keren per dag uitvoeren',
		'editor.language_name': 'Nederlands', 'editor.language': 'Taal', 'editor.language_auto': 'Automatisch detecteren',
		'overview.title': 'Toegewezen taken',
		'overview.finished_title': 'Voltooide taken',
		'overview.show_all': 'Toon alles ({pending} in afwachting)',
		'overview.none_active': 'Momenteel geen actieve taken.',
		'overview.none': 'Nog geen taken.',
		'overview.finished_none': 'Nog geen voltooide taken.',
		'card.admin_title': 'Chores4Kids – Ouders',
		'input.new_child_name': 'Nieuw kind — naam',
		'input.new_category_name': 'Nieuwe categorie — naam',
		'btn.add_child': 'Kind toevoegen',
		'btn.add_category': 'Categorie toevoegen',
		'section.children': 'Kinderen',
		'section.categories': 'Categorieën',
		'th.name': 'Naam',
		'th.color': 'Kleur',
		'th.points': 'Punten',
		'th.pending': 'In afwachting',
		'th.actions': 'Acties',
		'th.status': 'Status',
		'th.assign': 'Toegewezen aan',
		'th.categories': 'Categorieën',
		'th.completed': 'Voltooid',
		'btn.rename': 'Hernoemen',
		'btn.delete': 'Verwijderen',
		'section.new_task': 'Taak aanmaken',
		'ph.title': 'Titel',
		'ph.points': 'Punten',
		'ph.description': 'Beschrijving (optioneel)',
		'ph.bonus_title': 'Bonustaak titel',
		'ph.bonus_points': 'Bonuspunten',
		'ph.due': 'Deadline (datum)',
		'ph.early_bonus_days': 'Vroegtijdige bonusdagen',
		'ph.early_bonus_points': 'Vroegtijdige bonuspunten',
		'ui.early_bonus_enabled': 'Inschakelen vroegtijdige voltooiingsbonus',
		'warn.repeat_overrides_due': 'Herhaling is ingeschakeld, dus de deadline is gebaseerd op de geselecteerde weekdagen in plaats van deze datum.',
		'warn.schedule_overrides_due': 'Er is een schema ingeschakeld, dus de deadline is gebaseerd op het schema in plaats van deze datum.',
		'schedule.weekly': 'Wekelijkse taak',
		'schedule.monthly': 'Maandelijkse taak', 'schedule.monthly_day': 'Dag van de maand',
		'ph.categories': 'Categorieën',
		'select.assign_child': 'Kind toewijzen',
		'select.categories': 'Selecteer categorieën',
		'ph.icon': 'Icoon (mdi:...)',
		'icon.choose': 'Kies icoon',
		'icon.clear': 'Wis icoon',
		'icon.none': 'Geen',
		'icon.search': 'Zoek icoon',
		'btn.create_task': 'Taak aanmaken',
		'btn.update_task': 'Taak bijwerken',
		'btn.edit': 'Bewerken',
		'editor.loaded_task': 'Bestaande taak bewerken',
		'section.unassigned': 'Niet-toegewezen taken',
		'btn.assign': 'Toewijzen',
		'section.tasks_per_child': 'Taken per kind',
		'btn.start': 'Start',
		'btn.undo': 'Ongedaan maken', 'confirm.undo_approval': '“{title}” ongedaan maken voor {name}? De taak komt terug op de lijst en de verdiende punten worden afgetrokken.', 'undo_approval.failed': 'De taak kon niet ongedaan worden gemaakt',
		'btn.back': 'Opnieuw toewijzen',
		'btn.awaiting': 'In afwachting',
		'btn.approve': 'Goedkeuren',
		'btn.approve_bonus': 'Bonus goedkeuren',
		'btn.approve_all': 'Alles goedkeuren',
		'btn.approve_partial': 'Gedeeltelijk goedkeuren',
		'lbl.approved': 'Goedgekeurd',
		'section.scoreboard': 'Scorebord',
		'confirm.delete_child': '{name} verwijderen?',
		'confirm.delete_task': 'Taak verwijderen?',
		'alert.choose_child_first': 'Kies eerst een kind',
		'ui.auto_recycle': 'Goedgekeurde taken automatisch recyclen',
		'ui.quick_complete': 'Voltooien in één tik',
		'ui.skip_approval': 'Goedkeuring door ouders overslaan',
		'ui.bonus_task': 'Bonustaak inschakelen',
		'ui.fastest_wins': 'Snelste wint (eerste kind claimt de taak)',
		'ui.time_bonus_enabled': 'Tijd-voor-tijd bonus inschakelen',
		'ph.time_bonus_before': 'Bonus indien klaar voor (UU:MM)',
		'ph.time_bonus_points': 'Tijdbonuspunten',
		'ui.persist_until_done': 'Onvoltooide taak meenemen naar de volgende dag',
		'ui.persist_help': 'Onvoltooide taak verplaatst automatisch naar de volgende dag',
		'ui.mark_overdue': 'Markeer onvoltooide taak als te laat',
		'ui.toggle_off_on': 'Uit/Aan',
		'section.tasks': 'Taken',
		'form.save': 'Opslaan',
		'form.add': 'Toevoegen',
		'form.cancel': 'Annuleren',
		'form.close': 'Sluiten',
		'form.clear': 'Wis',
		'repeat.label': 'Herhalen',
		'repeat.enable': 'Taak herhalen',
		'repeat.auto_assign': 'Automatisch toewijzen (herhalen)',
		'repeat.save': 'Plan opslaan',
		'schedule.weekly_day': 'Dag van de week',
		'repeat.days.mon': 'Ma',
		'repeat.days.tue': 'Di',
		'repeat.days.wed': 'Wo',
		'repeat.days.thu': 'Do',
		'repeat.days.fri': 'Vr',
		'repeat.days.sat': 'Za',
		'repeat.days.sun': 'Zo',
		'assign.disabled_auto': 'Uitgeschakeld: automatisch toewijzen (herhalen) is actief',
		'assign.auto_to': 'Automatisch toegewezen aan {names}',
		'btn.add_points': 'Punten toevoegen',
		'btn.reset_points': 'Punten resetten',
		'ui.confirm_done': 'Kind laten bevestigen dat het klaar is',
		'complete.question': 'Heb je deze taak echt gedaan?', 'complete.yes': 'Ja, klaar', 'complete.no': 'Nog niet',
		'task.reorder': 'Sleep om de volgorde te wijzigen',
		'sort.configure': 'Sortering',
		'sort.title': 'Kies volgorde',
		'sort.categories_order': 'Categorieën volgorde',
		'sort.none': 'Geen categorie',
		'sort.save': 'Opslaan',
		'sort.reset': 'Reset',
		'points.title': 'Punten toevoegen aan {name}',
		'points.quick': 'Snel toevoegen',
		'points.remove': 'Snel verwijderen',
		'points.custom': 'Aangepast aantal',
		'err.title_required': 'Titel is verplicht',
		'err.points_required': 'Punten zijn verplicht',
		'err.points_number': 'Punten moeten een getal zijn',
		'err.points_positive': 'Punten moeten 0 of meer zijn',
		'status.assigned': 'Toegewezen',
		'status.in_progress': 'In uitvoering',
		'status.awaiting_approval': 'Wacht op goedkeuring',
		'status.approved': 'Goedgekeurd',
		'status.rejected': 'Afgewezen',
		'status.unassigned': 'Niet toegewezen',
		'status.taken': 'Genomen',
		'status.overdue': 'Te laat',
		'overdue.reassign_prompt': 'Deze taak is ook gepland voor vandaag. Nogmaals toewijzen?',
		'overdue.yes': 'Ja, opnieuw toewijzen',
		'overdue.no': 'Nee bedankt',
		'debug.mark_overdue': '[TEST] Markeer als te laat',
		'shop.title': 'Punteshop',
		'shop.open': 'Open shop',
		'shop.item': 'Artikel',
		'shop.price': 'Prijs',
		'shop.icon': 'Icoon',
		'shop.image': 'Afbeelding',
		'shop.upload': 'Upload afbeelding',
		'shop.add_item': 'Artikel toevoegen',
		'shop.history': 'Aankoopgeschiedenis',
		'shop.child': 'Kind',
		'shop.when': 'Wanneer',
		'shop.date': 'Datum',
		'shop.time': 'Tijd',
		'shop.advanced': 'Geavanceerde acties',
		'shop.entity': 'Entiteit',
		'shop.operation': 'Bewerking',
		'shop.add_action': 'Actie toevoegen',
		'shop.add_delay': 'Vertraging toevoegen',
		'shop.steps': 'Stappen',
		'shop.seconds': 'Seconden',
		'shop.minutes': 'Minuten',
		'shop.hours': 'Uur',
		'shop.delay': 'Vertraging',
		'shop.active': 'Actief',
		'shop.buy': 'Kopen',
		'shop.bought': 'Gekocht',
		'shop.clear_history': 'Geschiedenis wissen',
		'confirm.clear_history': 'Hele aankoopgeschiedenis wissen?',
		'card.child_title_fallback': 'Chores4Kids – {name}',
		'msg.child_not_found': 'Kind niet gevonden. Controleer de naam in de configuratie.',
		'msg.no_tasks': 'Momenteel geen taken.',
		'btn.done': 'Klaar',
		'btn.start_task': 'Start taak',
		'btn.complete_task': 'Taak voltooid',
		'btn.task_done': 'Taak klaar',
		'btn.complete_bonus': 'Bonus voltooien',
		'lbl.awaiting': 'Wacht op goedkeuring',
		'lbl.bonus': 'Bonustaak',
		'lbl.bonus_locked': 'Voltooi eerst de hoofdtaak',
		'lbl.taken_by': 'Taak overgenomen door {name}',
		'lbl.points': 'punten',
		'section.daily_tasks': 'Vandaag',
		'section.weekly_tasks': 'Wekelijkse taken',
		'lbl.deadline': 'Deadline: {date}',
		'lbl.early_bonus_by': '+{points} bonuspunten indien klaar op of voor {date}',
		'editor.mode': 'Modus',
		'editor.mode_admin': 'Ouders',
		'editor.mode_kid': 'Kind',
		'editor.mode_overview': 'Recente taken',
		'editor.child_label': 'Kind',
		'editor.child_placeholder': 'Naam van het kind',
		'editor.child_select_prompt': '— Selecteer kind —',
		'editor.child_hint': 'Nog geen kinderen gevonden — typ de naam handmatig.',
		'editor.developer_mode': 'Ontwikkelaarsmodus',
		'editor.developer_mode_help': 'Toont debug-bedieningselementen zoals handmatige markering voor te laat',
		'editor.enable_points': 'Punten',
		'editor.enable_points_help': 'Toon punten, punteshop en puntacties',
		'editor.completion_sound': 'Voltooiingsgeluid',
		'editor.completion_sound_help': 'Opgeslagen als /local/chores4kids/completion.<ext> en gebruikt op dashboards',
		'editor.delete_sound': 'Geluidsbestand verwijderen',
		'editor.delete_sound_confirm': 'Het geüploade voltooiingsgeluid verwijderen?',
		'editor.delete_sound_failed': 'Verwijderen geluidsbestand mislukt',
		'editor.confetti': 'Confetti',
		'editor.confetti_help': 'Toon confetti-animatie bij voltooiing',
		'editor.notify_target': 'Voltooiingsnotificatie',
		'editor.notify_target_help': 'Stuur een pushmelding wanneer een kind een taak als klaar markeert.',
		'editor.notify_target_none': 'Persoon toevoegen',
		'editor.notify_toggle_complete': 'Melden bij taakvoltooiing',
		'editor.notify_toggle_shop': 'Melden bij aankoop in shop',
		'editor.notify_toggle_shop_image': 'Toon afbeelding in shopnotificatie',
		'section.notifications': 'Notificaties',
		'editor.colors': 'Kleuren',
		'editor.color_field_bg': 'Achtergrond',
		'editor.color_field_text': 'Tekst',
		'editor.color_group_start': 'Start taak knop',
		'editor.color_group_complete': 'Taak voltooid knop',
		'editor.color_group_kid_points': 'Totaal punten kinderen',
		'editor.color_group_task_points': 'Taakpunten',
		'editor.color_start_bg': 'Start taak knop (achtergrond)',
		'editor.color_start_text': 'Start taak knop (tekst)',
		'editor.color_complete_bg': 'Taak voltooid knop (achtergrond)',
		'editor.color_complete_text': 'Taak voltooid knop (tekst)',
		'editor.color_kid_points_bg': 'Totaal punten kinderen (achtergrond)',
		'editor.color_kid_points_text': 'Totaal punten kinderen (tekst)',
		'editor.color_task_points_bg': 'Taakpunten (achtergrond)',
		'editor.color_task_points_text': 'Taakpunten (tekst)',
		'editor.color_empty_default': 'Leeg = standaard',
	},
	tr: {
		'delivery.required': 'Teslimat gerekiyor', 'delivery.pending': 'Teslimat bekleniyor', 'delivery.mark': 'Teslim edildi olarak işaretle', 'delivery.done': 'Teslim edildi',
		'shop.lock_setting': 'Görevler bitene kadar mağazayı kilitle',
		'shop.approval_setting': 'Açmak için ebeveyn onayı iste',
		'shop.exempt': 'Muaf kategoriler',
		'editor.task_counts': 'Çocuk kartlarında görev sayılarını göster',
		'status.tasks_left': 'Kalan görevler',
		'status.overdue_count': 'Geciken görevler',
		'status.shop_locked': 'Mağaza kilitli',
		'task.due_time': 'Son saat (isteğe bağlı)',
		'shop.visible_to': 'Görebilenler', 'shop.all_children': 'Tüm çocuklar',
		'penalty.enable': 'Gecikirse puan düş', 'status.deadline_missed': 'Süre doldu',
		'editor.sections': 'Bu karttaki bölümler',
		'history.title': 'Etkinlik geçmişi',
		'history.from': 'Başlangıç',
		'history.through': 'Bitiş',
		'history.empty': 'Bu dönemde tamamlanan görev yok.',
		'history.error': 'Etkinlik geçmişi yüklenemedi.',
		'history.refresh': 'Yenile',
		'history.loading': 'Yükleniyor…',
		'editor.unit_name': 'Ödül biriminin adı',
		'editor.task_columns': 'Görev sütunları',
		'editor.columns_auto': 'Otomatik',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Erken bitirme bonusu ({unit})',
		'ph.time_bonus_points.custom': 'Zaman bonusu ({unit})',
		'btn.add_points.custom': '{unit} ekle',
		'btn.reset_points.custom': '{unit} sıfırla',
		'points.title.custom': '{name} için {unit} ekle',
		'err.points_required.custom': '{unit} miktarını girin',
		'err.points_number.custom': '{unit} için sayı girin',
		'err.points_positive.custom': 'En az 0 {unit} girin',
		'shop.title.custom': '{unit} mağazası',
		'lbl.early_bonus_by.custom': '{date} tarihine kadar bitirirsen +{points} {unit}',
		'editor.enable_points_help.custom': '{unit} için bakiyeyi, mağazayı ve işlemleri göster',
		'editor.color_group_kid_points.custom': 'Toplam bakiye ({unit})',
		'editor.color_group_task_points.custom': 'Görev ödülü ({unit})',
		'icon.custom': 'Özel',
		'icon.recent': 'Son kullanılanlar',
		'icon.all': 'Tümü',
		'icon.custom_title': 'Özel simge seç',
		'icon.custom_search': 'İngilizce ara (ör. home, car, star, heart)',
		'icon.none_found': '“{q}” için simge bulunamadı',
		'icon.try': 'Şunları dene: home, car, star, heart, light, door',
		'icon.more': 'Daha fazlası için aşağı kaydır',
		'icon.showing': '{total} simgeden {shown} tanesi gösteriliyor',
		'icon.selected': 'Seçilen simge',
		'icon.id': 'Simge kimliği',
		'icon.name': 'Simgene ad ver',
		'icon.name_ph': 'ör. Evim, En sevdiğim yıldız',
		'icon.saved': 'Kayıtlı simgeler',
		'icon.edit_hint': 'Simge düzenleniyor',
		'icon.duplicate': 'Bu simge zaten kayıtlı. Başka bir simge seçin veya kayıtlı simgeyi düzenleyin.',
		'icon.save_failed': 'Simge kaydedilemedi',
		'alert.bonus_failed': 'Bonus görev tamamlandı olarak işaretlenemedi: {error}',
		'alert.approve_failed': 'Görev onaylanamadı: {error}',
		'icon.library': 'Görev simgeleri', 'icon.upload_failed': 'Yükleme başarısız',
		'ui.multiple_per_day': 'Günde birden fazla kez tamamlanabilir',
		'editor.language_name': 'Türkçe', 'editor.language': 'Dil', 'editor.language_auto': 'Otomatik algıla',
		'overview.title': 'Atanan görevler',
		'overview.finished_title': 'Tamamlanan görevler',
		'overview.show_all': 'Tümünü göster ({pending} bekliyor)',
		'overview.none_active': 'Şu anda etkin görev yok.',
		'overview.none': 'Henüz görev yok.',
		'overview.finished_none': 'Henüz tamamlanan görev yok.',
		'card.admin_title': 'Chores4Kids – Ebeveynler',
		'input.new_child_name': 'Yeni çocuğun adı',
		'input.new_category_name': 'Yeni kategorinin adı',
		'btn.add_child': 'Çocuk ekle',
		'btn.add_category': 'Kategori ekle',
		'section.children': 'Çocuklar',
		'section.categories': 'Kategoriler',
		'th.name': 'Ad',
		'th.color': 'Renk',
		'th.points': 'Puan',
		'th.pending': 'Bekleyen',
		'th.actions': 'İşlemler',
		'th.status': 'Durum',
		'th.assign': 'Atanan kişi',
		'th.categories': 'Kategoriler',
		'th.completed': 'Tamamlanan',
		'btn.rename': 'Yeniden adlandır',
		'btn.delete': 'Sil',
		'section.new_task': 'Görev oluştur',
		'ph.title': 'Başlık',
		'ph.points': 'Puan',
		'ph.description': 'Açıklama (isteğe bağlı)',
		'ph.bonus_title': 'Bonus görevin başlığı',
		'ph.bonus_points': 'Bonus puan',
		'ph.due': 'Son tarih',
		'ph.early_bonus_days': 'Erken bitirme bonusu için gün sayısı',
		'ph.early_bonus_points': 'Erken bitirme bonus puanı',
		'ui.early_bonus_enabled': 'Erken bitirme bonusunu etkinleştir',
		'warn.repeat_overrides_due': 'Tekrar etkin olduğu için son tarih seçilen günlere göre belirlenir.',
		'warn.schedule_overrides_due': 'Zamanlama etkin olduğu için son tarih plana göre belirlenir.',
		'schedule.weekly': 'Haftalık görev',
		'schedule.monthly': 'Aylık görev', 'schedule.monthly_day': 'Ayın günü',
		'ph.categories': 'Kategoriler',
		'select.assign_child': 'Çocuk seç',
		'select.categories': 'Kategorileri seç',
		'ph.icon': 'Simge (mdi:...)',
		'icon.choose': 'Simge seç',
		'icon.clear': 'Simgeyi kaldır',
		'icon.none': 'Yok',
		'icon.search': 'Simge ara',
		'btn.create_task': 'Görev oluştur',
		'btn.update_task': 'Görevi güncelle',
		'btn.edit': 'Düzenle',
		'editor.loaded_task': 'Mevcut görev düzenleniyor',
		'section.unassigned': 'Atanmamış görevler',
		'btn.assign': 'Ata',
		'section.tasks_per_child': 'Çocuklara göre görevler',
		'btn.start': 'Başlat',
		'btn.undo': 'Geri al', 'confirm.undo_approval': '{name} için “{title}” geri alınsın mı? Görev listeye döner ve kazanılan puanlar geri alınır.', 'undo_approval.failed': 'Görev geri alınamadı',
		'btn.back': 'Yeniden ata',
		'btn.awaiting': 'Bekliyor',
		'btn.approve': 'Onayla',
		'btn.approve_bonus': 'Bonusu onayla',
		'btn.approve_all': 'Tümünü onayla',
		'btn.approve_partial': 'Kısmen onayla',
		'lbl.approved': 'Onaylandı',
		'section.scoreboard': 'Puan tablosu',
		'confirm.delete_child': '{name} silinsin mi?',
		'confirm.delete_task': 'Görev silinsin mi?',
		'alert.choose_child_first': 'Önce bir çocuk seçin',
		'ui.auto_recycle': 'Onaylanan görevleri otomatik olarak yeniden kullan',
		'ui.quick_complete': 'Tek dokunuşla tamamla',
		'ui.skip_approval': 'Ebeveyn onayını atla',
		'ui.bonus_task': 'Bonus görevi etkinleştir',
		'ui.fastest_wins': 'En hızlı olan kazanır (görevi ilk alan çocuk yapar)',
		'ui.time_bonus_enabled': 'Belirli bir saatten önce bitirme bonusunu etkinleştir',
		'ph.time_bonus_before': 'Bu saatten önce bitirene bonus (SS:DD)',
		'ph.time_bonus_points': 'Saat bonusu puanı',
		'ui.persist_until_done': 'Bitmemiş görevi ertesi güne aktar',
		'ui.persist_help': 'Bitmemiş görev otomatik olarak ertesi güne aktarılır',
		'ui.mark_overdue': 'Bitmemiş görevi gecikmiş olarak işaretle',
		'ui.toggle_off_on': 'Kapalı/Açık',
		'section.tasks': 'Görevler',
		'form.save': 'Kaydet',
		'form.add': 'Ekle',
		'form.cancel': 'İptal',
		'form.close': 'Kapat',
		'form.clear': 'Temizle',
		'repeat.label': 'Tekrar',
		'repeat.enable': 'Görevi tekrarla',
		'repeat.auto_assign': 'Otomatik ata (tekrar)',
		'repeat.save': 'Planı kaydet',
		'schedule.weekly_day': 'Haftanın günü',
		'repeat.days.mon': 'Pzt',
		'repeat.days.tue': 'Sal',
		'repeat.days.wed': 'Çar',
		'repeat.days.thu': 'Per',
		'repeat.days.fri': 'Cum',
		'repeat.days.sat': 'Cmt',
		'repeat.days.sun': 'Paz',
		'assign.disabled_auto': 'Otomatik atama etkin olduğu için elle atama kapalı',
		'assign.auto_to': 'Otomatik olarak atananlar: {names}',
		'btn.add_points': 'Puan ekle',
		'btn.reset_points': 'Puanları sıfırla',
		'ui.confirm_done': 'Bitince çocuktan onay iste',
		'complete.question': 'Bu görevi bitirdin mi?', 'complete.yes': 'Evet, bitti', 'complete.no': 'Henüz değil',
		'task.reorder': 'Sırayı değiştirmek için sürükleyin',
		'sort.configure': 'Sıralama',
		'sort.title': 'Sıralamayı seç',
		'sort.categories_order': 'Kategori sırası',
		'sort.none': 'Kategori yok',
		'sort.save': 'Kaydet',
		'sort.reset': 'Sıfırla',
		'points.title': 'Puan ekle: {name}',
		'points.quick': 'Hızlı ekle',
		'points.remove': 'Hızlı çıkar',
		'points.custom': 'Özel miktar',
		'err.title_required': 'Başlık gerekli',
		'err.points_required': 'Puan gerekli',
		'err.points_number': 'Puan bir sayı olmalı',
		'err.points_positive': 'Puan sıfır veya daha fazla olmalı',
		'status.assigned': 'Atandı',
		'status.in_progress': 'Devam ediyor',
		'status.awaiting_approval': 'Onay bekliyor',
		'status.approved': 'Onaylandı',
		'status.rejected': 'Reddedildi',
		'status.unassigned': 'Atanmadı',
		'status.taken': 'Alındı',
		'status.overdue': 'Gecikmiş',
		'overdue.reassign_prompt': 'Bu görev bugün için de planlanmış. Yeniden atansın mı?',
		'overdue.yes': 'Evet, yeniden ata',
		'overdue.no': 'Hayır, teşekkürler',
		'shop.title': 'Puan mağazası',
		'shop.open': 'Mağazayı aç',
		'shop.item': 'Ürün',
		'shop.price': 'Fiyat',
		'shop.icon': 'Simge',
		'shop.image': 'Görsel',
		'shop.upload': 'Görsel yükle',
		'shop.add_item': 'Ürün ekle',
		'shop.history': 'Alışveriş geçmişi',
		'shop.child': 'Çocuk',
		'shop.when': 'Ne zaman',
		'shop.date': 'Tarih',
		'shop.time': 'Saat',
		'shop.advanced': 'Gelişmiş işlemler',
		'shop.entity': 'Varlık',
		'shop.operation': 'İşlem',
		'shop.add_action': 'Eylem ekle',
		'shop.add_delay': 'Bekleme süresi ekle',
		'shop.steps': 'Adımlar',
		'shop.seconds': 'Saniye',
		'shop.minutes': 'Dakika',
		'shop.hours': 'Saat',
		'shop.delay': 'Bekleme süresi',
		'shop.active': 'Etkin',
		'shop.buy': 'Satın al',
		'shop.bought': 'Satın alındı',
		'shop.clear_history': 'Geçmişi temizle',
		'confirm.clear_history': 'Tüm alışveriş geçmişi silinsin mi?',
		'card.child_title_fallback': 'Chores4Kids – {name}',
		'msg.child_not_found': 'Çocuk bulunamadı. Kart ayarlarındaki adı kontrol edin.',
		'msg.no_tasks': 'Şu anda görev yok.',
		'btn.done': 'Bitti',
		'btn.start_task': 'Göreve başla',
		'btn.complete_task': 'Görevi tamamla',
		'btn.task_done': 'Görev tamamlandı',
		'btn.complete_bonus': 'Bonus görevi tamamla',
		'lbl.awaiting': 'Onay bekliyor',
		'lbl.bonus': 'Bonus görev',
		'lbl.bonus_locked': 'Önce ana görevi tamamla',
		'lbl.taken_by': 'Görevi alan: {name}',
		'lbl.points': 'puan',
		'section.daily_tasks': 'Bugün',
		'section.weekly_tasks': 'Haftalık görevler',
		'lbl.deadline': 'Son tarih: {date}',
		'lbl.early_bonus_by': '{date} tarihinde veya öncesinde bitirirsen +{points} bonus puan',
		'editor.mode': 'Mod',
		'editor.mode_admin': 'Ebeveynler',
		'editor.mode_kid': 'Çocuk',
		'editor.mode_overview': 'Son görevler',
		'editor.child_label': 'Çocuk',
		'editor.child_placeholder': 'Çocuğun adı',
		'editor.child_select_prompt': '— Çocuk seç —',
		'editor.child_hint': 'Henüz çocuk bulunamadı. Adı elle girin.',
		'editor.developer_mode': 'Geliştirici modu',
		'editor.developer_mode_help': 'Görevi elle gecikmiş olarak işaretleme gibi hata ayıklama seçeneklerini gösterir',
		'editor.enable_points': 'Puanlar',
		'editor.enable_points_help': 'Puanları, puan mağazasını ve puan işlemlerini göster',
		'editor.completion_sound': 'Görev tamamlama sesi',
		'editor.completion_sound_help': '/local/chores4kids/completion.<ext> olarak kaydedilir ve tüm panolarda kullanılır',
		'editor.delete_sound': 'Ses dosyasını sil',
		'editor.delete_sound_confirm': 'Yüklenen görev tamamlama sesi silinsin mi?',
		'editor.delete_sound_failed': 'Ses dosyası silinemedi',
		'editor.confetti': 'Konfeti',
		'editor.confetti_help': 'Görev tamamlandığında konfeti göster',
		'editor.notify_target': 'Görev tamamlama bildirimi',
		'editor.notify_target_help': 'Çocuk bir görevi tamamlandı olarak işaretlediğinde anlık bildirim gönder.',
		'editor.notify_target_none': 'Kişi ekle',
		'editor.notify_toggle_complete': 'Görev tamamlandığında bildir',
		'editor.notify_toggle_shop': 'Mağazadan alışveriş yapıldığında bildir',
		'editor.notify_toggle_shop_image': 'Alışveriş bildiriminde görseli göster',
		'section.notifications': 'Bildirimler',
		'editor.colors': 'Renkler',
		'editor.color_field_bg': 'Arka plan',
		'editor.color_field_text': 'Metin',
		'editor.color_group_start': 'Göreve başlama düğmesi',
		'editor.color_group_complete': 'Görevi tamamlama düğmesi',
		'editor.color_group_kid_points': 'Çocukların toplam puanı',
		'editor.color_group_task_points': 'Görev puanı',
		'editor.color_start_bg': 'Göreve başlama düğmesi (arka plan)',
		'editor.color_start_text': 'Göreve başlama düğmesi (metin)',
		'editor.color_complete_bg': 'Görevi tamamlama düğmesi (arka plan)',
		'editor.color_complete_text': 'Görevi tamamlama düğmesi (metin)',
		'editor.color_kid_points_bg': 'Çocukların toplam puanı (arka plan)',
		'editor.color_kid_points_text': 'Çocukların toplam puanı (metin)',
		'editor.color_task_points_bg': 'Görev puanı (arka plan)',
		'editor.color_task_points_text': 'Görev puanı (metin)',
		'editor.color_empty_default': 'Varsayılanı kullanmak için boş bırakın',
	},
	da: {
		'delivery.required': 'Kræver udlevering', 'delivery.pending': 'Afventer udlevering', 'delivery.mark': 'Markér som udleveret', 'delivery.done': 'Udleveret',
		'shop.lock_setting': 'Lås butikken, indtil opgaverne er færdige',
		'shop.approval_setting': 'Kræv forældregodkendelse for at åbne',
		'shop.exempt': 'Undtagne kategorier',
		'editor.task_counts': 'Vis opgavetællere på børnekort',
		'status.tasks_left': 'Opgaver tilbage',
		'status.overdue_count': 'Forsinkede opgaver',
		'status.shop_locked': 'Butikken er låst',
		'task.due_time': 'Klokkeslæt for frist (valgfrit)',
		'shop.visible_to': 'Vises for', 'shop.all_children': 'Alle børn',
		'penalty.enable': 'Træk point ved overskredet frist', 'status.deadline_missed': 'Frist overskredet',
		'editor.sections': 'Sektioner på dette kort',
		'history.title': 'Aktivitetshistorik',
		'history.from': 'Fra',
		'history.through': 'Til og med',
		'history.empty': 'Ingen udførte opgaver i perioden.',
		'history.error': 'Aktivitetshistorikken kunne ikke hentes.',
		'history.refresh': 'Opdater',
		'history.loading': 'Henter…',
		'editor.unit_name': 'Navn på belønningsenhed',
		'editor.task_columns': 'Opgavekolonner',
		'editor.columns_auto': 'Automatisk',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Tidlig bonus ({unit})',
		'ph.time_bonus_points.custom': 'Tidsbonus ({unit})',
		'btn.add_points.custom': 'Tilføj {unit}',
		'btn.reset_points.custom': 'Nulstil {unit}',
		'points.title.custom': 'Tilføj {unit} til {name}',
		'err.points_required.custom': 'Angiv et beløb i {unit}',
		'err.points_number.custom': 'Angiv et tal for {unit}',
		'err.points_positive.custom': 'Angiv mindst 0 {unit}',
		'shop.title.custom': 'Butik med {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} ved udførelse senest {date}',
		'editor.enable_points_help.custom': 'Vis saldo, butik og handlinger for {unit}',
		'editor.color_group_kid_points.custom': 'Samlet saldo ({unit})',
		'editor.color_group_task_points.custom': 'Opgavens belønning ({unit})',
		'icon.custom': 'Tilpasset',
		'icon.recent': 'Seneste',
		'icon.all': 'Alle',
		'icon.custom_title': 'Vælg tilpasset ikon',
		'icon.custom_search': 'Søg på engelsk (f.eks. home, car, star, heart)',
		'icon.none_found': 'Ingen ikoner fundet for “{q}”',
		'icon.try': 'Prøv f.eks.: home, car, star, heart, light, door',
		'icon.more': 'Scroll ned for at se flere',
		'icon.showing': 'Viser {shown} af {total} ikoner',
		'icon.selected': 'Valgt ikon',
		'icon.id': 'Ikon-ID',
		'icon.name': 'Navngiv dit ikon',
		'icon.name_ph': 'f.eks. Mit hjem, Min favoritstjerne',
		'icon.saved': 'Gemte ikoner',
		'icon.edit_hint': 'Redigerer ikon',
		'icon.duplicate': 'Ikonet er allerede gemt. Vælg et andet, eller rediger det gemte ikon.',
		'icon.save_failed': 'Ikonet kunne ikke gemmes',
		'alert.bonus_failed': 'Kunne ikke markere bonus som færdig: {error}',
		'alert.approve_failed': 'Kunne ikke godkende opgaven: {error}',
		'icon.library': 'Opgaveikoner', 'icon.upload_failed': 'Upload mislykkedes',
		'ui.multiple_per_day': 'Kan udføres flere gange om dagen',
		'editor.language_name': 'Dansk', 'editor.language': 'Sprog', 'editor.language_auto': 'Registrer automatisk',
		'overview.title': 'Tildelte opgaver',
		'overview.finished_title': 'Færdige opgaver',
		'overview.show_all': 'Vis alle ({pending} afventer)',
		'overview.none_active': 'Ingen aktive opgaver lige nu.',
		'overview.none': 'Ingen opgaver endnu.',
		'overview.finished_none': 'Ingen færdige opgaver endnu.',
		'card.admin_title': 'Chores4Kids – Forældre',
		'input.new_child_name': 'Nyt barn – navn',
			'input.new_category_name': 'Ny kategori – navn',
		'btn.add_child': 'Tilføj barn',
			'btn.add_category': 'Tilføj kategori',
		'section.children': 'Børn',
			'section.categories': 'Kategorier',
		'th.name': 'Navn', 'th.color': 'Farve', 'th.points': 'Point', 'th.pending': 'Ventende', 'th.actions': 'Handling', 'th.status':'Status', 'th.assign':'Tildelt til',
			'th.categories':'Kategorier', 'th.completed':'Fuldført',
		'btn.rename': 'Omdøb', 'btn.delete': 'Slet',
		'section.new_task': 'Ny opgave',
			'ph.title': 'Titel', 'ph.points': 'Point', 'ph.description': 'Beskrivelse (valgfri)',
			'ph.bonus_title': 'Bonusopgave titel', 'ph.bonus_points': 'Bonus point',
			'ph.due': 'Deadline (dato)',
			'ph.early_bonus_days': 'Bonus dage før',
			'ph.early_bonus_points': 'Bonus point',
			'ui.early_bonus_enabled': 'Aktivér førtidig bonus',
			'warn.repeat_overrides_due': 'Gentagelse er slået til, så deadline beregnes ud fra de valgte ugedage i stedet for denne dato.',
			'warn.schedule_overrides_due': 'En plan er slået til, så deadline er baseret på planen i stedet for denne dato.',
			'schedule.weekly': 'Ugentlig opgave',
			'schedule.monthly': 'Månedlig opgave', 'schedule.monthly_day': 'Dag i måneden',
			'ph.categories': 'Kategorier',
		'select.assign_child': 'Tildel barn',
			'select.categories': 'Vælg kategorier',
		'ph.icon': 'Ikon (mdi:...)',
		'icon.choose': 'Vælg ikon', 'icon.clear': 'Fjern ikon', 'icon.none': 'Ingen', 'icon.search': 'Søg ikon',
		'btn.create_task': 'Opret opgave', 'btn.update_task': 'Opdatér opgave', 'btn.edit': 'Redigér', 'editor.loaded_task': 'Redigerer eksisterende opgave',
		'section.unassigned': 'Utildelte opgaver', 'btn.assign': 'Tildel',
		'section.tasks_per_child': 'Opgaver pr. barn',
		'btn.start': 'Start', 'btn.undo': 'Fortryd', 'confirm.undo_approval': 'Fortryd “{title}” for {name}? Opgaven kommer tilbage på listen, og de optjente point trækkes fra igen.', 'undo_approval.failed': 'Opgaven kunne ikke fortrydes',
		'btn.back': 'Gentildel', 'btn.awaiting': 'Afventer', 'btn.approve': 'Godkend', 'btn.approve_bonus': 'Godkend bonus', 'btn.approve_all': 'Godkend alle', 'btn.approve_partial': 'Delvis godkend', 'lbl.approved': 'Godkendt',
		'section.scoreboard': 'Scoreboard',
		'confirm.delete_child': 'Slet {name}?', 'confirm.delete_task': 'Slet opgave?',
		'alert.choose_child_first': 'Vælg et barn først',
		'ui.auto_recycle': 'Genopret automatisk efter godkendelse',
		'ui.quick_complete': 'Ét-tryk færdig',
		'ui.skip_approval': 'Spring forældre godkendelse over',
		'ui.bonus_task': 'Aktivér bonusopgave',
			'ui.fastest_wins': 'Hurtigst vinder (første barn tager opgaven)',
		'ui.persist_until_done': 'Flyt ufærdig opgave til næste dag',
		'ui.persist_help': 'Ufærdig opgave flyttes automatisk til næste dag',
		'ui.mark_overdue': 'Markér ufærdig opgave som forfalden',
		'ui.toggle_off_on': 'Fra/Til',
		'section.tasks': 'Opgaver',
		'form.save': 'Gem', 'form.add':'Tilføj', 'form.cancel':'Annullér', 'form.close':'Luk', 'form.clear':'Ryd',
		'repeat.label': 'Gentagelse', 'repeat.enable': 'Gentag opgave', 'repeat.auto_assign': 'Auto-tildel (gentagelse)', 'repeat.save': 'Gem plan',
		'schedule.weekly_day': 'Ugedag',
		'repeat.days.mon':'Man','repeat.days.tue':'Tir','repeat.days.wed':'Ons','repeat.days.thu':'Tor','repeat.days.fri':'Fre','repeat.days.sat':'Lør','repeat.days.sun':'Søn',
		'assign.disabled_auto': 'Deaktiveret: auto-tildeling (gentagelse) er aktiv',
		'assign.auto_to': 'Auto-tildelt til {names}',
		'btn.add_points': 'Tilføj point', 'btn.reset_points': 'Nulstil point',
			'ui.confirm_done': 'Bed barnet bekræfte, når opgaven er færdig',
			'complete.question': 'Er du færdig med opgaven?', 'complete.yes': 'Ja, færdig', 'complete.no': 'Ikke endnu',
			'task.reorder': 'Træk for at ændre rækkefølgen',
			'sort.configure': 'Sortering', 'sort.title': 'Vælg rækkefølge', 'sort.categories_order': 'Rækkefølge for kategorier', 'sort.none': 'Ingen kategori', 'sort.save': 'Gem', 'sort.reset': 'Nulstil',
		'points.title': 'Tilføj point til {name}', 'points.quick':'Hurtig tilføj', 'points.remove':'Hurtig fratræk', 'points.custom':'Valgfrit antal',
		'err.title_required':'Titel er påkrævet','err.points_required':'Point skal udfyldes','err.points_number':'Point skal være et tal','err.points_positive':'Point skal være 0 eller mere',
		'status.assigned':'Tildelt','status.in_progress':'I gang','status.awaiting_approval':'Afventer godkendelse','status.approved':'Godkendt','status.rejected':'Afvist','status.unassigned':'Ikke tildelt','status.taken':'Taget',
		'status.overdue':'Forfalden','overdue.reassign_prompt':'Denne opgave er også planlagt i dag. Tildel den igen?','overdue.yes':'Ja, tildel igen','overdue.no':'Nej tak',
		'debug.mark_overdue':'[TEST] Markér forfalden',
		'shop.title':'Pointshop','shop.open':'Åbn shop','shop.item':'Vare','shop.price':'Pris','shop.icon':'Ikon','shop.image':'Billede','shop.upload':'Upload billede','shop.add_item':'Tilføj vare','shop.history':'Købshistorik','shop.child':'Barn','shop.when':'Tidspunkt','shop.date':'Dato','shop.time':'Tidspunkt','shop.advanced':'Avancerede handlinger','shop.entity':'Enhed','shop.operation':'Handling','shop.add_action':'Tilføj handling','shop.add_delay':'Tilføj delay','shop.steps':'Trin','shop.seconds':'Sekunder','shop.minutes':'Minutter','shop.hours':'Timer','shop.delay':'Forsinkelse','shop.active':'Aktiv','shop.buy':'Køb','shop.bought':'Købt','shop.clear_history':'Ryd historik','confirm.clear_history':'Ryd hele købshistorikken?',
			'card.child_title_fallback': 'Chores4Kids – {name}', 'msg.child_not_found': 'Barn ikke fundet. Tjek navn i kort-konfigurationen.', 'msg.no_tasks':'Ingen opgaver lige nu.', 'btn.done':'Fuldført', 'btn.start_task':'Start opgave', 'btn.complete_task':'Opgave klaret', 'btn.task_done':'Opgave færdig', 'btn.complete_bonus':'Færdiggør bonus', 'lbl.awaiting':'Afventer godkendelse', 'lbl.bonus':'Bonusopgave', 'lbl.bonus_locked':'Afslut hovedopgaven først', 'lbl.taken_by':'Opgave taget af {name}', 'lbl.points': 'point',
			'section.daily_tasks': 'Dagens opgaver',
			'section.weekly_tasks': 'Ugens opgaver',
			'lbl.deadline': 'Deadline: {date}',
			'lbl.early_bonus_by': '+{points} bonus point hvis klaret {date} eller før'
			,
			// Editor UI
			'parent.settings':'Fælles indstillinger', 'parent.access_required':'Dette kort kræver forældreadgang.', 'editor.mode':'Tilstand','editor.mode_admin':'Forældre','editor.mode_kid':'Barn','editor.mode_overview':'Seneste opgaver',
			'editor.child_label':'Barn','editor.child_placeholder':'Navn på barn','editor.child_select_prompt':'— Vælg barn —','editor.child_hint':'Ingen børn fundet endnu – skriv navnet manuelt.',
			'editor.developer_mode':'Developer Mode',
			'editor.developer_mode_help':'Viser debug-kontroller som manuel forfaldsmarkering',
			'editor.enable_points':'Point',
			'editor.enable_points_help':'Vis point, pointshop og point-handlinger',
			'editor.completion_sound':'Completion Sound',
			'editor.completion_sound_help':'Gemmes som /local/chores4kids/completion.<ext> og bruges på tværs af dashboards',
			'editor.delete_sound':'Slet lydfil',
			'editor.delete_sound_confirm':'Slet den uploadede completion-lydfil?',
			'editor.delete_sound_failed':'Kunne ikke slette lydfilen',
			'editor.confetti':'Konfetti',
			'editor.confetti_help':'Vis konfetti-animation ved færdiggørelse',
			'editor.notify_target':'Notifikation ved færdig',
			'editor.notify_target_help':'Send en push-notifikation når et barn markerer en opgave som færdig.',
			'editor.notify_target_none':'Tilføj person',
			'editor.notify_toggle_complete':'Notifikation ved færdig opgave',
			'editor.notify_toggle_shop':'Notifikation ved køb i shoppen',
			'editor.notify_toggle_shop_image':'Vis billede i shop-notifikation',
			'section.notifications':'Notifikationer',
			'editor.colors':'Farver',
			'editor.color_field_bg':'Baggrund',
			'editor.color_field_text':'Tekst',
			'editor.color_group_start':'Start opgave knap',
			'editor.color_group_complete':'Opgave klaret knap',
			'editor.color_group_kid_points':'Børnenes samlede point',
			'editor.color_group_task_points':'Opgavepoint',
			'editor.color_start_bg':'Start opgave (knap – baggrund)',
			'editor.color_start_text':'Start opgave (knap – tekst)',
			'editor.color_complete_bg':'Opgave klaret (knap – baggrund)',
			'editor.color_complete_text':'Opgave klaret (knap – tekst)',
			'editor.color_kid_points_bg':'Børnenes samlede point (baggrund)',
			'editor.color_kid_points_text':'Børnenes samlede point (tekst)',
			'editor.color_task_points_bg':'Opgavepoint (baggrund)',
			'editor.color_task_points_text':'Opgavepoint (tekst)',
			'editor.color_empty_default':'Tom = standard'
		},
			sv: {
		'delivery.required': 'Kräver utlämning', 'delivery.pending': 'Väntar på utlämning', 'delivery.mark': 'Markera som utlämnad', 'delivery.done': 'Utlämnad',
		'shop.lock_setting': 'Lås butiken tills uppgifterna är klara',
		'shop.approval_setting': 'Kräv förälders godkännande',
		'shop.exempt': 'Undantagna kategorier',
		'editor.task_counts': 'Visa antal uppgifter på barnkort',
		'status.tasks_left': 'Uppgifter kvar',
		'status.overdue_count': 'Försenade uppgifter',
		'status.shop_locked': 'Butiken är låst',
		'task.due_time': 'Tid för deadline (valfritt)',
		'shop.visible_to': 'Visas för', 'shop.all_children': 'Alla barn',
		'penalty.enable': 'Dra av poäng vid missad tidsfrist', 'status.deadline_missed': 'Tidsfristen passerad',
		'editor.sections': 'Avsnitt på det här kortet',
		'history.title': 'Aktivitetshistorik',
		'history.from': 'Från',
		'history.through': 'Till och med',
		'history.empty': 'Inga slutförda uppgifter under perioden.',
		'history.error': 'Kunde inte hämta historiken.',
		'history.refresh': 'Uppdatera',
		'history.loading': 'Hämtar…',
		'editor.unit_name': 'Namn på belöningsenheten',
		'editor.task_columns': 'Uppgiftskolumner',
		'editor.columns_auto': 'Automatiskt',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Tidig bonus ({unit})',
		'ph.time_bonus_points.custom': 'Tidsbonus ({unit})',
		'btn.add_points.custom': 'Lägg till {unit}',
		'btn.reset_points.custom': 'Nollställ {unit}',
		'points.title.custom': 'Lägg till {unit} för {name}',
		'err.points_required.custom': 'Ange ett belopp i {unit}',
		'err.points_number.custom': 'Ange ett tal för {unit}',
		'err.points_positive.custom': 'Ange minst 0 {unit}',
		'shop.title.custom': 'Butik för {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} om klart senast {date}',
		'editor.enable_points_help.custom': 'Visa saldo, butik och åtgärder för {unit}',
		'editor.color_group_kid_points.custom': 'Totalt saldo ({unit})',
		'editor.color_group_task_points.custom': 'Uppgiftsbelöning ({unit})',
		'icon.custom': 'Anpassad',
		'icon.recent': 'Senaste',
		'icon.all': 'Alla',
		'icon.custom_title': 'Välj anpassad ikon',
		'icon.custom_search': 'Sök på engelska (t.ex. home, car, star, heart)',
		'icon.none_found': 'Inga ikoner hittades för “{q}”',
		'icon.try': 'Prova: home, car, star, heart, light, door',
		'icon.more': 'Scrolla ned för att se fler',
		'icon.showing': 'Visar {shown} av {total} ikoner',
		'icon.selected': 'Vald ikon',
		'icon.id': 'Ikon-ID',
		'icon.name': 'Namnge din ikon',
		'icon.name_ph': 't.ex. Mitt hem, Favoritstjärna',
		'icon.saved': 'Sparade ikoner',
		'icon.edit_hint': 'Redigerar ikon',
		'icon.duplicate': 'Ikonen är redan sparad. Välj en annan eller redigera den sparade ikonen.',
		'icon.save_failed': 'Ikonen kunde inte sparas',
		'alert.bonus_failed': 'Bonusuppgiften kunde inte markeras som klar: {error}',
		'alert.approve_failed': 'Uppgiften kunde inte godkännas: {error}',
		'icon.library': 'Uppgiftsikoner', 'icon.upload_failed': 'Uppladdningen misslyckades',
		'ui.multiple_per_day': 'Kan utföras flera gånger om dagen',
		'editor.language_name': 'Svenska', 'editor.language': 'Språk', 'editor.language_auto': 'Identifiera automatiskt',
			'overview.title': 'Tilldelade uppgifter', 'overview.show_all': 'Visa alla ({pending} väntar)', 'overview.none': 'Inga uppgifter ännu.',
			'card.admin_title': 'Chores4Kids – Förälder', 'input.new_child_name': 'Nytt barn — namn', 'btn.add_child': 'Lägg till barn',
			'input.new_category_name':'Ny kategori — namn','btn.add_category':'Lägg till kategori','section.categories':'Kategorier','th.categories':'Kategorier','ph.categories':'Kategorier','select.categories':'Välj kategorier',
			'section.children': 'Barn', 'th.name':'Namn','th.points':'Poäng','th.pending':'Väntar','th.actions':'Åtgärder','th.status':'Status','th.assign':'Tilldelad till','th.completed':'Slutförd',
			'btn.rename':'Byt namn','btn.delete':'Ta bort', 'section.new_task':'Ny uppgift', 'ph.title':'Titel','ph.points':'Poäng','ph.description':'Beskrivning (valfritt)',
			'ph.bonus_title':'Bonusuppgiftens titel', 'ph.bonus_points':'Bonuspoäng',
			'ph.due':'Deadline (datum)',
			'ph.early_bonus_days':'Bonusdagar i förväg',
			'ph.early_bonus_points':'Bonuspoäng',
			'ui.early_bonus_enabled':'Aktivera tidig bonus',
			'warn.repeat_overrides_due':'Upprepa är aktiverat, så deadlinen baseras på valda veckodagar istället för detta datum.',
			'select.assign_child':'Tilldela barn', 'ph.icon':'Ikon (mdi:...)', 'icon.choose':'Välj ikon','icon.clear':'Rensa ikon','icon.none':'Ingen','icon.search':'Sök ikon',
			'btn.create_task':'Skapa uppgift','btn.update_task':'Uppdatera uppgift','btn.edit':'Redigera','editor.loaded_task':'Redigerar befintlig uppgift',
			'section.unassigned':'Otilldelade uppgifter','btn.assign':'Tilldela','section.tasks_per_child':'Uppgifter per barn',
			'btn.start':'Starta','btn.undo': 'Ångra', 'confirm.undo_approval': 'Ångra “{title}” för {name}? Uppgiften hamnar på listan igen och intjänade poäng dras av.', 'undo_approval.failed': 'Uppgiften kunde inte ångras',
		'btn.back':'Tilldela igen','btn.awaiting':'Väntar','btn.approve':'Godkänn','btn.approve_bonus':'Godkänn bonus','btn.approve_all':'Godkänn alla','btn.approve_partial':'Delvis godkänn','lbl.approved':'Godkänd',
			'section.scoreboard':'Poängtavla', 'confirm.delete_child':'Ta bort {name}?','confirm.delete_task':'Ta bort uppgift?', 'alert.choose_child_first':'Välj ett barn först',
			'ui.toggle_off_on':'Av/På', 'ui.persist_until_done':'Flytta ofärdig uppgift till nästa dag', 'ui.persist_help':'Ofärdig uppgift flyttas automatiskt till nästa dag', 'ui.quick_complete':'Klar med ett tryck', 'ui.skip_approval':'Hoppa över föräldragodkännande', 'ui.bonus_task':'Aktivera bonusuppgift',
			'section.tasks':'Uppgifter', 'form.save':'Spara','form.add':'Lägg till','form.cancel':'Avbryt','form.close':'Stäng','form.clear':'Rensa',
			'repeat.label':'Upprepa','repeat.auto_assign':'Auto-tilldela (upprepa)','repeat.save':'Spara plan',
			'schedule.weekly_day': 'Veckodag',
			'repeat.days.mon':'Mån','repeat.days.tue':'Tis','repeat.days.wed':'Ons','repeat.days.thu':'Tor','repeat.days.fri':'Fre','repeat.days.sat':'Lör','repeat.days.sun':'Sön',
			'assign.disabled_auto':'Inaktiverad: auto-tilldelning (upprepning) är aktiv', 'assign.auto_to':'Auto-tilldelad till {names}',
			'btn.add_points':'Lägg till poäng','btn.reset_points':'Återställ poäng', 'points.title':'Lägg till poäng till {name}','points.quick':'Snabbtillägg','points.remove':'Snabb borttagning','points.custom':'Anpassat antal',
			'err.title_required':'Titel krävs','err.points_required':'Poäng krävs','err.points_number':'Poäng måste vara ett tal','err.points_positive':'Poängen måste vara 0 eller mer',
			'status.assigned':'Tilldelad','status.in_progress':'Pågår','status.awaiting_approval':'Väntar på godkännande','status.approved':'Godkänd','status.rejected':'Avvisad','status.unassigned':'Ej tilldelad','status.taken':'Tagen',
			'shop.title':'Shop','shop.open':'Öppna shop','shop.item':'Vara','shop.price':'Pris','shop.icon':'Ikon','shop.image':'Bild','shop.upload':'Ladda upp bild','shop.add_item':'Lägg till vara','shop.history':'Köphistorik','shop.child':'Barn','shop.when':'Tidpunkt','shop.date':'Datum','shop.time':'Tid','shop.active':'Aktiv','shop.buy':'Köp','shop.bought':'Köpt','shop.clear_history':'Rensa historik','confirm.clear_history':'Rensa all köphistorik?',
			'shop.advanced':'Avancerade åtgärder','shop.entity':'Enhet','shop.operation':'Åtgärd','shop.add_action':'Lägg till åtgärd','shop.add_delay':'Lägg till fördröjning','shop.steps':'Steg','shop.seconds':'Sekunder','shop.minutes':'Minuter','shop.hours':'Timmar','shop.delay':'Fördröjning',
			'ui.confirm_done': 'Be barnet bekräfta när uppgiften är klar',
			'complete.question': 'Är du klar med uppgiften?', 'complete.yes': 'Ja, klar', 'complete.no': 'Inte än',
			'task.reorder': 'Dra för att ändra ordningen',
			'sort.configure':'Sortering','sort.title':'Välj ordning','sort.categories_order':'Ordning för kategorier','sort.none':'Ingen kategori','sort.save':'Spara','sort.reset':'Återställ',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Barn hittades inte. Kontrollera namnet i kortets konfiguration.','msg.no_tasks':'Inga uppgifter just nu.', 'btn.done':'Klar','btn.start_task':'Starta uppgift','btn.complete_task':'Uppgift klar','btn.task_done':'Uppgift klar','btn.complete_bonus':'Slutför bonus','lbl.awaiting':'Väntar på godkännande','lbl.bonus':'Bonusuppgift','lbl.bonus_locked':'Slutför huvuduppgiften först','lbl.taken_by':'Uppgiften är tagen av {name}','lbl.points':'poäng',
			'section.daily_tasks':'Idag',
			'section.weekly_tasks':'Veckouppgifter',
			'lbl.deadline':'Deadline: {date}',
			'lbl.early_bonus_by':'+{points} bonuspoäng om klart {date} eller tidigare',
			// Editor UI
			'editor.mode':'Läge','editor.mode_admin':'Förälder','editor.mode_kid':'Barn','editor.mode_overview':'Senaste uppgifter',
			'editor.child_label':'Barn','editor.child_placeholder':'Barnets namn','editor.child_select_prompt':'— Välj barn —','editor.child_hint':'Inga barn hittades ännu – skriv namnet manuellt.',
			'editor.developer_mode':'Utvecklarläge',
			'editor.developer_mode_help':'Visar debug-kontroller som manuell förseningsmarkering',
			'editor.completion_sound':'Klar-ljud',
			'editor.completion_sound_help':'Sparas som /local/chores4kids/completion.<ext> och används på alla dashboards',
			'editor.notify_target':'Notifikation vid slutförande',
			'editor.notify_target_help':'Skicka en push-notis när ett barn markerar en uppgift som klar.',
			'editor.notify_target_none':'Lägg till person',
			'editor.notify_toggle_complete':'Notis vid slutförd uppgift',
			'editor.notify_toggle_shop':'Notis vid köp i shoppen',
			'editor.notify_toggle_shop_image':'Visa bild i shop-notis',
			'section.notifications':'Notiser',
			'editor.colors':'Färger',
			'editor.color_field_bg':'Bakgrund',
			'editor.color_field_text':'Text',
			'editor.color_group_start':'Starta uppgift-knapp',
			'editor.color_group_complete':'Uppgift klar-knapp',
			'editor.color_group_kid_points':'Barnens totalpoäng',
			'editor.color_group_task_points':'Uppgiftspoäng',
			'editor.color_start_bg':'Starta uppgift-knapp (bakgrund)',
			'editor.color_start_text':'Starta uppgift-knapp (text)',
			'editor.color_complete_bg':'Uppgift klar-knapp (bakgrund)',
			'editor.color_complete_text':'Uppgift klar-knapp (text)',
			'editor.color_kid_points_bg':'Barnens totalpoäng (bakgrund)',
			'editor.color_kid_points_text':'Barnens totalpoäng (text)',
			'editor.color_task_points_bg':'Uppgiftspoäng (bakgrund)',
			'editor.color_task_points_text':'Uppgiftspoäng (text)',
			'editor.color_empty_default':'Tomt = standard'
		},
			nb: {
		'delivery.required': 'Krever utlevering', 'delivery.pending': 'Venter på utlevering', 'delivery.mark': 'Merk som utlevert', 'delivery.done': 'Utlevert',
		'shop.lock_setting': 'Lås butikken til oppgavene er ferdige',
		'shop.approval_setting': 'Krev godkjenning fra forelder',
		'shop.exempt': 'Unntatte kategorier',
		'editor.task_counts': 'Vis oppgavetellere på barnekort',
		'status.tasks_left': 'Oppgaver igjen',
		'status.overdue_count': 'Forsinkede oppgaver',
		'status.shop_locked': 'Butikken er låst',
		'task.due_time': 'Klokkeslett for frist (valgfritt)',
		'shop.visible_to': 'Vises for', 'shop.all_children': 'Alle barn',
		'penalty.enable': 'Trekk poeng ved overskredet frist', 'status.deadline_missed': 'Fristen er overskredet',
		'editor.sections': 'Seksjoner på dette kortet',
		'history.title': 'Aktivitetshistorikk',
		'history.from': 'Fra',
		'history.through': 'Til og med',
		'history.empty': 'Ingen fullførte oppgaver i perioden.',
		'history.error': 'Kunne ikke hente historikken.',
		'history.refresh': 'Oppdater',
		'history.loading': 'Laster…',
		'editor.unit_name': 'Navn på belønningsenhet',
		'editor.task_columns': 'Oppgavekolonner',
		'editor.columns_auto': 'Automatisk',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Tidlig bonus ({unit})',
		'ph.time_bonus_points.custom': 'Tidsbonus ({unit})',
		'btn.add_points.custom': 'Legg til {unit}',
		'btn.reset_points.custom': 'Nullstill {unit}',
		'points.title.custom': 'Legg til {unit} for {name}',
		'err.points_required.custom': 'Oppgi et beløp i {unit}',
		'err.points_number.custom': 'Oppgi et tall for {unit}',
		'err.points_positive.custom': 'Oppgi minst 0 {unit}',
		'shop.title.custom': 'Butikk for {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} hvis ferdig innen {date}',
		'editor.enable_points_help.custom': 'Vis saldo, butikk og handlinger for {unit}',
		'editor.color_group_kid_points.custom': 'Samlet saldo ({unit})',
		'editor.color_group_task_points.custom': 'Oppgavebelønning ({unit})',
		'icon.custom': 'Tilpasset',
		'icon.recent': 'Nylige',
		'icon.all': 'Alle',
		'icon.custom_title': 'Velg tilpasset ikon',
		'icon.custom_search': 'Søk på engelsk (f.eks. home, car, star, heart)',
		'icon.none_found': 'Fant ingen ikoner for “{q}”',
		'icon.try': 'Prøv: home, car, star, heart, light, door',
		'icon.more': 'Rull ned for å se flere',
		'icon.showing': 'Viser {shown} av {total} ikoner',
		'icon.selected': 'Valgt ikon',
		'icon.id': 'Ikon-ID',
		'icon.name': 'Gi ikonet et navn',
		'icon.name_ph': 'f.eks. Mitt hjem, Favorittstjerne',
		'icon.saved': 'Lagrede ikoner',
		'icon.edit_hint': 'Redigerer ikon',
		'icon.duplicate': 'Ikonet er allerede lagret. Velg et annet eller rediger det lagrede ikonet.',
		'icon.save_failed': 'Ikonet kunne ikke lagres',
		'alert.bonus_failed': 'Kunne ikke markere bonusoppgaven som ferdig: {error}',
		'alert.approve_failed': 'Kunne ikke godkjenne oppgaven: {error}',
		'icon.library': 'Oppgaveikoner', 'icon.upload_failed': 'Opplastingen mislyktes',
		'ui.multiple_per_day': 'Kan utføres flere ganger om dagen',
		'editor.language_name': 'Norsk bokmål', 'editor.language': 'Språk', 'editor.language_auto': 'Oppdag automatisk',
				'overview.title':'Tildelte oppgaver','overview.show_all':'Vis alle ({pending} venter)','overview.none':'Ingen oppgaver ennå.',
			'card.admin_title':'Chores4Kids – Forelder','input.new_child_name':'Nytt barn — navn','btn.add_child':'Legg til barn',
				'input.new_category_name':'Ny kategori — navn','btn.add_category':'Legg til kategori','section.categories':'Kategorier','th.categories':'Kategorier','ph.categories':'Kategorier','select.categories':'Velg kategorier',
			'section.children':'Barn','th.name':'Navn','th.points':'Poeng','th.pending':'Ventende','th.actions':'Handlinger','th.status':'Status','th.assign':'Tildelt til','th.completed':'Fullført',
			'btn.rename':'Gi nytt navn','btn.delete':'Slett','section.new_task':'Ny oppgave','ph.title':'Tittel','ph.points':'Poeng','ph.description':'Beskrivelse (valgfritt)',
			'ph.bonus_title':'Bonusoppgave tittel', 'ph.bonus_points':'Bonuspoeng',
			'ph.due':'Frist (dato)',
			'ph.early_bonus_days':'Bonusdager før',
			'ph.early_bonus_points':'Bonuspoeng',
			'ui.early_bonus_enabled':'Aktiver tidlig bonus',
			'warn.repeat_overrides_due':'Gjentakelse er aktiv, så fristen beregnes ut fra de valgte ukedagene i stedet for denne datoen.',
			'select.assign_child':'Tildel barn', 'ph.icon':'Ikon (mdi:...)','icon.choose':'Velg ikon','icon.clear':'Fjern ikon','icon.none':'Ingen','icon.search':'Søk ikon',
			'btn.create_task':'Opprett oppgave','btn.update_task':'Oppdater oppgave','btn.edit':'Rediger','editor.loaded_task':'Redigerer eksisterende oppgave',
			'section.unassigned':'Ikke tildelte oppgaver','btn.assign':'Tildel','section.tasks_per_child':'Oppgaver per barn',
			'btn.start':'Start','btn.undo': 'Angre', 'confirm.undo_approval': 'Angre “{title}” for {name}? Oppgaven kommer tilbake på listen, og opptjente poeng trekkes fra.', 'undo_approval.failed': 'Oppgaven kunne ikke angres',
		'btn.back':'Tildel på nytt','btn.awaiting':'Avventer','btn.approve':'Godkjenn','btn.approve_bonus':'Godkjenn bonus','btn.approve_all':'Godkjenn alle','btn.approve_partial':'Delvis godkjenn','lbl.approved':'Godkjent',
			'section.scoreboard':'Poengtavle','confirm.delete_child':'Slette {name}?','confirm.delete_task':'Slette oppgave?','alert.choose_child_first':'Velg et barn først',
			'ui.toggle_off_on':'Av/På', 'ui.persist_until_done':'Flytt uferdig oppgave til neste dag', 'ui.persist_help':'Uferdig oppgave flyttes automatisk til neste dag', 'ui.quick_complete':'Ferdig med ett trykk', 'ui.skip_approval':'Hopp over foreldregodkjenning', 'ui.bonus_task':'Aktiver bonusoppgave',
			'section.tasks':'Oppgaver','form.save':'Lagre','form.add':'Legg til','form.cancel':'Avbryt','form.close':'Lukk','form.clear':'Tøm',
			'repeat.label':'Gjentakelse','repeat.auto_assign':'Auto-tildel (gjentakelse)','repeat.save':'Lagre plan',
			'schedule.weekly_day': 'Ukedag',
			'repeat.days.mon':'Man','repeat.days.tue':'Tir','repeat.days.wed':'Ons','repeat.days.thu':'Tor','repeat.days.fri':'Fre','repeat.days.sat':'Lør','repeat.days.sun':'Søn',
			'assign.disabled_auto':'Deaktivert: auto-tildeling (gjentakelse) er aktiv', 'assign.auto_to':'Auto-tildelt til {names}',
			'btn.add_points':'Legg til poeng','btn.reset_points':'Nullstill poeng', 'points.title':'Legg til poeng til {name}','points.quick':'Hurtig legg til','points.remove':'Hurtig trekk fra','points.custom':'Valgfritt antall',
			'err.title_required':'Tittel er påkrevd','err.points_required':'Poeng må fylles ut','err.points_number':'Poeng må være et tall','err.points_positive':'Poeng må være 0 eller mer',
			'status.assigned':'Tildelt','status.in_progress':'Pågår','status.awaiting_approval':'Avventer godkjenning','status.approved':'Godkjent','status.rejected':'Avvist','status.unassigned':'Ikke tildelt','status.taken':'Tatt',
			'shop.title':'Butikk','shop.open':'Åpne butikk','shop.item':'Vare','shop.price':'Pris','shop.icon':'Ikon','shop.image':'Bilde','shop.upload':'Last opp bilde','shop.add_item':'Legg til vare','shop.history':'Kjøpshistorikk','shop.child':'Barn','shop.when':'Tidspunkt','shop.date':'Dato','shop.time':'Tidspunkt','shop.active':'Aktiv','shop.buy':'Kjøp','shop.bought':'Kjøpt','shop.clear_history':'Rydd historikk','confirm.clear_history':'Rydd hele kjøpshistorikken?',
			'shop.advanced':'Avanserte handlinger','shop.entity':'Enhet','shop.operation':'Handling','shop.add_action':'Legg til handling','shop.add_delay':'Legg til forsinkelse','shop.steps':'Steg','shop.seconds':'Sekunder','shop.minutes':'Minutter','shop.hours':'Timer','shop.delay':'Forsinkelse',
			'ui.confirm_done': 'Be barnet bekrefte når oppgaven er ferdig',
			'complete.question': 'Er du ferdig med oppgaven?', 'complete.yes': 'Ja, ferdig', 'complete.no': 'Ikke ennå',
			'task.reorder': 'Dra for å endre rekkefølgen',
			'sort.configure':'Sortering','sort.title':'Velg rekkefølge','sort.categories_order':'Rekkefølge for kategorier','sort.none':'Ingen kategori','sort.save':'Lagre','sort.reset':'Nullstill',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Barn ikke funnet. Sjekk navnet i kortkonfigurasjonen.','msg.no_tasks':'Ingen oppgaver nå.', 'btn.done':'Ferdig','btn.start_task':'Start oppgave','btn.complete_task':'Oppgave klar','btn.task_done':'Oppgave ferdig','btn.complete_bonus':'Fullfør bonus','lbl.awaiting':'Venter på godkjenning','lbl.bonus':'Bonusoppgave','lbl.bonus_locked':'Fullfør hovedoppgaven først','lbl.taken_by':'Oppgave tatt av {name}','lbl.points':'poeng',
			'section.daily_tasks':'I dag',
			'section.weekly_tasks':'Ukens oppgaver',
			'lbl.deadline':'Frist: {date}',
			'lbl.early_bonus_by':'+{points} bonuspoeng hvis gjort {date} eller før',
			// Editor UI
			'editor.mode':'Modus','editor.mode_admin':'Forelder','editor.mode_kid':'Barn','editor.mode_overview':'Siste oppgaver',
			'editor.child_label':'Barn','editor.child_placeholder':'Barnets navn','editor.child_select_prompt':'— Velg barn —','editor.child_hint':'Ingen barn funnet ennå – skriv inn navnet manuelt.',
			'editor.developer_mode':'Utviklermodus',
			'editor.developer_mode_help':'Viser debug-kontroller som manuell forfallsmarkering',
			'editor.completion_sound':'Fullføringslyd',
			'editor.completion_sound_help':'Lagres som /local/chores4kids/completion.<ext> og brukes på tvers av dashboards',
			'editor.notify_target':'Varsling ved fullføring',
			'editor.notify_target_help':'Send en push-varsling når et barn markerer en oppgave som ferdig.',
			'editor.notify_target_none':'Legg til person',
			'editor.notify_toggle_complete':'Varsling ved fullført oppgave',
			'editor.notify_toggle_shop':'Varsling ved kjøp i butikken',
			'editor.notify_toggle_shop_image':'Vis bilde i butikkvarsling',
			'section.notifications':'Varsler',
			'editor.colors':'Farger',
			'editor.color_field_bg':'Bakgrunn',
			'editor.color_field_text':'Tekst',
			'editor.color_group_start':'Start oppgave-knapp',
			'editor.color_group_complete':'Oppgave klar-knapp',
			'editor.color_group_kid_points':'Barnas totalpoeng',
			'editor.color_group_task_points':'Oppgavepoeng',
			'editor.color_start_bg':'Start oppgave-knapp (bakgrunn)',
			'editor.color_start_text':'Start oppgave-knapp (tekst)',
			'editor.color_complete_bg':'Oppgave klar-knapp (bakgrunn)',
			'editor.color_complete_text':'Oppgave klar-knapp (tekst)',
			'editor.color_kid_points_bg':'Barnas totalpoeng (bakgrunn)',
			'editor.color_kid_points_text':'Barnas totalpoeng (tekst)',
			'editor.color_task_points_bg':'Oppgavepoeng (bakgrunn)',
			'editor.color_task_points_text':'Oppgavepoeng (tekst)',
			'editor.color_empty_default':'Tom = standard'
		},
			de: {
		'delivery.required': 'Übergabe erforderlich', 'delivery.pending': 'Ausstehende Übergaben', 'delivery.mark': 'Als übergeben markieren', 'delivery.done': 'Übergeben',
		'shop.lock_setting': 'Shop sperren, bis alle Aufgaben erledigt sind',
		'shop.approval_setting': 'Freigabe durch Eltern erforderlich',
		'shop.exempt': 'Ausgenommene Kategorien',
		'editor.task_counts': 'Aufgabenzähler auf Kinderkarten anzeigen',
		'status.tasks_left': 'Offene Aufgaben',
		'status.overdue_count': 'Überfällige Aufgaben',
		'status.shop_locked': 'Shop gesperrt',
		'task.due_time': 'Fällige Uhrzeit (optional)',
		'shop.visible_to': 'Sichtbar für', 'shop.all_children': 'Alle Kinder',
		'penalty.enable': 'Bei verpasster Frist Punkte abziehen', 'status.deadline_missed': 'Frist verpasst',
		'editor.sections': 'Abschnitte auf dieser Karte',
		'history.title': 'Aktivitätsverlauf',
		'history.from': 'Von',
		'history.through': 'Bis einschließlich',
		'history.empty': 'Keine erledigten Aufgaben in diesem Zeitraum.',
		'history.error': 'Verlauf konnte nicht geladen werden.',
		'history.refresh': 'Aktualisieren',
		'history.loading': 'Lädt…',
		'editor.unit_name': 'Name der Belohnungseinheit',
		'editor.task_columns': 'Aufgabenspalten',
		'editor.columns_auto': 'Automatisch',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Frühbonus ({unit})',
		'ph.time_bonus_points.custom': 'Zeitbonus ({unit})',
		'btn.add_points.custom': '{unit} hinzufügen',
		'btn.reset_points.custom': '{unit} zurücksetzen',
		'points.title.custom': '{unit} für {name} hinzufügen',
		'err.points_required.custom': 'Betrag in {unit} eingeben',
		'err.points_number.custom': 'Zahl für {unit} eingeben',
		'err.points_positive.custom': 'Mindestens 0 {unit} eingeben',
		'shop.title.custom': 'Shop für {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} bei Abschluss bis {date}',
		'editor.enable_points_help.custom': 'Guthaben, Shop und Aktionen für {unit} anzeigen',
		'editor.color_group_kid_points.custom': 'Gesamtguthaben ({unit})',
		'editor.color_group_task_points.custom': 'Aufgabenbelohnung ({unit})',
		'icon.custom': 'Eigene',
		'icon.recent': 'Zuletzt verwendet',
		'icon.all': 'Alle',
		'icon.custom_title': 'Eigenes Symbol wählen',
		'icon.custom_search': 'Auf Englisch suchen (z. B. home, car, star, heart)',
		'icon.none_found': 'Keine Symbole für „{q}“ gefunden',
		'icon.try': 'Versuche: home, car, star, heart, light, door',
		'icon.more': 'Nach unten scrollen, um mehr zu sehen',
		'icon.showing': '{shown} von {total} Symbolen',
		'icon.selected': 'Ausgewähltes Symbol',
		'icon.id': 'Symbol-ID',
		'icon.name': 'Symbol benennen',
		'icon.name_ph': 'z. B. Mein Zuhause, Lieblingsstern',
		'icon.saved': 'Gespeicherte Symbole',
		'icon.edit_hint': 'Symbol bearbeiten',
		'icon.duplicate': 'Dieses Symbol ist bereits gespeichert. Wähle ein anderes oder bearbeite das gespeicherte Symbol.',
		'icon.save_failed': 'Das Symbol konnte nicht gespeichert werden',
		'alert.bonus_failed': 'Die Bonusaufgabe konnte nicht als erledigt markiert werden: {error}',
		'alert.approve_failed': 'Die Aufgabe konnte nicht bestätigt werden: {error}',
		'icon.library': 'Aufgabensymbole', 'icon.upload_failed': 'Hochladen fehlgeschlagen',
		'ui.multiple_per_day': 'Mehrmals täglich erledigen',
		'editor.language_name': 'Deutsch', 'editor.language': 'Sprache', 'editor.language_auto': 'Automatisch erkennen',
				'overview.title':'Zugewiesene Aufgaben','overview.show_all':'Alle anzeigen ({pending} ausstehend)','overview.none':'Noch keine Aufgaben.',
			'card.admin_title':'Chores4Kids – Eltern','input.new_child_name':'Neues Kind — Name','btn.add_child':'Kind hinzufügen',
				'input.new_category_name':'Neue Kategorie — Name','btn.add_category':'Kategorie hinzufügen','section.categories':'Kategorien','th.categories':'Kategorien','ph.categories':'Kategorien','select.categories':'Kategorien wählen',
			'section.children':'Kinder', 'th.name':'Name','th.points':'Punkte','th.pending':'Ausstehend','th.actions':'Aktionen','th.status':'Status','th.assign':'Zugewiesen an','th.completed':'Erledigt',
			'btn.rename':'Umbenennen','btn.delete':'Löschen','section.new_task':'Neue Aufgabe','ph.title':'Titel','ph.points':'Punkte','ph.description':'Beschreibung (optional)',
			'ph.bonus_title':'Titel der Bonusaufgabe', 'ph.bonus_points':'Bonuspunkte',
			'ph.due':'Frist (Datum)',
			'ph.early_bonus_days':'Bonus-Tage vorher',
			'ph.early_bonus_points':'Bonuspunkte',
			'ui.early_bonus_enabled':'Frühbonus aktivieren',
			'warn.repeat_overrides_due':'Wiederholung ist aktiv, daher basiert die Frist auf den ausgewählten Wochentagen statt auf diesem Datum.',
			'select.assign_child':'Kind zuweisen','ph.icon':'Symbol (mdi:...)','icon.choose':'Symbol wählen','icon.clear':'Symbol entfernen','icon.none':'Keins','icon.search':'Symbol suchen',
			'btn.create_task':'Aufgabe erstellen','btn.update_task':'Aufgabe aktualisieren','btn.edit':'Bearbeiten','editor.loaded_task':'Vorhandene Aufgabe bearbeiten',
			'section.unassigned':'Nicht zugewiesene Aufgaben','btn.assign':'Zuweisen','section.tasks_per_child':'Aufgaben pro Kind',
			'btn.start':'Starten','btn.undo': 'Rückgängig', 'confirm.undo_approval': '„{title}“ für {name} rückgängig machen? Die Aufgabe kommt zurück auf die Liste und die verdienten Punkte werden abgezogen.', 'undo_approval.failed': 'Die Aufgabe konnte nicht rückgängig gemacht werden',
		'btn.back':'Neu zuweisen','btn.awaiting':'Wartet','btn.approve':'Genehmigen','btn.approve_bonus':'Bonus genehmigen','btn.approve_all':'Alle genehmigen','btn.approve_partial':'Teilweise genehmigen','lbl.approved':'Genehmigt',
			'section.scoreboard':'Bestenliste','confirm.delete_child':'{name} löschen?','confirm.delete_task':'Aufgabe löschen?','alert.choose_child_first':'Bitte zuerst ein Kind wählen',
			'ui.toggle_off_on':'Aus/An', 'ui.persist_until_done':'Unfertige Aufgabe auf den nächsten Tag verschieben', 'ui.persist_help':'Unfertige Aufgabe wird automatisch auf den nächsten Tag verschoben', 'ui.quick_complete':'Mit einem Tip erledigen', 'ui.skip_approval':'Elternbestätigung überspringen', 'ui.bonus_task':'Bonusaufgabe aktivieren',
			'section.tasks':'Aufgaben','form.save':'Speichern','form.add':'Hinzufügen','form.cancel':'Abbrechen','form.clear':'Leeren',
			'repeat.label':'Wiederholen','repeat.auto_assign':'Automatisch zuweisen (Wiederholung)','repeat.save':'Plan speichern',
			'schedule.weekly_day': 'Wochentag',
			'repeat.days.mon':'Mo','repeat.days.tue':'Di','repeat.days.wed':'Mi','repeat.days.thu':'Do','repeat.days.fri':'Fr','repeat.days.sat':'Sa','repeat.days.sun':'So',
			'assign.disabled_auto':'Deaktiviert: automatische Zuweisung (Wiederholung) aktiv', 'assign.auto_to':'Automatisch zugewiesen an {names}',
			'btn.add_points':'Punkte hinzufügen','btn.reset_points':'Punkte zurücksetzen','points.title':'Punkte hinzufügen für {name}','points.quick':'Schnell hinzufügen','points.remove':'Schnell abziehen','points.custom':'Eigene Anzahl',
			'err.title_required':'Titel ist erforderlich','err.points_required':'Punkte sind erforderlich','err.points_number':'Punkte müssen eine Zahl sein','err.points_positive':'Punkte müssen 0 oder mehr sein',
			'status.assigned':'Zugewiesen','status.in_progress':'In Arbeit','status.awaiting_approval':'Wartet auf Genehmigung','status.approved':'Genehmigt','status.rejected':'Abgelehnt','status.unassigned':'Nicht zugewiesen','status.taken':'Vergeben',
			'shop.title':'Shop','shop.open':'Shop öffnen','shop.item':'Artikel','shop.price':'Preis','shop.icon':'Symbol','shop.image':'Bild','shop.upload':'Bild hochladen','shop.add_item':'Artikel hinzufügen','shop.history':'Kaufhistorie','shop.child':'Kind','shop.when':'Zeitpunkt','shop.date':'Datum','shop.time':'Uhrzeit','shop.active':'Aktiv','shop.buy':'Kaufen','shop.bought':'Gekauft','shop.clear_history':'Historie löschen','confirm.clear_history':'Gesamte Kaufhistorie löschen?',
			'shop.advanced':'Erweiterte Aktionen','shop.entity':'Entität','shop.operation':'Aktion','shop.add_action':'Aktion hinzufügen','shop.add_delay':'Verzögerung hinzufügen','shop.steps':'Schritte','shop.seconds':'Sekunden','shop.minutes':'Minuten','shop.hours':'Stunden','shop.delay':'Verzögerung',
			'ui.confirm_done': 'Kind die Erledigung bestätigen lassen',
			'complete.question': 'Hast du diese Aufgabe erledigt?', 'complete.yes': 'Ja, erledigt', 'complete.no': 'Noch nicht',
			'task.reorder': 'Ziehen, um die Reihenfolge zu ändern',
			'sort.configure':'Sortierung','sort.title':'Reihenfolge wählen','sort.categories_order':'Reihenfolge der Kategorien','sort.none':'Keine Kategorie','sort.save':'Speichern','sort.reset':'Zurücksetzen',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Kind nicht gefunden. Prüfe den Namen in der Kartenkonfiguration.','msg.no_tasks':'Keine Aufgaben gerade.', 'btn.done':'Fertig','btn.start_task':'Aufgabe starten','btn.complete_task':'Aufgabe erledigt','btn.task_done':'Aufgabe erledigt','btn.complete_bonus':'Bonus abschließen','lbl.awaiting':'Wartet auf Genehmigung','lbl.bonus':'Bonusaufgabe','lbl.bonus_locked':'Zuerst Hauptaufgabe abschließen','lbl.taken_by':'Aufgabe übernommen von {name}','lbl.points':'Punkte',
			'section.daily_tasks':'Heute',
			'section.weekly_tasks':'Wöchentliche Aufgaben',
			'lbl.deadline':'Frist: {date}',
			'lbl.early_bonus_by':'+{points} Bonuspunkte, wenn erledigt am {date} oder früher',
			// Editor UI
			'editor.mode':'Modus','editor.mode_admin':'Eltern','editor.mode_kid':'Kind','editor.mode_overview':'Aktuelle Aufgaben',
			'editor.child_label':'Kind','editor.child_placeholder':'Name des Kindes','editor.child_select_prompt':'— Kind auswählen —','editor.child_hint':'Noch keine Kinder gefunden – Namen manuell eingeben.',
			'editor.developer_mode':'Entwicklermodus',
			'editor.developer_mode_help':'Zeigt Debug-Steuerungen wie manuelles Überfällig-Markieren',
			'editor.completion_sound':'Abschluss-Sound',
			'editor.completion_sound_help':'Wird als /local/chores4kids/completion.<ext> gespeichert und auf allen Dashboards verwendet',
			'editor.notify_target':'Abschlussbenachrichtigung',
			'editor.notify_target_help':'Sende eine Push-Benachrichtigung, wenn ein Kind eine Aufgabe als erledigt markiert.',
			'editor.notify_target_none':'Person hinzufügen',
			'editor.notify_toggle_complete':'Benachrichtigung bei Aufgabenabschluss',
			'editor.notify_toggle_shop':'Benachrichtigung bei Shop-Kauf',
			'editor.notify_toggle_shop_image':'Bild in Shop-Benachrichtigung anzeigen',
			'section.notifications':'Benachrichtigungen',
			'editor.colors':'Farben',
			'editor.color_field_bg':'Hintergrund',
			'editor.color_field_text':'Text',
			'editor.color_group_start':'"Aufgabe starten"-Button',
			'editor.color_group_complete':'"Aufgabe erledigt"-Button',
			'editor.color_group_kid_points':'Gesamtpunkte der Kinder',
			'editor.color_group_task_points':'Aufgabenpunkte',
			'editor.color_start_bg':'"Aufgabe starten"-Button (Hintergrund)',
			'editor.color_start_text':'"Aufgabe starten"-Button (Text)',
			'editor.color_complete_bg':'"Aufgabe erledigt"-Button (Hintergrund)',
			'editor.color_complete_text':'"Aufgabe erledigt"-Button (Text)',
			'editor.color_kid_points_bg':'Gesamtpunkte der Kinder (Hintergrund)',
			'editor.color_kid_points_text':'Gesamtpunkte der Kinder (Text)',
			'editor.color_task_points_bg':'Aufgabenpunkte (Hintergrund)',
			'editor.color_task_points_text':'Aufgabenpunkte (Text)',
			'editor.color_empty_default':'Leer = Standard'
		},
			es: {
		'delivery.required': 'Requiere entrega', 'delivery.pending': 'Pendiente de entrega', 'delivery.mark': 'Marcar como entregado', 'delivery.done': 'Entregado',
		'shop.lock_setting': 'Bloquear la tienda hasta completar las tareas',
		'shop.approval_setting': 'Requerir aprobación de los padres',
		'shop.exempt': 'Categorías exentas',
		'editor.task_counts': 'Mostrar contadores en las tarjetas infantiles',
		'status.tasks_left': 'Tareas pendientes',
		'status.overdue_count': 'Tareas atrasadas',
		'status.shop_locked': 'Tienda bloqueada',
		'task.due_time': 'Hora límite (opcional)',
		'shop.visible_to': 'Visible para', 'shop.all_children': 'Todos los niños',
		'penalty.enable': 'Restar puntos al vencer el plazo', 'status.deadline_missed': 'Plazo vencido',
		'editor.sections': 'Secciones de esta tarjeta',
		'history.title': 'Historial de actividad',
		'history.from': 'Desde',
		'history.through': 'Hasta',
		'history.empty': 'No hay tareas completadas en este periodo.',
		'history.error': 'No se pudo cargar el historial.',
		'history.refresh': 'Actualizar',
		'history.loading': 'Cargando…',
		'editor.unit_name': 'Nombre de la unidad de recompensa',
		'editor.task_columns': 'Columnas de tareas',
		'editor.columns_auto': 'Automático',
		'ph.bonus_points.custom': 'Bono ({unit})',
		'ph.early_bonus_points.custom': 'Bono anticipado ({unit})',
		'ph.time_bonus_points.custom': 'Bono por horario ({unit})',
		'btn.add_points.custom': 'Añadir {unit}',
		'btn.reset_points.custom': 'Restablecer {unit}',
		'points.title.custom': 'Añadir {unit} a {name}',
		'err.points_required.custom': 'Introduce una cantidad en {unit}',
		'err.points_number.custom': 'Introduce un número para {unit}',
		'err.points_positive.custom': 'Introduce al menos 0 {unit}',
		'shop.title.custom': 'Tienda de {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} si se completa hasta el {date}',
		'editor.enable_points_help.custom': 'Mostrar el saldo, la tienda y las acciones de {unit}',
		'editor.color_group_kid_points.custom': 'Saldo total ({unit})',
		'editor.color_group_task_points.custom': 'Recompensa por tarea ({unit})',
		'icon.custom': 'Personalizado',
		'icon.recent': 'Recientes',
		'icon.all': 'Todos',
		'icon.custom_title': 'Elegir icono personalizado',
		'icon.custom_search': 'Busca en inglés (p. ej. home, car, star, heart)',
		'icon.none_found': 'No se encontraron iconos para “{q}”',
		'icon.try': 'Prueba: home, car, star, heart, light, door',
		'icon.more': 'Desplázate hacia abajo para ver más',
		'icon.showing': 'Mostrando {shown} de {total} iconos',
		'icon.selected': 'Icono seleccionado',
		'icon.id': 'ID del icono',
		'icon.name': 'Ponle nombre al icono',
		'icon.name_ph': 'p. ej. Mi casa, Estrella favorita',
		'icon.saved': 'Iconos guardados',
		'icon.edit_hint': 'Editando icono',
		'icon.duplicate': 'Este icono ya está guardado. Elige otro o edita el que ya guardaste.',
		'icon.save_failed': 'No se pudo guardar el icono',
		'alert.bonus_failed': 'No se pudo marcar la tarea de bono como hecha: {error}',
		'alert.approve_failed': 'No se pudo aprobar la tarea: {error}',
		'icon.library': 'Iconos de tareas', 'icon.upload_failed': 'Error al subir',
		'ui.multiple_per_day': 'Permitir varias veces al día',
		'editor.language_name': 'Español', 'editor.language': 'Idioma', 'editor.language_auto': 'Detectar automáticamente',
				'overview.title':'Tareas asignadas','overview.show_all':'Ver todas ({pending} pendientes)','overview.none':'Aún no hay tareas.',
			'card.admin_title':'Chores4Kids – Padres','input.new_child_name':'Nuevo niño — nombre','btn.add_child':'Añadir niño',
				'input.new_category_name':'Nueva categoría — nombre','btn.add_category':'Añadir categoría','section.categories':'Categorías','th.categories':'Categorías','ph.categories':'Categorías','select.categories':'Seleccionar categorías',
			'section.children':'Niños','th.name':'Nombre','th.points':'Puntos','th.pending':'Pendiente','th.actions':'Acciones','th.status':'Estado','th.assign':'Asignado a','th.completed':'Completado',
			'btn.rename':'Renombrar','btn.delete':'Eliminar','section.new_task':'Nueva tarea','ph.title':'Título','ph.points':'Puntos','ph.description':'Descripción (opcional)',
			'ph.bonus_title':'Título de tarea de bono', 'ph.bonus_points':'Puntos de bono',
			'ph.due':'Fecha límite (fecha)',
			'ph.early_bonus_days':'Días de bono por anticipación',
			'ph.early_bonus_points':'Puntos de bono',
			'ui.early_bonus_enabled':'Activar bono por finalizar antes',
			'warn.repeat_overrides_due':'Repetir está habilitado, así que la fecha límite se basa en los días de la semana seleccionados en lugar de esta fecha.',
			'select.assign_child':'Asignar niño', 'ph.icon':'Icono (mdi:...)','icon.choose':'Elegir icono','icon.clear':'Quitar icono','icon.none':'Ninguno','icon.search':'Buscar icono',
			'btn.create_task':'Crear tarea','btn.update_task':'Actualizar tarea','btn.edit':'Editar','editor.loaded_task':'Editando tarea existente',
			'section.unassigned':'Tareas sin asignar','btn.assign':'Asignar','section.tasks_per_child':'Tareas por niño',
			'btn.start':'Iniciar','btn.undo': 'Deshacer', 'confirm.undo_approval': '¿Deshacer “{title}” de {name}? La tarea vuelve a la lista y se retiran los puntos ganados.', 'undo_approval.failed': 'No se pudo deshacer la tarea',
		'btn.back':'Reasignar','btn.awaiting':'En espera','btn.approve':'Aprobar','btn.approve_bonus':'Aprobar bono','btn.approve_all':'Aprobar todo','btn.approve_partial':'Aprobar parcial','lbl.approved':'Aprobada',
			'section.scoreboard':'Marcador','confirm.delete_child':'¿Eliminar a {name}?','confirm.delete_task':'¿Eliminar tarea?','alert.choose_child_first':'Elige un niño primero',
			'ui.toggle_off_on':'Apagado/Encendido', 'ui.persist_until_done':'Pasar tarea no terminada al día siguiente', 'ui.persist_help':'La tarea no terminada se moverá automáticamente al día siguiente', 'ui.quick_complete':'Completar con un toque', 'ui.skip_approval':'Omitir aprobación de padres', 'ui.bonus_task':'Activar tarea de bono',
			'section.tasks':'Tareas','form.save':'Guardar','form.add':'Añadir','form.cancel':'Cancelar','form.clear':'Borrar',
			'repeat.label':'Repetir','repeat.auto_assign':'Auto-asignar (repetir)','repeat.save':'Guardar plan',
			'schedule.weekly_day': 'Día de la semana',
			'repeat.days.mon':'Lun','repeat.days.tue':'Mar','repeat.days.wed':'Mié','repeat.days.thu':'Jue','repeat.days.fri':'Vie','repeat.days.sat':'Sáb','repeat.days.sun':'Dom',
			'assign.disabled_auto':'Deshabilitado: auto-asignación (repetición) activa', 'assign.auto_to':'Autoasignada a {names}',
			'btn.add_points':'Añadir puntos','btn.reset_points':'Reiniciar puntos','points.title':'Añadir puntos a {name}','points.quick':'Añadir rápido','points.remove':'Quitar rápido','points.custom':'Cantidad personalizada',
			'err.title_required':'El título es obligatorio','err.points_required':'Los puntos son obligatorios','err.points_number':'Los puntos deben ser un número','err.points_positive':'Los puntos deben ser 0 o más',
			'status.assigned':'Asignada','status.in_progress':'En curso','status.awaiting_approval':'En espera de aprobación','status.approved':'Aprobada','status.rejected':'Rechazada','status.unassigned':'Sin asignar','status.taken':'Tomada',
			'shop.title':'Tienda','shop.open':'Abrir tienda','shop.item':'Artículo','shop.price':'Precio','shop.icon':'Icono','shop.image':'Imagen','shop.upload':'Subir imagen','shop.add_item':'Añadir artículo','shop.history':'Historial de compras','shop.child':'Niño','shop.when':'Fecha y hora','shop.date':'Fecha','shop.time':'Hora','shop.active':'Activo','shop.buy':'Comprar','shop.bought':'Comprado','shop.clear_history':'Limpiar historial','confirm.clear_history':'¿Limpiar todo el historial de compras?',
			'shop.advanced':'Acciones avanzadas','shop.entity':'Entidad','shop.operation':'Operación','shop.add_action':'Añadir acción','shop.add_delay':'Añadir retraso','shop.steps':'Pasos','shop.seconds':'Segundos','shop.minutes':'Minutos','shop.hours':'Horas','shop.delay':'Retraso',
			'ui.confirm_done': 'Pedir al niño que confirme al terminar',
			'complete.question': '¿Has terminado esta tarea?', 'complete.yes': 'Sí, terminada', 'complete.no': 'Todavía no',
			'task.reorder': 'Arrastra para cambiar el orden',
			'sort.configure':'Ordenación','sort.title':'Elegir orden','sort.categories_order':'Orden de categorías','sort.none':'Sin categoría','sort.save':'Guardar','sort.reset':'Restablecer',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Niño no encontrado. Revisa el nombre en la configuración de la tarjeta.','msg.no_tasks':'No hay tareas por ahora.', 'btn.done':'Hecho','btn.start_task':'Iniciar tarea','btn.complete_task':'Tarea hecha','btn.task_done':'Tarea hecha','btn.complete_bonus':'Completar bono','lbl.awaiting':'En espera de aprobación','lbl.bonus':'Tarea de bono','lbl.bonus_locked':'Completa la tarea principal primero','lbl.taken_by':'Tarea tomada por {name}','lbl.points':'puntos',
			'section.daily_tasks':'Hoy',
			'section.weekly_tasks':'Tareas semanales',
			'lbl.deadline':'Fecha límite: {date}',
			'lbl.early_bonus_by':'+{points} puntos de bono si se completa el {date} o antes',
			// Editor UI
			'editor.mode':'Modo','editor.mode_admin':'Padres','editor.mode_kid':'Niño','editor.mode_overview':'Tareas recientes',
			'editor.child_label':'Niño','editor.child_placeholder':'Nombre del niño','editor.child_select_prompt':'— Seleccionar niño —','editor.child_hint':'Aún no se encontraron niños — escribe el nombre manualmente.',
			'editor.developer_mode':'Modo desarrollador',
			'editor.developer_mode_help':'Muestra controles de depuración como marcar vencido manualmente',
			'editor.completion_sound':'Sonido de finalización',
			'editor.completion_sound_help':'Se guarda como /local/chores4kids/completion.<ext> y se usa en todos los paneles',
			'editor.notify_target':'Notificación de finalización',
			'editor.notify_target_help':'Enviar una notificación push cuando un niño marque una tarea como hecha.',
			'editor.notify_target_none':'Añadir persona',
			'editor.notify_toggle_complete':'Notificar al completar una tarea',
			'editor.notify_toggle_shop':'Notificar compra en la tienda',
			'editor.notify_toggle_shop_image':'Mostrar imagen en notificación de tienda',
			'section.notifications':'Notificaciones',
			'editor.colors':'Colores',
			'editor.color_field_bg':'Fondo',
			'editor.color_field_text':'Texto',
			'editor.color_group_start':'Botón "Empezar tarea"',
			'editor.color_group_complete':'Botón "Completar tarea"',
			'editor.color_group_kid_points':'Puntos totales de los niños',
			'editor.color_group_task_points':'Puntos de tarea',
			'editor.color_start_bg':'Botón "Empezar tarea" (fondo)',
			'editor.color_start_text':'Botón "Empezar tarea" (texto)',
			'editor.color_complete_bg':'Botón "Completar tarea" (fondo)',
			'editor.color_complete_text':'Botón "Completar tarea" (texto)',
			'editor.color_kid_points_bg':'Puntos totales de los niños (fondo)',
			'editor.color_kid_points_text':'Puntos totales de los niños (texto)',
			'editor.color_task_points_bg':'Puntos de tarea (fondo)',
			'editor.color_task_points_text':'Puntos de tarea (texto)',
			'editor.color_empty_default':'Vacío = predeterminado'
		},
			fr: {
		'delivery.required': 'Remise nécessaire', 'delivery.pending': 'En attente de remise', 'delivery.mark': 'Marquer comme remis', 'delivery.done': 'Remis',
		'shop.lock_setting': 'Verrouiller la boutique tant que des tâches restent à faire',
		'shop.approval_setting': 'Exiger la validation des parents',
		'shop.exempt': 'Catégories exemptées',
		'editor.task_counts': 'Afficher les compteurs sur les cartes des enfants',
		'status.tasks_left': 'Tâches restantes',
		'status.overdue_count': 'Tâches en retard',
		'status.shop_locked': 'Boutique verrouillée',
		'task.due_time': 'Heure limite (facultative)',
		'shop.visible_to': 'Visible pour', 'shop.all_children': 'Tous les enfants',
		'penalty.enable': 'Retirer des points en cas de retard', 'status.deadline_missed': 'Échéance dépassée',
		'editor.sections': 'Sections de cette carte',
		'history.title': 'Historique des activités',
		'history.from': 'Du',
		'history.through': 'Au',
		'history.empty': 'Aucune tâche terminée sur cette période.',
		'history.error': 'Impossible de charger l’historique.',
		'history.refresh': 'Actualiser',
		'history.loading': 'Chargement…',
		'editor.unit_name': 'Nom de l’unité de récompense',
		'editor.task_columns': 'Colonnes de tâches',
		'editor.columns_auto': 'Automatique',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Bonus anticipé ({unit})',
		'ph.time_bonus_points.custom': 'Bonus horaire ({unit})',
		'btn.add_points.custom': 'Ajouter des {unit}',
		'btn.reset_points.custom': 'Réinitialiser les {unit}',
		'points.title.custom': 'Ajouter des {unit} à {name}',
		'err.points_required.custom': 'Indiquez un montant en {unit}',
		'err.points_number.custom': 'Indiquez un nombre de {unit}',
		'err.points_positive.custom': 'Indiquez au moins 0 {unit}',
		'shop.title.custom': 'Boutique en {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} si terminé au plus tard le {date}',
		'editor.enable_points_help.custom': 'Afficher le solde, la boutique et les actions en {unit}',
		'editor.color_group_kid_points.custom': 'Solde total ({unit})',
		'editor.color_group_task_points.custom': 'Récompense par tâche ({unit})',
		'icon.custom': 'Personnalisée',
		'icon.recent': 'Récentes',
		'icon.all': 'Toutes',
		'icon.custom_title': 'Choisir une icône personnalisée',
		'icon.custom_search': 'Chercher en anglais (ex. home, car, star, heart)',
		'icon.none_found': 'Aucune icône trouvée pour « {q} »',
		'icon.try': 'Essayez : home, car, star, heart, light, door',
		'icon.more': 'Faites défiler pour en voir plus',
		'icon.showing': '{shown} icônes affichées sur {total}',
		'icon.selected': 'Icône sélectionnée',
		'icon.id': 'ID de l’icône',
		'icon.name': 'Nommez votre icône',
		'icon.name_ph': 'ex. Ma maison, Étoile préférée',
		'icon.saved': 'Icônes enregistrées',
		'icon.edit_hint': 'Modification de l’icône',
		'icon.duplicate': 'Cette icône est déjà enregistrée. Choisissez-en une autre ou modifiez celle qui est enregistrée.',
		'icon.save_failed': 'Impossible d’enregistrer l’icône',
		'alert.bonus_failed': 'Impossible de marquer la tâche bonus comme terminée : {error}',
		'alert.approve_failed': 'Impossible d’approuver la tâche : {error}',
		'icon.library': 'Icônes des tâches', 'icon.upload_failed': 'Échec du téléversement',
		'ui.multiple_per_day': 'Autoriser plusieurs fois par jour',
		'editor.language_name': 'Français', 'editor.language': 'Langue', 'editor.language_auto': 'Détection automatique',
				'overview.title':'Tâches assignées','overview.show_all':'Tout afficher ({pending} en attente)','overview.none':'Aucune tâche pour le moment.',
			'card.admin_title':'Chores4Kids – Parents','input.new_child_name':'Nouvel enfant — nom','btn.add_child':'Ajouter un enfant',
				'input.new_category_name':'Nouvelle catégorie — nom','btn.add_category':'Ajouter une catégorie','section.categories':'Catégories','th.categories':'Catégories','ph.categories':'Catégories','select.categories':'Sélectionner des catégories',
			'section.children':'Enfants','th.name':'Nom','th.points':'Points','th.pending':'En attente','th.actions':'Actions','th.status':'Statut','th.assign':'Attribué à','th.completed':'Terminé',
			'btn.rename':'Renommer','btn.delete':'Supprimer','section.new_task':'Nouvelle tâche','ph.title':'Titre','ph.points':'Points','ph.description':'Description (facultatif)',
			'ph.bonus_title':'Titre de la tâche bonus', 'ph.bonus_points':'Points bonus',
			'ph.due':'Date limite (date)',
			'ph.early_bonus_days':'Jours de bonus (avance)',
			'ph.early_bonus_points':'Points de bonus',
			'ui.early_bonus_enabled':'Activer le bonus d\'avance',
			'warn.repeat_overrides_due':'La répétition est activée, donc la date limite est basée sur les jours de semaine sélectionnés plutôt que sur cette date.',
			'select.assign_child':'Attribuer un enfant','ph.icon':'Icône (mdi:...)','icon.choose':'Choisir une icône','icon.clear':'Effacer l’icône','icon.none':'Aucune','icon.search':'Rechercher une icône',
			'btn.create_task':'Créer la tâche','btn.update_task':'Mettre à jour la tâche','btn.edit':'Modifier','editor.loaded_task':'Modification d’une tâche existante',
			'section.unassigned':'Tâches non attribuées','btn.assign':'Attribuer','section.tasks_per_child':'Tâches par enfant',
			'btn.start':'Démarrer','btn.undo': 'Annuler la validation', 'confirm.undo_approval': 'Annuler la validation de « {title} » pour {name} ? La tâche revient dans la liste et les points gagnés sont retirés.', 'undo_approval.failed': 'Impossible d’annuler la validation',
		'btn.back':'Réattribuer','btn.awaiting':'En attente','btn.approve':'Approuver','btn.approve_bonus':'Approuver le bonus','btn.approve_all':'Tout approuver','btn.approve_partial':'Approuver partiellement','lbl.approved':'Approuvée',
			'section.scoreboard':'Classement','confirm.delete_child':'Supprimer {name} ?','confirm.delete_task':'Supprimer la tâche ?','alert.choose_child_first':'Veuillez d’abord choisir un enfant',
			'ui.toggle_off_on':'Arrêt/Marche', 'ui.persist_until_done':'Reporter la tâche inachevée au lendemain', 'ui.persist_help':'La tâche inachevée est automatiquement reportée au lendemain', 'ui.quick_complete':'Terminer en un clic', 'ui.skip_approval':'Ignorer l’approbation des parents', 'ui.bonus_task':'Activer la tâche bonus',
			'section.tasks':'Tâches','form.save':'Enregistrer','form.add':'Ajouter','form.cancel':'Annuler','form.clear':'Effacer',
			'repeat.label':'Répéter','repeat.auto_assign':'Auto-attribuer (répéter)','repeat.save':'Enregistrer le plan',
			'schedule.weekly_day': 'Jour de la semaine',
			'repeat.days.mon':'Lun','repeat.days.tue':'Mar','repeat.days.wed':'Mer','repeat.days.thu':'Jeu','repeat.days.fri':'Ven','repeat.days.sat':'Sam','repeat.days.sun':'Dim',
			'assign.disabled_auto':'Désactivé : auto-attribution (répétition) active', 'assign.auto_to':'Attribuée automatiquement à {names}',
			'btn.add_points':'Ajouter des points','btn.reset_points':'Réinitialiser les points','points.title':'Ajouter des points à {name}','points.quick':'Ajout rapide','points.remove':'Retrait rapide','points.custom':'Montant personnalisé',
			'err.title_required':'Le titre est requis','err.points_required':'Les points sont requis','err.points_number':'Les points doivent être un nombre','err.points_positive':'Les points doivent être 0 ou plus',
			'status.assigned':'Attribuée','status.in_progress':'En cours','status.awaiting_approval':'En attente d’approbation','status.approved':'Approuvée','status.rejected':'Rejetée','status.unassigned':'Non attribuée','status.taken':'Prise',
			'shop.title':'Boutique','shop.open':'Ouvrir la boutique','shop.item':'Article','shop.price':'Prix','shop.icon':'Icône','shop.image':'Image','shop.upload':'Téléverser une image','shop.add_item':'Ajouter un article','shop.history':'Historique des achats','shop.child':'Enfant','shop.when':'Date et heure','shop.date':'Date','shop.time':'Heure','shop.active':'Actif','shop.buy':'Acheter','shop.bought':'Acheté','shop.clear_history':'Effacer l`historique','confirm.clear_history':'Effacer tout l`historique des achats?',
			'shop.advanced':'Actions avancées','shop.entity':'Entité','shop.operation':'Opération','shop.add_action':'Ajouter une action','shop.add_delay':'Ajouter un délai','shop.steps':'Étapes','shop.seconds':'Secondes','shop.minutes':'Minutes','shop.hours':'Heures','shop.delay':'Délai',
			'ui.confirm_done': 'Demander à l’enfant de confirmer à la fin',
			'complete.question': 'As-tu terminé cette tâche ?', 'complete.yes': 'Oui, terminée', 'complete.no': 'Pas encore',
			'task.reorder': 'Faites glisser pour changer l’ordre',
			'sort.configure':'Tri','sort.title':'Choisir l’ordre','sort.categories_order':'Ordre des catégories','sort.none':'Aucune catégorie','sort.save':'Enregistrer','sort.reset':'Réinitialiser',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Enfant introuvable. Vérifiez le nom dans la configuration de la carte.','msg.no_tasks':'Aucune tâche pour le moment.', 'btn.done':'Terminé','btn.start_task':'Démarrer la tâche','btn.complete_task':'Tâche terminée','btn.task_done':'Tâche terminée','btn.complete_bonus':'Terminer le bonus','lbl.awaiting':'En attente d’approbation','lbl.bonus':'Tâche bonus','lbl.bonus_locked':'Terminer la tâche principale d\'abord','lbl.taken_by':'Tâche prise par {name}','lbl.points':'points',
			'section.daily_tasks':'Aujourd’hui',
			'section.weekly_tasks':'Tâches hebdomadaires',
			'lbl.deadline':'Date limite : {date}',
			'lbl.early_bonus_by':'+{points} points de bonus si terminé le {date} ou avant',
			// Editor UI
			'editor.mode':'Mode','editor.mode_admin':'Parents','editor.mode_kid':'Enfant','editor.mode_overview':'Tâches récentes',
			'editor.child_label':'Enfant','editor.child_placeholder':'Nom de l’enfant','editor.child_select_prompt':'— Sélectionner un enfant —','editor.child_hint':'Aucun enfant trouvé pour l’instant — saisissez le nom manuellement.',
			'editor.developer_mode':'Mode développeur',
			'editor.developer_mode_help':'Affiche des contrôles de débogage comme marquer en retard manuellement',
			'editor.completion_sound':'Son de fin',
			'editor.completion_sound_help':'Enregistré sous /local/chores4kids/completion.<ext> et utilisé sur tous les tableaux de bord',
			'editor.notify_target':'Notification d’achèvement',
			'editor.notify_target_help':'Envoyer une notification push lorsqu’un enfant marque une tâche comme terminée.',
			'editor.notify_target_none':'Ajouter une personne',
			'editor.notify_toggle_complete':'Notifier la fin d’une tâche',
			'editor.notify_toggle_shop':'Notifier un achat dans la boutique',
			'editor.notify_toggle_shop_image':'Afficher l’image dans la notification d’achat',
			'section.notifications':'Notifications',
			'editor.colors':'Couleurs',
			'editor.color_field_bg':'Fond',
			'editor.color_field_text':'Texte',
			'editor.color_group_start':'Bouton "Démarrer"',
			'editor.color_group_complete':'Bouton "Terminer"',
			'editor.color_group_kid_points':'Points totaux des enfants',
			'editor.color_group_task_points':'Points de tâche',
			'editor.color_start_bg':'Bouton "Démarrer" (fond)',
			'editor.color_start_text':'Bouton "Démarrer" (texte)',
			'editor.color_complete_bg':'Bouton "Terminer" (fond)',
			'editor.color_complete_text':'Bouton "Terminer" (texte)',
			'editor.color_kid_points_bg':'Points totaux des enfants (fond)',
			'editor.color_kid_points_text':'Points totaux des enfants (texte)',
			'editor.color_task_points_bg':'Points de tâche (fond)',
			'editor.color_task_points_text':'Points de tâche (texte)',
			'editor.color_empty_default':'Vide = par défaut'
		},
			fi: {
		'delivery.required': 'Vaatii luovutuksen', 'delivery.pending': 'Odottaa luovutusta', 'delivery.mark': 'Merkitse luovutetuksi', 'delivery.done': 'Luovutettu',
		'shop.lock_setting': 'Lukitse kauppa kunnes tehtävät on tehty',
		'shop.approval_setting': 'Vaadi vanhemman hyväksyntä',
		'shop.exempt': 'Vapautetut luokat',
		'editor.task_counts': 'Näytä tehtävälaskurit lapsen kortissa',
		'status.tasks_left': 'Tehtäviä jäljellä',
		'status.overdue_count': 'Myöhässä olevat tehtävät',
		'status.shop_locked': 'Kauppa lukittu',
		'task.due_time': 'Määräaika kellonaikana (valinnainen)',
		'shop.visible_to': 'Näkyy lapsille', 'shop.all_children': 'Kaikki lapset',
		'penalty.enable': 'Vähennä pisteitä myöhästymisestä', 'status.deadline_missed': 'Määräaika ylittyi',
		'editor.sections': 'Tämän kortin osiot',
		'history.title': 'Tehtävähistoria',
		'history.from': 'Alkaen',
		'history.through': 'Asti',
		'history.empty': 'Ei suorituksia tällä aikavälillä.',
		'history.error': 'Historiaa ei voitu ladata.',
		'history.refresh': 'Päivitä',
		'history.loading': 'Ladataan…',
		'editor.unit_name': 'Palkintoyksikön nimi',
		'editor.task_columns': 'Tehtäväsarakkeet',
		'editor.columns_auto': 'Automaattinen',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Aikaisen suorituksen bonus ({unit})',
		'ph.time_bonus_points.custom': 'Aikabonus ({unit})',
		'btn.add_points.custom': 'Lisää {unit}',
		'btn.reset_points.custom': 'Nollaa {unit}',
		'points.title.custom': 'Lisää käyttäjälle {name}: {unit}',
		'err.points_required.custom': 'Anna määrä ({unit})',
		'err.points_number.custom': 'Anna luku ({unit})',
		'err.points_positive.custom': 'Anna vähintään 0 {unit}',
		'shop.title.custom': 'Kauppa ({unit})',
		'lbl.early_bonus_by.custom': '+{points} {unit}, jos valmis viimeistään {date}',
		'editor.enable_points_help.custom': 'Näytä saldo, kauppa ja toiminnot ({unit})',
		'editor.color_group_kid_points.custom': 'Kokonaissaldo ({unit})',
		'editor.color_group_task_points.custom': 'Tehtäväpalkkio ({unit})',
		'icon.custom': 'Oma',
		'icon.recent': 'Viimeisimmät',
		'icon.all': 'Kaikki',
		'icon.custom_title': 'Valitse oma kuvake',
		'icon.custom_search': 'Hae englanniksi (esim. home, car, star, heart)',
		'icon.none_found': 'Kuvakkeita ei löytynyt haulla “{q}”',
		'icon.try': 'Kokeile: home, car, star, heart, light, door',
		'icon.more': 'Vieritä alas nähdäksesi lisää',
		'icon.showing': 'Näytetään {shown}/{total} kuvaketta',
		'icon.selected': 'Valittu kuvake',
		'icon.id': 'Kuvakkeen tunnus',
		'icon.name': 'Nimeä kuvake',
		'icon.name_ph': 'esim. Koti, Lempitähti',
		'icon.saved': 'Tallennetut kuvakkeet',
		'icon.edit_hint': 'Muokataan kuvaketta',
		'icon.duplicate': 'Kuvake on jo tallennettu. Valitse toinen tai muokkaa tallennettua kuvaketta.',
		'icon.save_failed': 'Kuvaketta ei voitu tallentaa',
		'alert.bonus_failed': 'Bonustehtävää ei voitu merkitä valmiiksi: {error}',
		'alert.approve_failed': 'Tehtävää ei voitu hyväksyä: {error}',
		'icon.library': 'Tehtäväkuvakkeet', 'icon.upload_failed': 'Lataus epäonnistui',
		'ui.multiple_per_day': 'Salli useita suorituksia päivässä',
		'editor.language_name': 'Suomi', 'editor.language': 'Kieli', 'editor.language_auto': 'Tunnista automaattisesti',
				'overview.title':'Määritetyt tehtävät','overview.show_all':'Näytä kaikki ({pending} odottaa)','overview.none':'Ei vielä tehtäviä.',
			'card.admin_title':'Chores4Kids – Vanhemmat','input.new_child_name':'Uusi lapsi — nimi','btn.add_child':'Lisää lapsi',
				'input.new_category_name':'Uusi kategoria — nimi','btn.add_category':'Lisää kategoria','section.categories':'Kategoriat','th.categories':'Kategoriat','ph.categories':'Kategoriat','select.categories':'Valitse kategoriat',
			'section.children':'Lapset','th.name':'Nimi','th.points':'Pisteet','th.pending':'Odottaa','th.actions':'Toiminnot','th.status':'Tila','th.assign':'Määritetty','th.completed':'Valmis',
			'btn.rename':'Nimeä uudelleen','btn.delete':'Poista','section.new_task':'Uusi tehtävä','ph.title':'Otsikko','ph.points':'Pisteet','ph.description':'Kuvaus (valinnainen)',
			'ph.bonus_title':'Bonus-tehtävän otsikko', 'ph.bonus_points':'Bonuspisteet',
			'ph.due':'Määräpäivä (päivä)',
			'ph.early_bonus_days':'Bonuspäiviä ennen',
			'ph.early_bonus_points':'Bonuspisteet',
			'ui.early_bonus_enabled':'Ota käyttöön aikaisen valmistumisen bonus',
			'warn.repeat_overrides_due':'Toisto on käytössä, joten määräpäivä perustuu valittuihin viikonpäiviin tämän päivämäärän sijaan.',
			'select.assign_child':'Määritä lapsi','ph.icon':'Kuvake (mdi:...)','icon.choose':'Valitse kuvake','icon.clear':'Poista kuvake','icon.none':'Ei mitään','icon.search':'Hae kuvaketta',
			'btn.create_task':'Luo tehtävä','btn.update_task':'Päivitä tehtävä','btn.edit':'Muokkaa','editor.loaded_task':'Muokataan olemassa olevaa tehtävää',
			'section.unassigned':'Määrittämättömät tehtävät','btn.assign':'Määritä','section.tasks_per_child':'Tehtävät per lapsi',
			'btn.start':'Aloita','btn.undo': 'Kumoa', 'confirm.undo_approval': 'Kumotaanko “{title}” ({name})? Tehtävä palaa listalle ja siitä saadut pisteet poistetaan.', 'undo_approval.failed': 'Tehtävää ei voitu kumota',
		'btn.back':'Määritä uudelleen','btn.awaiting':'Odottaa','btn.approve':'Hyväksy','btn.approve_bonus':'Hyväksy bonus','btn.approve_all':'Hyväksy kaikki','btn.approve_partial':'Osittainen hyväksyntä','lbl.approved':'Hyväksytty',
			'section.scoreboard':'Pistetaulukko','confirm.delete_child':'Poistetaanko {name}?','confirm.delete_task':'Poistetaanko tehtävä?','alert.choose_child_first':'Valitse ensin lapsi',
			'ui.toggle_off_on':'Pois/Päällä', 'ui.persist_until_done':'Siirrä keskeneräinen tehtävä seuraavalle päivälle', 'ui.persist_help':'Keskeneräinen tehtävä siirtyy automaattisesti seuraavalle päivälle', 'ui.quick_complete':'Valmis yhdellä painalluksella', 'ui.skip_approval':'Ohita vanhemman hyväksyntä', 'ui.bonus_task':'Ota bonus-tehtävä käyttöön',
			'section.tasks':'Tehtävät','form.save':'Tallenna','form.add':'Lisää','form.cancel':'Peruuta','form.clear':'Tyhjennä',
			'repeat.label':'Toisto','repeat.auto_assign':'Automaattinen määritys (toisto)','repeat.save':'Tallenna suunnitelma',
			'schedule.weekly_day': 'Viikonpäivä',
			'repeat.days.mon':'Ma','repeat.days.tue':'Ti','repeat.days.wed':'Ke','repeat.days.thu':'To','repeat.days.fri':'Pe','repeat.days.sat':'La','repeat.days.sun':'Su',
			'assign.disabled_auto':'Pois käytöstä: automaattinen määritys (toisto) käytössä', 'assign.auto_to':'Automaattisesti määritetty: {names}',
			'btn.add_points':'Lisää pisteitä','btn.reset_points':'Nollaa pisteet','points.title':'Lisää pisteitä: {name}','points.quick':'Pikalisäys','points.remove':'Pikavähennys','points.custom':'Mukautettu määrä',
			'err.title_required':'Otsikko on pakollinen','err.points_required':'Pisteet ovat pakolliset','err.points_number':'Pisteiden on oltava numero','err.points_positive':'Pisteiden on oltava 0 tai enemmän',
			'status.assigned':'Määritetty','status.in_progress':'Käynnissä','status.awaiting_approval':'Odottaa hyväksyntää','status.approved':'Hyväksytty','status.rejected':'Hylätty','status.unassigned':'Ei määritetty','status.taken':'Varattu',
			'shop.title':'Kauppa','shop.open':'Avaa kauppa','shop.item':'Tuote','shop.price':'Hinta','shop.icon':'Kuvake','shop.image':'Kuva','shop.upload':'Lataa kuva','shop.add_item':'Lisää tuote','shop.history':'Ostohistoria','shop.child':'Lapsi','shop.when':'Aika','shop.date':'Päiväys','shop.time':'Aika','shop.active':'Aktiivinen','shop.buy':'Osta','shop.bought':'Ostettu','shop.clear_history':'Tyhjennä historia','confirm.clear_history':'Tyhjennä koko ostohistoria?',
			'shop.advanced':'Edistyneet toiminnot','shop.entity':'Entiteetti','shop.operation':'Toiminto','shop.add_action':'Lisää toiminto','shop.add_delay':'Lisää viive','shop.steps':'Vaiheet','shop.seconds':'Sekuntia','shop.minutes':'Minuuttia','shop.hours':'Tuntia','shop.delay':'Viive',
			'ui.confirm_done': 'Pyydä lasta vahvistamaan, kun tehtävä on valmis',
			'complete.question': 'Oletko tehnyt tämän tehtävän?', 'complete.yes': 'Kyllä, valmis', 'complete.no': 'En vielä',
			'task.reorder': 'Muuta järjestystä vetämällä',
			'sort.configure':'Lajittelu','sort.title':'Valitse järjestys','sort.categories_order':'Kategorioiden järjestys','sort.none':'Ei kategoriaa','sort.save':'Tallenna','sort.reset':'Palauta',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Lasta ei löytynyt. Tarkista nimi kortin asetuksista.','msg.no_tasks':'Ei tehtäviä juuri nyt.', 'btn.done':'Valmis','btn.start_task':'Aloita tehtävä','btn.complete_task':'Tehtävä valmis','btn.task_done':'Tehtävä valmis','btn.complete_bonus':'Suorita bonus','lbl.awaiting':'Odottaa hyväksyntää','lbl.bonus':'Bonustehtävä','lbl.bonus_locked':'Suorita päätehtävä ensin','lbl.taken_by':'Tehtävän otti {name}','lbl.points':'pistettä',
			'section.daily_tasks':'Tänään',
			'section.weekly_tasks':'Viikkotehtävät',
			'lbl.deadline':'Määräpäivä: {date}',
			'lbl.early_bonus_by':'+{points} bonuspistettä, jos valmis {date} tai aiemmin',
			// Editor UI
			'editor.mode':'Tila','editor.mode_admin':'Vanhemmat','editor.mode_kid':'Lapsi','editor.mode_overview':'Viimeisimmät tehtävät',
			'editor.child_label':'Lapsi','editor.child_placeholder':'Lapsen nimi','editor.child_select_prompt':'— Valitse lapsi —','editor.child_hint':'Lapsia ei vielä löytynyt — kirjoita nimi manuaalisesti.',
			'editor.developer_mode':'Kehittäjätila',
			'editor.developer_mode_help':'Näyttää debug-ohjaimet, kuten manuaalisen myöhässä-merkinnän',
			'editor.completion_sound':'Valmistumisääni',
			'editor.completion_sound_help':'Tallennetaan muotoon /local/chores4kids/completion.<ext> ja käytetään kaikilla näkymillä',
			'editor.notify_target':'Valmistumisilmoitus',
			'editor.notify_target_help':'Lähetä push-ilmoitus, kun lapsi merkitsee tehtävän valmiiksi.',
			'editor.notify_target_none':'Lisää henkilö',
			'editor.notify_toggle_complete':'Ilmoitus tehtävän valmistumisesta',
			'editor.notify_toggle_shop':'Ilmoitus ostosta kaupassa',
			'editor.notify_toggle_shop_image':'Näytä kuva oston ilmoituksessa',
			'section.notifications':'Ilmoitukset',
			'editor.colors':'Värit',
			'editor.color_field_bg':'Tausta',
			'editor.color_field_text':'Teksti',
			'editor.color_group_start':'Aloita tehtävä -painike',
			'editor.color_group_complete':'Suorita tehtävä -painike',
			'editor.color_group_kid_points':'Lasten kokonaispisteet',
			'editor.color_group_task_points':'Tehtäväpisteet',
			'editor.color_start_bg':'Aloita tehtävä -painike (tausta)',
			'editor.color_start_text':'Aloita tehtävä -painike (teksti)',
			'editor.color_complete_bg':'Suorita tehtävä -painike (tausta)',
			'editor.color_complete_text':'Suorita tehtävä -painike (teksti)',
			'editor.color_kid_points_bg':'Lasten kokonaispisteet (tausta)',
			'editor.color_kid_points_text':'Lasten kokonaispisteet (teksti)',
			'editor.color_task_points_bg':'Tehtäväpisteet (tausta)',
			'editor.color_task_points_text':'Tehtäväpisteet (teksti)',
			'editor.color_empty_default':'Tyhjä = oletus'
		},
			it: {
		'delivery.required': 'Richiede consegna', 'delivery.pending': 'In attesa di consegna', 'delivery.mark': 'Segna come consegnato', 'delivery.done': 'Consegnato',
		'shop.lock_setting': 'Blocca il negozio fino al completamento delle attività',
		'shop.approval_setting': 'Richiedi la conferma del genitore',
		'shop.exempt': 'Categorie esenti',
		'editor.task_counts': 'Mostra i contatori sulle schede dei bambini',
		'status.tasks_left': 'Attività rimanenti',
		'status.overdue_count': 'Attività in ritardo',
		'status.shop_locked': 'Negozio bloccato',
		'task.due_time': 'Ora di scadenza (facoltativa)',
		'shop.visible_to': 'Visibile a', 'shop.all_children': 'Tutti i bambini',
		'penalty.enable': 'Sottrai punti in caso di ritardo', 'status.deadline_missed': 'Scadenza superata',
		'editor.sections': 'Sezioni di questa scheda',
		'history.title': 'Cronologia attività',
		'history.from': 'Dal',
		'history.through': 'Al',
		'history.empty': 'Nessuna attività completata in questo periodo.',
		'history.error': 'Impossibile caricare la cronologia.',
		'history.refresh': 'Aggiorna',
		'history.loading': 'Caricamento…',
		'editor.unit_name': 'Nome dell’unità di ricompensa',
		'editor.task_columns': 'Colonne delle attività',
		'editor.columns_auto': 'Automatico',
		'ph.bonus_points.custom': 'Bonus ({unit})',
		'ph.early_bonus_points.custom': 'Bonus anticipato ({unit})',
		'ph.time_bonus_points.custom': 'Bonus orario ({unit})',
		'btn.add_points.custom': 'Aggiungi {unit}',
		'btn.reset_points.custom': 'Azzera {unit}',
		'points.title.custom': 'Aggiungi {unit} a {name}',
		'err.points_required.custom': 'Inserisci un importo in {unit}',
		'err.points_number.custom': 'Inserisci un numero per {unit}',
		'err.points_positive.custom': 'Inserisci almeno 0 {unit}',
		'shop.title.custom': 'Negozio in {unit}',
		'lbl.early_bonus_by.custom': '+{points} {unit} se completata entro il {date}',
		'editor.enable_points_help.custom': 'Mostra saldo, negozio e azioni in {unit}',
		'editor.color_group_kid_points.custom': 'Saldo totale ({unit})',
		'editor.color_group_task_points.custom': 'Ricompensa attività ({unit})',
		'icon.custom': 'Personalizzata',
		'icon.recent': 'Recenti',
		'icon.all': 'Tutte',
		'icon.custom_title': 'Scegli icona personalizzata',
		'icon.custom_search': 'Cerca in inglese (es. home, car, star, heart)',
		'icon.none_found': 'Nessuna icona trovata per “{q}”',
		'icon.try': 'Prova: home, car, star, heart, light, door',
		'icon.more': 'Scorri verso il basso per vederne altre',
		'icon.showing': '{shown} icone su {total}',
		'icon.selected': 'Icona selezionata',
		'icon.id': 'ID icona',
		'icon.name': 'Dai un nome all’icona',
		'icon.name_ph': 'es. Casa mia, Stella preferita',
		'icon.saved': 'Icone salvate',
		'icon.edit_hint': 'Modifica icona',
		'icon.duplicate': 'Questa icona è già salvata. Scegline un’altra o modifica quella salvata.',
		'icon.save_failed': 'Impossibile salvare l’icona',
		'alert.bonus_failed': 'Impossibile segnare l’attività bonus come completata: {error}',
		'alert.approve_failed': 'Impossibile approvare l’attività: {error}',
		'icon.library': 'Icone delle attività', 'icon.upload_failed': 'Caricamento non riuscito',
		'ui.multiple_per_day': 'Consenti più completamenti al giorno',
		'editor.language_name': 'Italiano', 'editor.language': 'Lingua', 'editor.language_auto': 'Rilevamento automatico',
				'overview.title':'Attività assegnate','overview.show_all':'Mostra tutto ({pending} in attesa)','overview.none':'Nessuna attività.',
			'card.admin_title':'Chores4Kids – Genitori','input.new_child_name':'Nuovo bambino — nome','btn.add_child':'Aggiungi bambino',
				'input.new_category_name':'Nuova categoria — nome','btn.add_category':'Aggiungi categoria','section.categories':'Categorie','th.categories':'Categorie','ph.categories':'Categorie','select.categories':'Seleziona categorie',
			'section.children':'Bambini','th.name':'Nome','th.points':'Punti','th.pending':'In sospeso','th.actions':'Azioni','th.status':'Stato','th.assign':'Assegnato a','th.completed':'Completato',
			'btn.rename':'Rinomina','btn.delete':'Elimina','section.new_task':'Nuova attività','ph.title':'Titolo','ph.points':'Punti','ph.description':'Descrizione (opzionale)',
			'ph.bonus_title':'Titolo attività bonus', 'ph.bonus_points':'Punti bonus',
			'ph.due':'Scadenza (data)',
			'ph.early_bonus_days':'Giorni di bonus (anticipo)',
			'ph.early_bonus_points':'Punti bonus',
			'ui.early_bonus_enabled':'Attiva bonus per completamento anticipato',
			'warn.repeat_overrides_due':'La ripetizione è attiva, quindi la scadenza si basa sui giorni della settimana selezionati invece di questa data.',
			'select.assign_child':'Assegna bambino','ph.icon':'Icona (mdi:...)','icon.choose':'Scegli icona','icon.clear':'Rimuovi icona','icon.none':'Nessuna','icon.search':'Cerca icona',
			'btn.create_task':'Crea attività','btn.update_task':'Aggiorna attività','btn.edit':'Modifica','editor.loaded_task':'Modifica attività esistente',
			'section.unassigned':'Attività non assegnate','btn.assign':'Assegna','section.tasks_per_child':'Attività per bambino',
			'btn.start':'Avvia','btn.undo': 'Annulla completamento', 'confirm.undo_approval': 'Annullare il completamento di “{title}” per {name}? L’attività torna nell’elenco e i punti guadagnati vengono tolti.', 'undo_approval.failed': 'Impossibile annullare il completamento',
		'btn.back':'Riassegna','btn.awaiting':'In attesa','btn.approve':'Approva','btn.approve_bonus':'Approva bonus','btn.approve_all':'Approva tutto','btn.approve_partial':'Approva parzialmente','lbl.approved':'Approvato',
			'section.scoreboard':'Classifica','confirm.delete_child':'Eliminare {name}?','confirm.delete_task':'Eliminare attività?','alert.choose_child_first':'Scegli prima un bambino',
			'ui.toggle_off_on':'Spento/Acceso', 'ui.persist_until_done':'Sposta l’attività non completata al giorno successivo', 'ui.persist_help':'L’attività non completata verrà spostata automaticamente al giorno successivo', 'ui.quick_complete':'Completa con un tocco', 'ui.skip_approval':'Salta approvazione genitori', 'ui.bonus_task':'Attiva attività bonus',
			'section.tasks':'Attività','form.save':'Salva','form.add':'Aggiungi','form.cancel':'Annulla','form.clear':'Cancella',
			'repeat.label':'Ripeti','repeat.auto_assign':'Assegnazione automatica (ripeti)','repeat.save':'Salva piano',
			'schedule.weekly_day': 'Giorno della settimana',
			'repeat.days.mon':'Lun','repeat.days.tue':'Mar','repeat.days.wed':'Mer','repeat.days.thu':'Gio','repeat.days.fri':'Ven','repeat.days.sat':'Sab','repeat.days.sun':'Dom',
			'assign.disabled_auto':'Disabilitato: assegnazione automatica (ripetizione) attiva', 'assign.auto_to':'Assegnata automaticamente a {names}',
			'btn.add_points':'Aggiungi punti','btn.reset_points':'Azzera punti','points.title':'Aggiungi punti a {name}','points.quick':'Aggiunta rapida','points.remove':'Rimozione rapida','points.custom':'Quantità personalizzata',
			'err.title_required':'Titolo obbligatorio','err.points_required':'Punti obbligatori','err.points_number':'I punti devono essere un numero','err.points_positive':'I punti devono essere 0 o più',
			'status.assigned':'Assegnata','status.in_progress':'In corso','status.awaiting_approval':'In attesa di approvazione','status.approved':'Approvata','status.rejected':'Rifiutata','status.unassigned':'Non assegnata','status.taken':'Presa',
			'shop.title':'Negozio','shop.open':'Apri negozio','shop.item':'Articolo','shop.price':'Prezzo','shop.icon':'Icona','shop.image':'Immagine','shop.upload':'Carica immagine','shop.add_item':'Aggiungi articolo','shop.history':'Storico acquisti','shop.child':'Bambino','shop.when':'Data e ora','shop.date':'Data','shop.time':'Ora','shop.active':'Attivo','shop.buy':'Compra','shop.bought':'Comprato','shop.clear_history':'Cancella storico','confirm.clear_history':'Cancellare tutto lo storico acquisti?',
			'shop.advanced':'Azioni avanzate','shop.entity':'Entità','shop.operation':'Operazione','shop.add_action':'Aggiungi azione','shop.add_delay':'Aggiungi ritardo','shop.steps':'Passi','shop.seconds':'Secondi','shop.minutes':'Minuti','shop.hours':'Ore','shop.delay':'Ritardo',
			'ui.confirm_done': 'Chiedi al bambino di confermare alla fine',
			'complete.question': 'Hai finito questa attività?', 'complete.yes': 'Sì, finita', 'complete.no': 'Non ancora',
			'task.reorder': 'Trascina per cambiare l’ordine',
			'sort.configure':'Ordinamento','sort.title':'Scegli ordine','sort.categories_order':'Ordine categorie','sort.none':'Nessuna categoria','sort.save':'Salva','sort.reset':'Reimposta',
			'card.child_title_fallback':'Chores4Kids – {name}','msg.child_not_found':'Bambino non trovato. Controlla il nome nella configurazione della scheda.','msg.no_tasks':'Nessuna attività al momento.', 'btn.done':'Fatto','btn.start_task':'Avvia attività','btn.complete_task':'Attività completata','btn.task_done':'Attività completata','btn.complete_bonus':'Completa bonus','lbl.awaiting':'In attesa di approvazione','lbl.bonus':'Attività bonus','lbl.bonus_locked':'Completa prima l\'attività principale','lbl.taken_by':'Attività presa da {name}','lbl.points':'punti',
			'section.daily_tasks':'Oggi',
			'section.weekly_tasks':'Attività settimanali',
			'lbl.deadline':'Scadenza: {date}',
			'lbl.early_bonus_by':'+{points} punti bonus se completata il {date} o prima',
			// Editor UI
			'editor.mode':'Modalità','editor.mode_admin':'Genitori','editor.mode_kid':'Bambino','editor.mode_overview':'Attività recenti',
			'editor.child_label':'Bambino','editor.child_placeholder':'Nome del bambino','editor.child_select_prompt':'— Seleziona bambino —','editor.child_hint':'Ancora nessun bambino trovato — inserisci il nome manualmente.',
			'editor.developer_mode':'Modalità sviluppatore',
			'editor.developer_mode_help':'Mostra controlli di debug come segnare scaduto manualmente',
			'editor.completion_sound':'Suono di completamento',
			'editor.completion_sound_help':'Salvato come /local/chores4kids/completion.<ext> e usato su tutte le dashboard',
			'editor.notify_target':'Notifica di completamento',
			'editor.notify_target_help':'Invia una notifica push quando un bambino segna un’attività come completata.',
			'editor.notify_target_none':'Aggiungi persona',
			'editor.notify_toggle_complete':'Notifica completamento attività',
			'editor.notify_toggle_shop':'Notifica acquisto nel negozio',
			'editor.notify_toggle_shop_image':'Mostra immagine nella notifica di acquisto',
			'section.notifications':'Notifiche',
			'editor.colors':'Colori',
			'editor.color_field_bg':'Sfondo',
			'editor.color_field_text':'Testo',
			'editor.color_group_start':'Pulsante "Avvia"',
			'editor.color_group_complete':'Pulsante "Completa"',
			'editor.color_group_kid_points':'Punti totali dei bambini',
			'editor.color_group_task_points':'Punti attività',
			'editor.color_start_bg':'Pulsante "Avvia" (sfondo)',
			'editor.color_start_text':'Pulsante "Avvia" (testo)',
			'editor.color_complete_bg':'Pulsante "Completa" (sfondo)',
			'editor.color_complete_text':'Pulsante "Completa" (testo)',
			'editor.color_kid_points_bg':'Punti totali dei bambini (sfondo)',
			'editor.color_kid_points_text':'Punti totali dei bambini (testo)',
			'editor.color_task_points_bg':'Punti attività (sfondo)',
			'editor.color_task_points_text':'Punti attività (testo)',
			'editor.color_empty_default':'Vuoto = predefinito'
		}
};
function c4kTaskIcon(id, className = '') {
	if (!id) return '';
	if (/^\/local\/chores4kids\/icons\/[a-f0-9]{64}\.png$/.test(id)) {
		return html`<img class=${className} src=${id} width="24" height="24" alt="" style="vertical-align:middle;object-fit:contain">`;
	}
	return html`<ha-icon class=${className} icon=${id}></ha-icon>`;
}

// Save the chosen file to the shared icon library. Resolves to its id and label.
async function c4kUploadTaskIcon(hass, input, onError) {
	const file = input.files?.[0];
	if (!file) return null;
	input.disabled = true;
	const url = URL.createObjectURL(file);
	try {
		const image = new Image();
		image.src = url;
		await image.decode();
		const size = 128;
		const canvas = document.createElement('canvas');
		canvas.width = canvas.height = size;
		const ctx = canvas.getContext('2d');
		const scale = size / Math.max(image.naturalWidth, image.naturalHeight);
		const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
		ctx.drawImage(image, (size-width)/2, (size-height)/2, width, height);
		const label = (file.name.replace(/\.[^.]+$/, '').trim() || file.name).slice(0, 80);
		const result = await hass.callService('chores4kids', 'upload_task_icon',
			{label, image: canvas.toDataURL('image/png').split(',')[1]}, undefined, true, true);
		return { id: result?.response?.icon_id, label };
	} catch {
		onError();
		return null;
	} finally {
		URL.revokeObjectURL(url);
		input.disabled = false;
		input.value = '';
	}
}

const C4K_COLOR_STATES = ['awaiting_approval', 'taken', 'approved', 'tasks_left', 'overdue_count', 'shop_locked'];
const C4K_LANG_ALIAS = { no: 'nb' };
try {
	const __EN = C4K_I18N.en || {};
	for (const __lang of Object.keys(C4K_I18N)){
		if (__lang==='en') continue; const __m = C4K_I18N[__lang] ||= {};
		for (const __k of Object.keys(__EN)){ if (!(__k in __m)) __m[__k] = __EN[__k]; }
	}
} catch {}
function c4kGetLangFromHass(hass){ const raw = hass?.locale?.language || hass?.language || navigator.language || 'en'; return String(raw).toLowerCase(); }
function c4kCardLocale(language, hass){
	const manual = String(language || '').toLowerCase();
	return Object.hasOwn(C4K_I18N, manual) ? manual : c4kGetLangFromHass(hass);
}
const c4kSettingsCache = new WeakMap();
function c4kSettings(hass) {
	const states = hass?.states;
	if (!states) return {};
	if (!c4kSettingsCache.has(states)) {
		const sensor = states['sensor.chores4kids_ui'] || Object.values(states).find(s =>
			s.entity_id?.startsWith('sensor.') && ('chore_columns' in (s.attributes || {}) || 'start_task_bg' in (s.attributes || {})));
		c4kSettingsCache.set(states, sensor?.attributes || {});
	}
	return c4kSettingsCache.get(states);
}

function c4kLocalize(key, langOrHass, vars, unit){
	const raw = typeof langOrHass==='string'? langOrHass : c4kGetLangFromHass(langOrHass);
	const lang = String(raw).toLowerCase();
	const parts = lang.split('-');
	const candidates = [lang, parts[0], C4K_LANG_ALIAS[lang], C4K_LANG_ALIAS[parts[0]], 'en'].filter(Boolean);
	if (unit) {
		if (['lbl.points','th.points','ph.points','editor.enable_points'].includes(key)) return unit;
		if (C4K_I18N.en[key + '.custom']) {
			key += '.custom';
			vars = {...vars, unit};
		}
	}
	let txt = null; for (const c of candidates){ const d=C4K_I18N[c]; if (d && d[key]) { txt=d[key]; break; } }
	if (!txt) txt = C4K_I18N.en[key] || key;
	if (vars && typeof vars==='object') txt = String(txt).replace(/\{(\w+)\}/g,(_,k)=> vars[k]!==undefined?String(vars[k]):'{'+k+'}');
	return txt;
}

// Curated icon set (full list from original admin card)
const C4K_ICON_SET = [
	{ id:'mdi:broom', label:'Sweep' },
	{ id:'mdi:bucket', label:'Mop' },
	{ id:'mdi:vacuum', label:'Vacuum' },
	{ id:'mdi:robot-vacuum', label:'Robot vacuum' },
	{ id:'mdi:spray-bottle', label:'Wipe surfaces' },
	{ id:'mdi:window-closed-variant', label:'Windows' },
	{ id:'mdi:bucket-outline', label:'Bucket' },
	{ id:'mdi:washing-machine', label:'Laundry wash' },
	{ id:'mdi:tumble-dryer', label:'Laundry dry' },
	{ id:'mdi:iron', label:'Iron clothes' },
	{ id:'mdi:hanger', label:'Put away clothes' },
	{ id:'mdi:wardrobe-outline', label:'Closet' },
	{ id:'mdi:bed', label:'Make bed' },
	{ id:'mdi:bed-single', label:'Tidy room' },
	{ id:'mdi:trash-can-outline', label:'Take out trash' },
	{ id:'mdi:recycle', label:'Recycling' },
	{ id:'mdi:watering-can', label:'Water plants' },
	{ id:'mdi:flower', label:'Garden' },
	{ id:'mdi:leaf', label:'Leaves' },
	{ id:'mdi:car-wash', label:'Wash car' },
	{ id:'mdi:silverware-clean', label:'Dishes' },
	{ id:'mdi:dishwasher', label:'Load dishwasher' },
	{ id:'mdi:dishwasher-off', label:'Unload dishwasher' },
	{ id:'mdi:table-furniture', label:'Set table' },
	{ id:'mdi:table-chair', label:'Clear table' },
	{ id:'mdi:pot-steam', label:'Cook' },
	{ id:'mdi:stove', label:'Kitchen' },
	{ id:'mdi:toothbrush-paste', label:'Brush teeth' },
	{ id:'mdi:shower', label:'Shower' },
	{ id:'mdi:toilet', label:'Bathroom' },
	{ id:'mdi:book', label:'Homework' },
	{ id:'mdi:school', label:'Study' },
	{ id:'mdi:dog-side', label:'Walk dog' },
	{ id:'mdi:cat', label:'Feed cat' },
	{ id:'mdi:paw', label:'Pet care' },
	{ id:'mdi:fish', label:'Feed fish' },
	{ id:'mdi:sofa', label:'Living room' },
	{ id:'mdi:bookshelf', label:'Books' },
];

class Chores4KidsDevCard extends LitElement {
	static get properties(){
		return {
			hass: {},
			config: {},
			// Shared state
			_mode: { state: true },
			_childName: { state: true },
			// Per-task in-flight locks (prevents double taps sending multiple requests)
			_taskBusy: { state: true },
			// UI collapse state
			_collapsed: { state: true },
			// Admin state
			_name: { state: true }, _taskTitle: { state: true }, _taskPoints: { state: true }, _taskDesc: { state: true }, _taskIcon: { state: true }, _iconModalOpen: { state: true },
			_taskCategories: { state: true }, _openCategoriesMenu: { state: true }, _newCategoryName: { state: true }, _newCategoryColor: { state: true },
			_taskBonusEnabled: { state: true }, _taskBonusTitle: { state: true }, _taskBonusPoints: { state: true },
			_repeatEnabled: { state: true }, _weeklyEnabled: { state: true }, _monthlyEnabled: { state: true }, _repeatAssign: { state: true }, _persistUntilDone: { state: true }, _markOverdue: { state: true }, _taskDueTime: {state:true}, _penaltyEnabled: {state:true}, _penaltyAmount: {state:true}, _penaltyTime: {state:true}, _multiplePerDay: { state: true }, _quickComplete: { state: true }, _skipApproval: { state: true }, _confirmDone: { state: true }, _fastestWins: { state: true }, _editingTask: { state: true }, _tasksModalOpen: { state: true },
			_customIconModalOpen: { state: true }, _customIconSearch: { state: true }, _customIconPreview: { state: true }, _customIconLabel: { state: true },
			_shopModalOpen: { state: true }, _shopTitle: { state: true }, _shopRequiresDelivery: { state: true }, _shopAudienceDrafts: {state:true}, _shopPrice: { state: true }, _shopImage: { state: true }, _editItem: { state: true }, _advItem: { state: true },
			// UI for nicer multi-assign dropdown
			_openAssignMenuFor: { state: true }, _assignMenuStyle: { state: true },
			_openRepeatMenu: { state: true },
			// Re-assign modal
			_reassignTask: { state: true },
			// Child state
			_shopOpen: { state: true },
			// Sorting/categories order
			_sortModalOpen: { state: true }, _catOrderDraft: { state: true },
			// Task description view
			_viewingTaskDesc: { state: true },
			// Chore waiting for the child to confirm it is done
			_confirmingDone: { state: true },
			_taskTimeBonusEnabled: { state: true },
			_taskTimeBonusBefore: { state: true },
			_taskTimeBonusPoints: { state: true }
		};
	}
	static get styles(){ return css`
		ha-card { padding: 16px; }
		.row { display:flex; flex-wrap:wrap; gap:12px; align-items:flex-start; margin-bottom:12px; }
		.row.fields{ display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap:12px; align-items:flex-start; margin-bottom:18px; padding-right:8px; }
		@media (max-width: 900px){ .row.fields{ grid-template-columns: 1fr; } }
		.row > * { flex:1 1 220px; min-width:180px; }
		/* On smaller screens stack row items to avoid horizontal overflow */
		@media (max-width: 700px){ .row > * { flex:1 1 100%; min-width:0; } }
		.row button { flex:0 0 auto; min-height:40px; }
		.section { margin-top:16px; }
		.list { margin-top:12px; }
		button { padding:8px 14px; border-radius:10px; border:1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); cursor:pointer; }
		button:hover { filter: brightness(1.05); }
		.btn-primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: transparent; }
		.btn-primary.start-task{ background: var(--c4k-start-task-bg, var(--primary-color)); color: var(--c4k-start-task-text, var(--text-primary-color, #fff)); }
		.btn-primary.complete-task{ background: var(--c4k-complete-task-bg, var(--primary-color)); color: var(--c4k-complete-task-text, var(--text-primary-color, #fff)); }
		.btn-primary.task-done{ background: var(--c4k-task-done-bg, var(--primary-color)); color: var(--c4k-task-done-text, var(--text-primary-color, #fff)); }
		.btn-danger { background: var(--error-color, #d32f2f); color:#fff; border-color: transparent; }
		.btn-ghost { background: transparent; }
		.custom-icon-upload{ display:inline-flex; align-items:center; gap:8px; padding:8px 12px; border:1px solid var(--divider-color); border-radius:8px; cursor:pointer; }
		.custom-icon-upload:focus-within{ outline:2px solid var(--primary-color); outline-offset:2px; }
		.custom-icon-upload input{ position:absolute; width:1px; height:1px; opacity:0; pointer-events:none; }
		ha-icon.custom-icon-large{ --mdc-icon-size:56px; color:var(--primary-color); }
		img.custom-icon-large{ width:56px; height:56px; }
		.icon-btn{ padding:4px 6px; border-radius:8px; min-height:auto; }
		button:disabled { opacity:.55; cursor:not-allowed; }
		input:not([type="checkbox"]):not([type="radio"]), select, textarea { width:100%; padding:10px 12px; border-radius:10px; border:1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); box-sizing:border-box; font: inherit; }
		input[type="checkbox"], input[type="radio"]{ width:auto; padding:0; margin:0; border:0; border-radius:0; background:transparent; box-sizing:border-box; }
		/* Ensure native color inputs look like color pickers (and don't stretch as text inputs) */
		input[type="color"]{ width:44px; min-width:44px; height:42px; padding:0; border-radius:10px; cursor:pointer; }
		input[type="color"]::-webkit-color-swatch-wrapper{ padding:0; }
		input[type="color"]::-webkit-color-swatch{ border:none; border-radius:8px; }
		.color-cell{ display:inline-flex; align-items:center; }
		/* Make disabled checkboxes/radios look disabled including label text */
		label input:disabled + span{ color: var(--secondary-text-color); opacity: .75; }
		label input:disabled{ opacity: .75; }
		input::placeholder, textarea::placeholder{ color: var(--secondary-text-color); opacity:.85; }
		textarea { resize: vertical; }
		.form-field{ width:100%; display:flex; flex-direction:column; min-width:0; box-sizing:border-box; }
		.invalid{ border-color: var(--error-color, #d32f2f) !important; }
		.error-text{ color: var(--error-color, #d32f2f); font-size:.85rem; }
		.error-space{ height:18px; margin-top:4px; }
		/* Pretty multi-select dropdown */
		.multi-dd{ position: relative; width:100%; max-width:100%; min-width:0; }
		.multi-dd .box{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; border:1px solid var(--divider-color); border-radius:10px; background: var(--card-background-color); color: var(--primary-text-color); cursor:pointer; width:100%; box-sizing:border-box; }
		.multi-dd .placeholder{ color: var(--secondary-text-color); }
		.multi-dd .multi-dd-value{ display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; flex:1 1 auto; min-width:0; }
		.multi-dd .box ha-icon{ flex:0 0 auto; }
		/* Menu matches trigger width */
		.multi-dd-menu{ position:absolute; left:0; right:0; width:100%; min-width:0; top: calc(100% + 4px); z-index: 200000; border:1px solid var(--divider-color); border-radius:10px; background: var(--card-background-color); color: var(--primary-text-color); box-shadow: var(--ha-card-box-shadow, 0 6px 16px rgba(0,0,0,.35)); max-height: 260px; overflow-y:auto; overflow-x:hidden; padding:6px; box-sizing:border-box; }
		.multi-dd-menu{ text-align:left; }
		.multi-dd-menu label{ display:grid; grid-template-columns: 20px 1fr; align-items:center; gap:8px; padding:6px 8px; border-radius:8px; justify-content:flex-start !important; width:100%; text-align:left !important; }
		.multi-dd-menu label input[type="checkbox"]{ margin:0; }
		.multi-dd-menu label span{ text-align:left !important; margin-left:6px; margin-right:0 !important; white-space:normal; overflow:hidden; text-overflow:ellipsis; }
		.multi-dd-menu label *{ text-align:left !important; }
		.table-center td > .multi-dd{ margin-left:0 !important; margin-right:auto !important; }
		@media (min-width:901px){ .table-center td .multi-dd{ margin-left:0 !important; margin-right:auto !important; } }
		.table-center th.assign-col{ width:340px; min-width:340px; }
		.table-center td.assign-cell{ width:340px; min-width:340px; }
		.table-center td.assign-cell .task-assign-dd{ width:100%; min-width:0; }
		@media (max-width:900px){ .table-center th.assign-col, .table-center td.assign-cell{ width:auto; min-width:0; } }
		.multi-dd-menu label:hover{ background: color-mix(in srgb, var(--primary-color) 10%, transparent); }
		.awaiting-actions{ display:flex; flex-direction:column; gap:6px; align-items:flex-end; }
		.awaiting-actions .awaiting-row{ display:flex; gap:6px; justify-content:flex-end; flex-wrap:nowrap; }
		.awaiting-actions .awaiting-row button{ white-space:nowrap; }
		/* Ensure wide tables can scroll horizontally instead of bleeding out */
		.table-wrap { width:100%; max-width:100%; overflow-x:auto; overflow-y:visible; -webkit-overflow-scrolling: touch; }
		table{ width:100%; border-collapse: collapse; border-radius:14px; }
		.table-fixed{ table-layout: fixed; }
		/* (Reverted: no scoped fixed widths to avoid affecting other tables) */
		/* (Reverted fixed widths for tables to avoid affecting other sections) */
		/* Centering helper for specific tables (applied on desktop widths) */
		@media (min-width:901px){
			.table-center th, .table-center td { text-align: center !important; }
			.table-center td > div { margin-left:auto; margin-right:auto; justify-content:center; }
		}
		@media (min-width:901px){ .table-wrap table{ min-width:640px; } }
		thead{ background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
		th{ text-align:left; padding:10px 12px; font-weight:600; color: var(--secondary-text-color); border-bottom:1px solid var(--divider-color); }
		td{ padding:10px 12px; border-bottom:1px solid var(--divider-color); vertical-align: middle; }
		tr:hover{ background: color-mix(in srgb, var(--primary-color) 6%, transparent); }
		tbody tr:last-child td{ border-bottom: none; }
		@media (max-width:900px){
			.table-wrap{ overflow: visible; }
			table thead{ display:none; }
			table, tbody, tr, td{ display:block; width:100%; }
			tbody tr{ border:1px solid var(--divider-color); border-radius:12px; padding:8px 12px; margin-bottom:12px; background: var(--card-background-color); }
			/* Stack label and content vertically for mobile */
			td{ display:flex; flex-direction:column; justify-content:flex-start; align-items:stretch; border:0; padding:8px 0; gap:8px; word-break: break-word; }
			td::before{ content: attr(data-label); font-weight:600; color: var(--secondary-text-color); margin:0 0 6px 0; }
			/* Make the last column (usually actions) a responsive grid of buttons */
			tbody tr td:last-child{ display:grid; gap:6px; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); padding-bottom:0; }
			tbody tr td:last-child button{ width:100%; }
		}
		.badge{ display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:600; }
		.status-assigned { background: color-mix(in srgb, var(--warning-color, #ff9800) 18%, transparent); color: var(--warning-color, #ff9800); }
		.status-in_progress { background: color-mix(in srgb, var(--primary-color) 18%, transparent); color: var(--primary-color); }
		.status-awaiting_approval { background: color-mix(in srgb, var(--info-color, #03a9f4) 18%, transparent); color: var(--info-color, #03a9f4); }
		.status-approved { background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent); color: var(--success-color, #43a047); }
		.status-unassigned { background: color-mix(in srgb, var(--secondary-text-color) 18%, transparent); color: var(--secondary-text-color); }
		.status-taken { background: color-mix(in srgb, var(--secondary-text-color) 18%, transparent); color: var(--secondary-text-color); }
		.status-overdue, .task-overdue { background: color-mix(in srgb, var(--error-color, #d32f2f) 18%, transparent); color: var(--error-color, #d32f2f); }
		.task-overdue .title { color: var(--error-color, #d32f2f); font-weight: 700; }
		.task-overdue { border-color: var(--error-color, #d32f2f); }
		.repeat-line{ display:flex; align-items:flex-start; gap:12px; width:fit-content; max-width:100%; flex-wrap:wrap; }
		.repeat-days{ flex:0 1 auto; min-width:0; }
		.repeat-assign{ flex:0 0 180px; width:180px; }
		@media (max-width:700px){
			.repeat-line{ flex-direction:column; }
			.repeat-assign{ flex:1 1 auto; width:100%; }
		}
		.days{ display:flex; flex-wrap:wrap; gap:6px; }
		.day{ padding:4px 10px; border-radius:999px; border:1px solid var(--divider-color); cursor:pointer; user-select:none; }
		.day.on{ background: color-mix(in srgb, var(--primary-color) 18%, transparent); color: var(--primary-color); border-color: transparent; }
		.overlay{position:fixed;inset:0;display:none;place-items:center;background:rgba(0,0,0,.35);z-index:10000}
		.overlay.open{display:grid}
		.confirm-done{ width:min(92vw, 420px); padding:24px; box-sizing:border-box; text-align:center; }
		.confirm-done h3{ margin:0 0 8px; overflow-wrap:anywhere; }
		.confirm-done p{ margin:0 0 20px; }
		.confirm-done-actions{ display:flex; gap:12px; }
		.confirm-done-actions button{ flex:1 1 0; min-height:48px; }
		.modal{min-width:260px;max-width:900px;border-radius:10px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);padding:12px; max-height: 90vh; overflow:auto}
		/* Child shop modal sizing with responsive side padding gutters */
		.shop-child-modal{ width:100%; max-width:600px; }
		/* Use clamp so modal always has comfortable gutters without being too smal */
		.shop-child-overlay{ padding-left: clamp(12px, 6vw, 40px); padding-right: clamp(12px, 6vw, 40px); }
		/* Apply same responsive gutters for admin shop and ensure modal fits inside */
		.shop-admin-overlay{ padding-left: clamp(12px, 6vw, 40px); padding-right: clamp(12px, 6vw, 40px); }
		.shop-admin-overlay .shop-admin-modal{ width: 100% !important; max-width: 860px; }
		/* Konfetti animation */
		.confetti-container { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9999; overflow: hidden; }
		.confetti { position: absolute; width: 10px; height: 10px; background: #f0f; opacity: 0; animation: confetti-fall 3s linear forwards; }
		@keyframes confetti-fall {
			0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
			100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
		}
		.confetti:nth-child(1) { left: 10%; animation-delay: 0s; background: #ff6b6b; }
		.confetti:nth-child(2) { left: 20%; animation-delay: 0.1s; background: #4ecdc4; }
		.confetti:nth-child(3) { left: 30%; animation-delay: 0.2s; background: #ffe66d; }
		.confetti:nth-child(4) { left: 40%; animation-delay: 0.3s; background: #a8e6cf; }
		.confetti:nth-child(5) { left: 50%; animation-delay: 0.4s; background: #ff8b94; }
		.confetti:nth-child(6) { left: 60%; animation-delay: 0.1s; background: #ffd3b6; }
		.confetti:nth-child(7) { left: 70%; animation-delay: 0.2s; background: #dcedc1; }
		.confetti:nth-child(8) { left: 80%; animation-delay: 0.3s; background: #a8dadc; }
		.confetti:nth-child(9) { left: 90%; animation-delay: 0s; background: #f1c0e8; }
		.confetti:nth-child(10) { left: 15%; animation-delay: 0.5s; background: #cfbaf0; }
		.confetti:nth-child(11) { left: 25%; animation-delay: 0.4s; background: #90dbf4; }
		.confetti:nth-child(12) { left: 35%; animation-delay: 0.3s; background: #ffaaa5; }
		.confetti:nth-child(13) { left: 45%; animation-delay: 0.2s; background: #ffd700; }
		.confetti:nth-child(14) { left: 55%; animation-delay: 0.1s; background: #98d8c8; }
		.confetti:nth-child(15) { left: 65%; animation-delay: 0s; background: #ff6f69; }
		.confetti:nth-child(16) { left: 75%; animation-delay: 0.5s; background: #b4e7ce; }
		.confetti:nth-child(17) { left: 85%; animation-delay: 0.4s; background: #f7cac9; }
		.confetti:nth-child(18) { left: 95%; animation-delay: 0.3s; background: #dec5e3; }
		.confetti:nth-child(19) { left: 5%; animation-delay: 0.2s; background: #9ddfd3; }
		.confetti:nth-child(20) { left: 50%; animation-delay: 0.1s; background: #ffcf9d; }
		.sort-list{ list-style:none; padding:0; margin:8px 0; display:grid; gap:8px; }
		.sort-item{ border:1px dashed var(--divider-color); padding:8px 10px; border-radius:8px; display:flex; align-items:center; gap:10px; background: color-mix(in srgb, var(--primary-color) 6%, transparent); }
		.sort-handle{ cursor: grab; opacity:.8; }
		.sort-item.dragover{ outline:2px solid var(--primary-color); }
		/* Admin shop responsive tweaks */
		.shop-audience{margin:8px 0}.shop-audience summary{cursor:pointer}.shop-audience label{display:flex;gap:6px;align-items:center;min-height:30px}.shop-audience input[type=checkbox]{width:auto}
		.shop-modal h3{ margin: 0 0 8px; }
		.shop-add-row{ display:flex; align-items:center; gap:12px; }
		.shop-add-left{ display:flex; align-items:center; gap:10px; flex:2 1 360px; }
		@media (max-width: 700px){
			.shop-add-row{ flex-direction: column; align-items: stretch; }
			.shop-add-left{ width:100%; flex:0 1 auto; align-items:stretch; }
			.shop-add-row .btn-primary{ width:100%; }
			.shop-modal .img-preview{ width:56px; height:56px; }
			/* Stack action buttons inside table rows */
			.shop-modal .table-wrap td [class^="btn"],
			.shop-modal .table-wrap td .btn-ghost,
			.shop-modal .table-wrap td .btn-primary,
			.shop-modal .table-wrap td .btn-danger{ width:100%; margin:2px 0; }
			/* Make actions cell grid for better stacking */
			.shop-modal .table-wrap tbody tr td:last-child{ display:grid; gap:6px; }
			/* Allow long titles/prices to wrap without overflow */
			.shop-modal .table-wrap tbody tr td{ align-items: flex-start; word-break: break-word; }
		}
		@media (max-width:700px){ .shop-modal .shop-add-left{ flex:0 1 auto !important; } }
		/* Child view */
		.header-row .chip{display:inline-flex;align-items:center;gap:4px}
		.header-row .tasks-left{background:var(--c4k-tasks_left_bg,var(--secondary-background-color));color:var(--c4k-tasks_left_text,var(--primary-text-color))}
		.header-row .overdue-count{background:var(--c4k-overdue_count_bg,var(--error-color));color:var(--c4k-overdue_count_text,white)}
		.header-row .shop-locked{background:var(--c4k-shop_locked_bg,var(--secondary-background-color));color:var(--c4k-shop_locked_text,var(--primary-text-color))}
		.header-row{ display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:12px; }
		.header-points{ display:inline-flex; align-items:center; gap:8px; padding:4px 10px; border-radius:999px; background: var(--c4k-kid-points-bg, color-mix(in srgb, var(--primary-color) 18%, transparent)); color: var(--c4k-kid-points-text, var(--primary-color)); font-weight:600; }
		.tasks{ display:grid; gap:12px; }
		.tasks.child-tasks-scroll{ max-height:min(72vh, 920px); overflow-y:auto; overflow-x:hidden; margin-right:-32px; padding-right:36px; scrollbar-gutter: stable; }
		@media (max-width:700px){ .tasks.child-tasks-scroll{ max-height:min(65vh, 760px); } }
		.cat-title{ font-weight:700; color: var(--secondary-text-color); margin: 6px 0 2px; padding-left:2px; }
		.task{ display:grid; grid-template-columns: auto minmax(0,1fr) auto; gap: 12px; align-items:center; padding: 12px; border: 1px solid var(--divider-color); border-radius: 14px; background: var(--card-background-color); }
		.task.no-icon{ grid-template-columns: minmax(0,1fr) auto; }
		.task > div, .bonus-subtask > div{ min-width:0; overflow-wrap:anywhere; }
		.task.no-icon .task-icon{ display:none; }
		.task:hover{ background: color-mix(in srgb, var(--primary-color) 6%, transparent); }
		.task-icon{ display:flex; align-items:center; justify-content:center; width: 48px; }
		.task-icon ha-icon{ --mdc-icon-size: 40px; width: 40px; height: 40px; opacity: .95; }
		.task-icon img{ width:40px; height:40px; }
		.title{ font-weight:700; }
		.task .title{ font-size: var(--c4k-kid-task-title-size, 1rem); }
		.title.completed{ text-decoration: line-through; }
		.meta{ color: var(--secondary-text-color); font-size: 12px; display:flex; flex-wrap:wrap; gap:10px; }
		.chip{ display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:600; }
		.notify-chips{ display:flex; flex-wrap:wrap; gap:6px; margin:6px 0 8px; }
		.notify-chip{ display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:600; background: color-mix(in srgb, var(--primary-color) 12%, transparent); color: var(--primary-text-color); }
		.notify-chip .chip-x{ border:0; background: transparent; color: inherit; padding:0; margin:0; line-height:1; font-size:14px; cursor:pointer; }
		.notify-empty{ color: var(--secondary-text-color); font-size: .9rem; }
		.chip-points{ background: var(--c4k-task-points-bg, color-mix(in srgb, var(--warning-color, #ff9800) 18%, transparent)); color: var(--c4k-task-points-text, var(--warning-color, #ff9800)); }
		.task .chip-points{ font-size: var(--c4k-kid-task-points-size, 12px); }
		.chip-deadline{ background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent); color: var(--secondary-text-color); }
		.chip-bonus{ background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent); color: var(--success-color, #43a047); }
		.chip-bonus-expired{ background: color-mix(in srgb, var(--error-color, #f44336) 18%, transparent); color: var(--error-color, #f44336); text-decoration: line-through; }
		.bonus-wrap{ --bonus-indent:clamp(20px, 8%, 64px); position:relative; width:calc(100% - var(--bonus-indent)); min-width:0; margin-left:var(--bonus-indent); margin-top:4px; margin-bottom:8px; }
		.bonus-link{ position:absolute; left:calc(-1 * var(--bonus-indent) + 8px); top:-4px; width:calc(var(--bonus-indent) - 10px); height:42px; border-left:2px solid var(--divider-color); border-bottom:2px solid var(--divider-color); border-bottom-left-radius:8px; opacity:.9; }
		.bonus-subtask{ display:grid; grid-template-columns: minmax(0,1fr) auto; column-gap:12px; row-gap:6px; align-items:center; width:100%; max-width:100%; box-sizing:border-box; padding:8px 10px; border:1px solid var(--divider-color); border-radius:14px; background: var(--card-background-color); }
		.bonus-subtask-title{ font-weight:600; margin-bottom:6px; }
		.bonus-subtask-title{ grid-column:1; margin-bottom:0; }
		.bonus-subtask-meta{ grid-column:1; display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
		.bonus-subtask-actions{ grid-column:2; grid-row:1 / -1; display:flex; justify-content:center; align-items:flex-end; }
		.bonus-subtask-actions button{ font-size: var(--c4k-kid-task-button-size, 14px); padding: .55em 1.05em; min-height: 2.4em; }
		@media (max-width:700px){
			.tasks.child-tasks-scroll{ margin-right:0; padding-right:4px; }
			.task, .task.no-icon{ grid-template-columns:minmax(0,1fr); }
			.task.has-icon{ grid-template-columns:auto minmax(0,1fr); }
			.task .actions{ grid-column:1 / -1; align-items:flex-start; }
			.bonus-subtask{ grid-template-columns:minmax(0,1fr); }
			.bonus-subtask-actions{ grid-column:1; grid-row:auto; justify-content:flex-start; }
		}
		.chore-layout { container: chores / inline-size; }
		.chore-grid { display:grid; gap:10px; }
		.chore-occurrence { min-width:0; container: chore / inline-size; }
		@container chore (max-width: 390px) {
			.chore-occurrence .task { grid-template-columns:minmax(0,1fr); }
			.chore-occurrence .task.has-icon { grid-template-columns:auto minmax(0,1fr); }
			.chore-occurrence .actions { grid-column:1/-1; align-items:start; }
			.chore-occurrence .bonus-subtask { grid-template-columns:minmax(0,1fr); }
			.chore-occurrence .bonus-subtask-actions { grid-column:1; grid-row:auto; justify-content:start; }
		}
		@container chores (min-width: 640px) {
			.chore-layout:not([data-columns="1"]) > .chore-grid,
			.chore-layout:not([data-columns="1"]) > table > tbody {
				display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px;
			}
			.chore-layout:not([data-columns="1"]) > table { display:block; width:100%; }
			.chore-layout:not([data-columns="1"]) > table > :is(thead,colgroup) { display:none; }
			.chore-layout:not([data-columns="1"]) > table > tbody > tr {
				display:block; padding:12px; border:1px solid var(--divider-color); border-radius:12px; box-sizing:border-box;
			}
			.chore-layout:not([data-columns="1"]) > table > tbody > tr > td {
				display:flex; flex-flow:row wrap; align-items:center; gap:6px; min-width:0; width:auto; padding:4px; border:0; text-align:start !important; overflow-wrap:anywhere;
			}
			.chore-layout:not([data-columns="1"]) > table > tbody > tr > td::before {
				content:attr(data-label); flex:0 0 30%; font-weight:600; color:var(--secondary-text-color);
			}
		}
		@container chores (min-width: 980px) {
			.chore-layout:is([data-columns="auto"],[data-columns="3"]) > .chore-grid,
			.chore-layout:is([data-columns="auto"],[data-columns="3"]) > table > tbody {
				grid-template-columns:repeat(3,minmax(0,1fr));
			}
		}
		.chore-occurrence.can-sort .task { position:relative; padding-left:46px; }
		.task-handle { position:absolute; left:6px; top:0; bottom:0; width:38px; min-height:0; padding:0; border:0; border-radius:10px; background:transparent; color:var(--secondary-text-color); display:flex; align-items:center; justify-content:center; cursor:grab; touch-action:none; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; }
		.chore-occurrence.dragging { position:relative; z-index:2; opacity:.9; filter:drop-shadow(0 6px 12px rgba(0,0,0,.3)); }
		.chore-occurrence.dragging .task-handle { cursor:grabbing; }
		.chore-occurrence.drop-target .task { outline:3px solid var(--primary-color); outline-offset:-1px; }
		.actions{ display:flex; gap:8px; }
		.task .actions button{ font-size: var(--c4k-kid-task-button-size, 14px); padding: .55em 1.05em; min-height: 2.4em; }
		.img-preview{ width:72px; height:72px; border-radius:10px; border:1px solid var(--divider-color); background: color-mix(in srgb, var(--primary-color) 6%, transparent); object-fit:cover; }
		.file-hidden{ display:none; }
		/* Child shop grid – responsive */
		.badge.status-awaiting_approval, .task .status-awaiting_approval, .bonus-subtask .status-awaiting_approval { background: var(--c4k-awaiting_approval_bg, color-mix(in srgb, var(--warning-color, #ffb300) 20%, transparent)); color: var(--c4k-awaiting_approval_text, var(--primary-text-color)); }
		.badge.status-taken, .task .status-taken, .bonus-subtask .status-taken { background: var(--c4k-taken_bg, color-mix(in srgb, var(--deep-orange-color, #ef6c00) 20%, transparent)); color: var(--c4k-taken_text, var(--primary-text-color)); }
		.badge.status-approved, .task .status-approved, .bonus-subtask .status-approved { background: var(--c4k-approved_bg, color-mix(in srgb, var(--success-color, #43a047) 20%, transparent)); color: var(--c4k-approved_text, var(--primary-text-color)); }
		.shop-grid{ display:grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap:12px; width:100%; box-sizing:border-box; }
		@media (max-width: 900px){
			.shop-grid{ grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
		}
		@media (max-width: 700px){
			.shop-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
		}
		@media (max-width: 420px){
			.shop-grid{ grid-template-columns: 1fr; }
			.shop-item .body button{ width:100%; }
		}
		.shop-item{ border: 1px solid var(--divider-color); border-radius: 12px; overflow:hidden; background: var(--card-background-color); display:flex; flex-direction:column; }
		.shop-item.is-buying .btn-primary{ animation: c4k-buy-pulse 0.75s ease; }
		.shop-item.is-bought{ animation: c4k-buy-pop 0.7s cubic-bezier(.2,.75,.2,1); }
		.shop-item.is-bought .btn-primary{ background: var(--success-color, #43a047); box-shadow: 0 0 0 2px color-mix(in srgb, var(--success-color, #43a047) 35%, transparent), 0 0 18px color-mix(in srgb, var(--success-color, #43a047) 45%, transparent); }
		@keyframes c4k-buy-pulse{
			0%{ transform: scale(1); box-shadow: 0 0 0 0 color-mix(in srgb, var(--primary-color) 45%, transparent); filter: brightness(1); }
			35%{ transform: scale(0.93); box-shadow: 0 0 0 10px color-mix(in srgb, var(--primary-color) 35%, transparent); filter: brightness(1.07); }
			100%{ transform: scale(1); box-shadow: 0 0 0 0 transparent; filter: brightness(1); }
		}
		@keyframes c4k-buy-pop{
			0%{ transform: scale(1); filter: saturate(1); }
			30%{ transform: scale(1.06); filter: saturate(1.3); }
			60%{ transform: scale(0.985); filter: saturate(1.1); }
			100%{ transform: scale(1); filter: saturate(1); }
		}
		.shop-item .img-wrap{ width:100%; aspect-ratio: 1/1; background: color-mix(in srgb, var(--primary-color) 6%, transparent); overflow:hidden; display:block; }
		.shop-item .img-wrap img{ width:100%; height:100%; object-fit:cover; display:block; }
		.shop-item .body{ padding:10px; display:flex; flex-direction:column; gap:8px; align-items:center; text-align:center; }
		.shop-item .title{ font-weight:700; text-align:center; }
		.shop-item .meta{ display:flex; justify-content:center; }

		/* Mobile/desktop togglers */
			.mobile-only{ display:none; }
			.mobile-only-grid{ display:none; }
			@media (max-width:700px){
				.mobile-only{ display:block; }
				.mobile-only-grid{ display:grid; gap:10px; }
				.desktop-only{ display:none !important; }
			}

		/* Admin shop mobile cards */
		.shop-admin-card{ border:1px solid var(--divider-color); border-radius:12px; padding:10px; background: var(--card-background-color); display:flex; flex-direction:column; gap:8px; overflow:hidden; }
		.shop-admin-head{ display:flex; align-items:center; gap:10px; flex-wrap: wrap; }
		.shop-admin-head img{ width:44px; height:44px; border-radius:8px; object-fit:cover; }
		.shop-admin-title{ font-weight:700; }
		.shop-admin-price{ font-weight:700; color: var(--warning-color, #ff9800); margin-top:2px; }
		.shop-admin-meta{ flex:1; display:flex; flex-direction:column; }
		.shop-admin-toggle{ margin-left:auto; display:flex; align-items:center; gap:6px; }
		.shop-admin-actions{ display:grid; grid-template-columns: 1fr; gap:6px; }
		.purchase-card{ border:1px solid var(--divider-color); border-radius:12px; padding:10px; background: var(--card-background-color); display:grid; gap:6px; }
		.kv{ display:flex; justify-content:space-between; gap:10px; }

		/* Reduce extra whitespace inside shop modal */
		.shop-audience{margin:8px 0}.shop-audience summary{cursor:pointer}.shop-audience label{display:flex;gap:6px;align-items:center;min-height:30px}.shop-audience input[type=checkbox]{width:auto}
		.shop-modal h3{ margin: 0 0 8px; }
		.shop-modal .row{ margin: 4px 0 !important; }
		.shop-modal .row.fields{ margin: 4px 0 !important; gap:6px !important; }
		.shop-modal .row.fields .form-field{ margin:0 !important; }
		.shop-modal .shop-add-row{ margin: 4px 0 !important; }
		.shop-modal .shop-add-left{ gap:8px; }
		@media (max-width:700px){ .shop-admin-toggle{ width:100%; justify-content:flex-end; } }
		/* Animations */
		@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
		/* Collapsible headers */
		.h3-row{ display:flex; align-items:center; gap:8px; }
		.collapsible{ display:inline-flex; align-items:center; gap:6px; cursor:pointer; user-select:none; }
		.chev{ transition: transform .2s ease; }
		.chev.rot{ transform: rotate(-90deg); }
	`; }

	constructor(){
		super();
		// Defaults
		this._mode = 'admin';
		this._childName = '';
		this._taskBusy = {};
		// Admin
		this._repeatDays = new Set();
		this._repeatAssign = new Set();
		this._repeatEnabled = false;
		this._weeklyEnabled = false;
		this._weeklyDay = 0;
		this._monthlyDay = 1;
		this._monthlyEnabled = false;
		this._editingTask = null;
		this._taskIcon = '';
		this._iconModalOpen = false;
		this._customIconModalOpen = false;
		this._customIconSearch = '';
		this._customIconPreview = '';
		this._customIconLabel = '';
		this._iconDisplayLimit = 200;
		this._taskCategories = new Set();
		this._openCategoriesMenu = false;
		this._taskBonusEnabled = false;
		this._taskBonusTitle = '';
		this._taskBonusPoints = '';
		this._newCategoryName = '';
		this._newCategoryColor = '';
		this._tasksModalOpen = false;
		this._shopModalOpen = false;
		this._shopTitle = ''; this._shopPrice = ''; this._shopImage = '';
		this._editItem = null; this._advItem = null; this._advSteps = [];
		this._touchedTitle = false; this._touchedPoints = false;
		this._openAssignMenuFor = null;
		this._openRepeatMenu = false;
		this._persistUntilDone = false;
		this._markOverdue = true;
		this._multiplePerDay = false;
		this._quickComplete = false;
		this._skipApproval = false;
		this._confirmDone = false;
		this._fastestWins = false;
		// Zimgar--
		this._taskTimeBonusEnabled = false;
		this._taskTimeBonusBefore = '';
		this._taskTimeBonusPoints = '';
		// Child
		this._shopOpen = false;
		this._viewingTaskDesc = null;
		// caches
		this._idTasks = null; this._idShop = null; this._idChild = null;
		try{ this._iconRecents = JSON.parse(localStorage.getItem('c4k_icn_recent')||'[]') || []; }catch{ this._iconRecents = []; }
		try{ this._customIcons = JSON.parse(localStorage.getItem('c4k_custom_icons')||'[]') || []; }catch{ this._customIcons = []; }
		this._iconSearch = '';
		this._availableIcons = [];
		// sorting (category order itself now comes from the backend - see
		// _catOrderResolved() - this only holds an in-progress drag draft)
		this._catOrderDraft = null;
		// collapsed sections
		try{ this._collapsed = JSON.parse(localStorage.getItem('c4k_admin_collapsed')||'{}') || {}; }catch{ this._collapsed = {}; }
		// completed timestamps
		try{ this._completed = JSON.parse(localStorage.getItem('c4k_completed_ts')||'{}') || {}; }catch{ this._completed = {}; }
		// child-only visual bonus progress (no backend persistence)
		try{ this._bonusVisual = JSON.parse(localStorage.getItem('c4k_bonus_visual')||'{}') || {}; }catch{ this._bonusVisual = {}; }
		
		// Bind storage listener
		this._storageListener = this._handleStorageChange.bind(this);
	}
	_normalizeScheduleFlags(){
		try{
			// Carry unfinished cannot be combined with weekly/monthly
			if (this._persistUntilDone){
				this._weeklyEnabled = false;
				this._monthlyEnabled = false;
			}
			// Weekly/monthly are mutually exclusive with repeat and with each other
			if (this._weeklyEnabled){
				this._monthlyEnabled = false;
				this._repeatEnabled = false;
				this._repeatDays = new Set();
				this._openRepeatMenu = false;
				this._persistUntilDone = false;
				this._markOverdue = true;
			}
			if (this._monthlyEnabled){
				this._weeklyEnabled = false;
				this._repeatEnabled = false;
				this._repeatDays = new Set();
				this._openRepeatMenu = false;
				this._persistUntilDone = false;
				this._markOverdue = true;
			}
			if (this._repeatEnabled){
				this._weeklyEnabled = false;
				this._monthlyEnabled = false;
			}
		}catch{ /* ignore */ }
	}

	connectedCallback() {
		super.connectedCallback();
		// Listen for localStorage changes from other tabs/cards
		window.addEventListener('storage', this._storageListener);
		// Also poll localStorage for changes (for same-page updates)
		this._storageInterval = setInterval(() => {
			try {
				const stored = JSON.parse(localStorage.getItem('c4k_completed_ts') || '{}');
				if (JSON.stringify(stored) !== JSON.stringify(this._completed)) {
					console.log('Detected completed timestamp changes, updating...');
					this._completed = stored;
					this.requestUpdate();
				}
				const bonusStored = JSON.parse(localStorage.getItem('c4k_bonus_visual') || '{}');
				if (JSON.stringify(bonusStored) !== JSON.stringify(this._bonusVisual)) {
					this._bonusVisual = bonusStored;
					this.requestUpdate();
				}
			} catch {}
		}, 1000);
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this._taskDrag?.finish(false);
		window.removeEventListener('storage', this._storageListener);
		if (this._storageInterval) {
			clearInterval(this._storageInterval);
		}
	}

	// Re-rendering would move other chores into the elements being dragged.
	// Finishing the drag requests the update that was held back.
	shouldUpdate() { return !this._taskDrag; }

	_handleStorageChange(e) {
		if (e.key === 'c4k_completed_ts' && e.newValue) {
			try {
				console.log('Storage event detected for completed timestamps');
				this._completed = JSON.parse(e.newValue);
				this.requestUpdate();
			} catch {}
		}
		if (e.key === 'c4k_bonus_visual') {
			try {
				this._bonusVisual = e.newValue ? JSON.parse(e.newValue) : {};
				this.requestUpdate();
			} catch {}
		}
	}

	updated(changedProps){
		if (this._confirmingDone && !this.renderRoot.querySelector('.confirm-done')) {
			this._confirmingDone = null;
		}
		if (this._shopOpen && this._mode === 'kid' && this._findChildSensor()?.attributes?.shop_progress?.locked) {
			this._shopOpen = false;
		}
		if (this._historyOpen && this._mode === 'admin' && changedProps.has('hass')) {
			const snapshot = this.hass?.states?.[this._idTasks];
			if (snapshot !== this._historySnapshot) this._loadHistory();
		}
		// Ensure CSS variables follow both config changes and backend state updates.
		if (changedProps?.has?.('hass') || changedProps?.has?.('config')){
			this._applyColorVars();
		}
	}

	setConfig(config){
		// config: { mode: 'admin' | 'kid', child?: 'Name' }
		this.config = config || {};
		this._mode = this.config.mode || 'admin';
		if (this._childName !== (this.config.child || '')) this._idChild = null;
		this._childName = this.config.child || '';
		this._applyColorVars();
	}

	_pointsEnabled(){
		try{
			const global = this._getBackendUiColors?.() || {};
			if (typeof global.enable_points === 'boolean') return global.enable_points;
		}catch{ /* ignore */ }
		return this.config?.enable_points !== false;
	}

	_confettiEnabled(){
		// Global only (admin card controls this); default ON.
		try{
			const global = this._getBackendUiColors?.() || {};
			if (typeof global.confetti_enabled === 'boolean') return global.confetti_enabled;
		}catch{ /* ignore */ }
		return true;
	}

	_isTaskBusy(taskId){
		const id = String(taskId ?? '');
		if (!id) return false;
		return !!(this._taskBusy && this._taskBusy[id]);
	}

	_setTaskBusy(taskId, busy){
		const id = String(taskId ?? '');
		if (!id) return;
		const cur = this._taskBusy || {};
		if (busy){
			if (cur[id]) return;
			this._taskBusy = { ...cur, [id]: true };
			return;
		}
		if (!cur[id]) return;
		const next = { ...cur };
		delete next[id];
		this._taskBusy = next;
	}

	_getBackendUiColors(){
		try{
			const states = this.hass?.states || {};
			let s = states['sensor.chores4kids_ui'];
			if (!s){
				s = Object.values(states).find(st=>{
					try{
						if (!st?.entity_id?.startsWith('sensor.')) return false;
						const a = st.attributes || {};
						return ('enable_points' in a) || ('start_task_bg' in a) || ('complete_task_bg' in a) || ('kid_points_bg' in a)
							|| ('task_done_bg' in a) || ('task_done_text' in a)
							|| ('start_task_text' in a) || ('complete_task_text' in a) || ('kid_points_text' in a)
							|| ('task_points_bg' in a) || ('task_points_text' in a)
							|| ('kid_task_title_size' in a) || ('kid_task_points_size' in a) || ('kid_task_button_size' in a)
							|| ('confetti_enabled' in a);
					}catch{ return false; }
				});
			}
			const a = s?.attributes || {};
			const out = {
				task_icons: a.task_icons || {},
				start_task_bg: a.start_task_bg,
				complete_task_bg: a.complete_task_bg,
				kid_points_bg: a.kid_points_bg,
				task_done_bg: a.task_done_bg,
				start_task_text: a.start_task_text,
				complete_task_text: a.complete_task_text,
				kid_points_text: a.kid_points_text,
				task_done_text: a.task_done_text,
				task_points_bg: a.task_points_bg,
				task_points_text: a.task_points_text,
				kid_task_title_size: a.kid_task_title_size,
				kid_task_points_size: a.kid_task_points_size,
				kid_task_button_size: a.kid_task_button_size,
			};
			for (const state of C4K_COLOR_STATES) {
				out[state + '_bg'] = a[state + '_bg'];
				out[state + '_text'] = a[state + '_text'];
			}
			if (typeof a.enable_points === 'boolean') out.enable_points = a.enable_points;
			if (typeof a.confetti_enabled === 'boolean') out.confetti_enabled = a.confetti_enabled;
			return out;
		}catch{ return {}; }
	}

	_applyColorVars(){
		try{
			const setVar = (name, value)=>{
				if (value) this.style.setProperty(name, String(value));
				else this.style.removeProperty(name);
			};
			const global = this._getBackendUiColors();
			for (const state of C4K_COLOR_STATES) {
				for (const part of ['bg', 'text']) {
					const key = state + '_' + part;
					setVar('--c4k-' + key, global[key] ?? this.config?.[key]);
				}
			}
			setVar('--c4k-start-task-bg', this.config?.start_task_bg || global.start_task_bg);
			setVar('--c4k-complete-task-bg', this.config?.complete_task_bg || global.complete_task_bg);
			setVar('--c4k-kid-points-bg', this.config?.kid_points_bg || global.kid_points_bg);
			setVar('--c4k-task-done-bg', this.config?.task_done_bg || global.task_done_bg);
			setVar('--c4k-start-task-text', this.config?.start_task_text || global.start_task_text);
			setVar('--c4k-complete-task-text', this.config?.complete_task_text || global.complete_task_text);
			setVar('--c4k-kid-points-text', this.config?.kid_points_text || global.kid_points_text);
			setVar('--c4k-task-done-text', this.config?.task_done_text || global.task_done_text);
			setVar('--c4k-task-points-bg', this.config?.task_points_bg || global.task_points_bg);
			setVar('--c4k-task-points-text', this.config?.task_points_text || global.task_points_text);
			// Font sizes are global (synced via integration)
			setVar('--c4k-kid-task-title-size', global.kid_task_title_size);
			setVar('--c4k-kid-task-points-size', global.kid_task_points_size);
			setVar('--c4k-kid-task-button-size', global.kid_task_button_size);
		}catch{ /* ignore */ }
	}

	_toggleRepeat(e){
		const enabled = !!(e?.target?.checked);
		this._repeatEnabled = enabled;
		if (enabled){
			this._weeklyEnabled = false;
			this._monthlyEnabled = false;
		}
		if (!enabled){
			this._repeatDays = new Set();
			this._repeatAssign = new Set();
			this._openRepeatMenu = false;
		}
		this._normalizeScheduleFlags();
		this.requestUpdate();
	}
	_toggleWeekly(e){
		const enabled = !!(e?.target?.checked);
		this._weeklyEnabled = enabled;
		if (enabled){
			this._monthlyEnabled = false;
			this._repeatEnabled = false;
			this._repeatDays = new Set();
			this._openRepeatMenu = false;
			// Weekly/monthly must not be used with carry unfinished
			this._persistUntilDone = false;
			this._markOverdue = true;
		}
		this._normalizeScheduleFlags();
		this.requestUpdate();
	}
	_toggleMonthly(e){
		const enabled = !!(e?.target?.checked);
		this._monthlyEnabled = enabled;
		if (enabled){
			this._weeklyEnabled = false;
			this._repeatEnabled = false;
			this._repeatDays = new Set();
			this._openRepeatMenu = false;
			// Weekly/monthly must not be used with carry unfinished
			this._persistUntilDone = false;
			this._markOverdue = true;
		}
		this._normalizeScheduleFlags();
		this.requestUpdate();
	}

	static getConfigElement(){ return document.createElement('chores4kids-card-editor'); }
	static getStubConfig(){ return { mode: 'admin' }; }

	getCardSize(){ return this._mode==='admin'? 8 : 3; }

	// Helpers
	_t(key, vars){ return c4kLocalize(key, this._locale(), vars, c4kSettings(this.hass).points_label); }
	_resolveUrl(url){
		if (!url) return '';
		if (String(url).startsWith('http') || String(url).startsWith('data:')) return url;
		try{
			const baseUrl = this.hass?.auth?.data?.hassUrl || '';
			if (baseUrl && String(url).startsWith('/')) {
				const base = baseUrl.endsWith('/') ? baseUrl.slice(0,-1) : baseUrl;
				return base + url;
			}
		}catch(e){}
		return url;
	}
	_statusLabel(s){ return this._t(`status.${s}`) || s; }
	_effectiveStatus(t){
		try{
			if (!t) return t?.status;
			if (!t?.fastest_wins) return t?.status;
			const claimedBy = t?.fastest_wins_claimed_by_child_id;
			const assignedTo = t?.assigned_to;
			if (claimedBy && assignedTo && claimedBy !== assignedTo) return 'taken';
			return t?.status;
		}catch{
			return t?.status;
		}
	}
	_renderDeadline(task){
		const date = task.due ? this._formatDueDate(task.due) : '';
		const value = [date, task.due_time].filter(Boolean).join(' · ');
		return value ? html`<span class="chip chip-deadline">${this._t('lbl.deadline',{date:value})}</span>` : '';
	}
	_renderStatusBadge(t){
		const st = this._effectiveStatus(t);
		const claimedByName = t?.fastest_wins_claimed_by_child_name || t?.fastest_wins_claimed_by_child_id;
		const tip = st==='taken' ? this._t('lbl.taken_by',{name: claimedByName||'—'}) : '';
		return html`<span class="badge status-${st}" title="${tip}">${this._statusLabel(st)}</span>${this._isTaskOverdue(t)? html` <span class="badge status-overdue">${this._t('status.overdue')}</span>`:''}`;
	}
	_autoAssignActive(task){
		try{
			const mode = String(task?.schedule_mode||'').toLowerCase();
			const d=Array.isArray(task?.repeat_days)? task.repeat_days:[];
			const ks = Array.isArray(task?.repeat_child_ids)? task.repeat_child_ids:[];
			const k=task?.repeat_child_id;
			const hasTargets = (ks.length>0 || !!k);
			const hasSchedule = (mode==='weekly' || mode==='monthly' || d.length>0);
			return hasSchedule && hasTargets;
		}catch{ return false; }
	}
	_isMonthlyDay(today, day){
		const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
		return today.getDate() === Math.min(day || 1, lastDay);
	}
	_isScheduledToday(task){
		try{
			const mode = String(task?.schedule_mode||'').toLowerCase();
			const today = new Date();
			if (mode === 'monthly') return this._isMonthlyDay(today, task.monthly_day);
			if (mode === 'weekly'){
				const jsDay = today.getDay(); // 0=Sun
				const weekdayMap = [6, 0, 1, 2, 3, 4, 5];
				const todayBackend = weekdayMap[jsDay];
				return todayBackend === (task.repeat_days?.[0] ?? 0);
			}
			const repeatDays = Array.isArray(task?.repeat_days) ? task.repeat_days : [];
			const jsDay = today.getDay();
			const weekdayMap = [6, 0, 1, 2, 3, 4, 5];
			const todayBackend = weekdayMap[jsDay];
			const map = ['mon','tue','wed','thu','fri','sat','sun'];
			const todayKey = map[todayBackend];
			return (repeatDays.includes(todayBackend) || repeatDays.includes(todayKey));
		}catch{ return false; }
	}
	_isTaskOverdue(task){ try{ if(task?.mark_overdue === false) return false; if(!task?.carried_over) return false; return task.carried_over === true; }catch{ return false; } }
	_isFromBeforeToday(task){
		try{
			const created = task?.created;
			if(!created) return false;
			const ms = new Date(created).getTime();
			if(!Number.isFinite(ms)) return false;
			const start = new Date();
			start.setHours(0,0,0,0);
			return ms < start.getTime();
		}catch{ return false; }
	}
	_locale(){ return c4kCardLocale(this.config?.language, this.hass); }
	_fmtDateTime(ts){
		try{
			const d = ts ? new Date(ts) : null;
			if (!d || isNaN(d.getTime())) return { formatted:'—', date:'—', time:'—' };
			const loc = this._locale();
			const time = new Intl.DateTimeFormat(loc, { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12: false }).format(d);
			const date = new Intl.DateTimeFormat(loc, { year:'numeric', month:'2-digit', day:'2-digit' }).format(d);
			const formatted = new Intl.DateTimeFormat(loc, { weekday:'short', day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23' }).format(d);
			return { formatted, date, time };
		}catch{
			const fallback = String(ts||'—');
			return { formatted: fallback, date: fallback, time: '—' };
		}
	}

	_parseDueToDate(due){
		try{
			if (!due) return null;
			let d;
			if (due instanceof Date){
				d = due;
			}else if (typeof due === 'string'){
				if (/^\d{4}-\d{2}-\d{2}$/.test(due)) d = new Date(`${due}T00:00:00`);
				else d = new Date(due);
			}else{
				return null;
			}
			if (!d || isNaN(d.getTime())) return null;
			// Normalize to local date (midnight)
			const local = new Date(d.getFullYear(), d.getMonth(), d.getDate());
			local.setHours(0,0,0,0);
			return local;
		}catch{ return null; }
	}
	_formatDueDate(due){
		try{
			const d = this._parseDueToDate(due);
			if (!d) return '—';
			const loc = this._locale();
			return new Intl.DateTimeFormat(loc, { year:'numeric', month:'short', day:'numeric' }).format(d);
		}catch{ return String(due||'—'); }
	}
	_formatDateISO(dateObj){
		try{
			const d = dateObj instanceof Date ? new Date(dateObj.getTime()) : null;
			if (!d || isNaN(d.getTime())) return '';
			d.setHours(0,0,0,0);
			const y = d.getFullYear();
			const m = String(d.getMonth()+1).padStart(2,'0');
			const day = String(d.getDate()).padStart(2,'0');
			return `${y}-${m}-${day}`;
		}catch{ return ''; }
	}
	_bonusByDateStr(task){
		try{
			const enabledRaw = task?.early_bonus_enabled;
			if (enabledRaw === false) return null;
			const days = Number(task?.early_bonus_days || 0);
			const points = Number(task?.early_bonus_points || 0);
			const dueDate = this._parseDueToDate(task?.due);
			const enabled = (enabledRaw === true) || (enabledRaw == null && (days > 0) && (points > 0));
			if (!enabled || !dueDate || !(days > 0) || !(points > 0)) return null;
			const by = new Date(dueDate.getTime());
			by.setDate(by.getDate() - days);
			return this._formatDueDate(by);
		}catch{ return null; }
	}
	_bonusByDateInfo(task){
		try{
			const enabledRaw = task?.early_bonus_enabled;
			if (enabledRaw === false) return null;
			const days = Number(task?.early_bonus_days || 0);
			const points = Number(task?.early_bonus_points || 0);
			const dueDate = this._parseDueToDate(task?.due);
			const enabled = (enabledRaw === true) || (enabledRaw == null && (days > 0) && (points > 0));
			if (!enabled || !dueDate || !(days > 0) || !(points > 0)) return null;

			const by = new Date(dueDate.getTime());
			by.setDate(by.getDate() - days);
			by.setHours(0,0,0,0);

			const toLocalDate = (ts)=>{
				try{
					if (ts == null) return null;
					let d;
					if (ts instanceof Date) d = ts;
					else if (typeof ts === 'number') d = new Date(ts < 1000000000000 ? ts * 1000 : ts);
					else d = new Date(ts);
					if (!d || isNaN(d.getTime())) return null;
					const local = new Date(d.getFullYear(), d.getMonth(), d.getDate());
					local.setHours(0,0,0,0);
					return local;
				}catch{ return null; }
			};

			const completedDate = toLocalDate(task?.completed_ts);
			const compareDate = completedDate || new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
			compareDate.setHours(0,0,0,0);

			return {
				dateStr: this._formatDueDate(by),
				expired: compareDate.getTime() > by.getTime(),
			};
		}catch{ return null; }
	}

	// Completed timestamp helpers
	_completedTsFor(task){ 
		try{ 
			// Prefer timestamp from task entity (stored in backend)
			const ts = task?.completed_ts || this._completed?.[task?.id]; 
			if(task?.status === 'awaiting_approval' && ts) {
				console.log('Getting timestamp for task', task.id, ':', ts);
			}
			return ts;
		}catch{ return undefined; } 
	}
	_takenTsFor(task){ try{ return task?.fastest_wins_claimed_ts; }catch{ return undefined; } }
	_displayedTsFor(task){
		try{
			return this._effectiveStatus(task)==='taken' ? (this._takenTsFor(task) || undefined) : this._completedTsFor(task);
		}catch{ return this._completedTsFor(task); }
	}
	_recordCompleted(taskId, ts){ try{ const map={...(this._completed||{})}; map[String(taskId)]=ts; this._completed=map; localStorage.setItem('c4k_completed_ts', JSON.stringify(map)); }catch{} }
	_clearCompleted(taskId){ try{ const map={...(this._completed||{})}; delete map[String(taskId)]; this._completed=map; localStorage.setItem('c4k_completed_ts', JSON.stringify(map)); }catch{} }

	// ===== CATEGORY SORTING HELPERS =====
	_catOrderResolved(){
		// Categories now arrive from the backend already in the admin's chosen
		// order (see the reorder_categories service, called from the sort
		// modal's save()) - use that directly instead of the old per-browser
		// localStorage override, which only ever matched on whichever single
		// device last saved it and left every other device/tablet on raw
		// (creation-order) list order (#37).
		const cats = this._store.categories||[];
		const NONE='__none__';
		const order = cats.map(c=> c.id);
		if (!order.includes(NONE)) order.push(NONE);
		return order;
	}
	_catRankForId(id){ const order=this._catOrderResolved(); const idx=order.indexOf(id); return idx>=0? idx : 9999; }
	_taskCatRank(t){ const ids=Array.isArray(t?.categories)? t.categories:[]; if(ids.length){ let best=9999; for(const cid of ids){ const r=this._catRankForId(cid); if(r<best) best=r; } return best; } return this._catRankForId('__none__'); }
	_sortTasks(list, withStatus=false){
		const parse=(x)=>{ try{ return x? new Date(x).getTime():0; }catch{return 0;} };
		const stWeight=(s)=> s==='awaiting_approval'?0: s==='in_progress'?1: s==='assigned'?2: 3;
		return [...list].sort((a,b)=>{
			const ra=this._taskCatRank(a), rb=this._taskCatRank(b);
			if (ra!==rb) return ra-rb;
			if (withStatus){ const sw=stWeight(a.status)-stWeight(b.status); if (sw!==0) return sw; return parse(b.created)-parse(a.created); }
			return String(a.title||'').localeCompare(String(b.title||''));
		});
	}
	_categoryById(id){ try{ return (this._store.categories||[]).find(c=> c.id===id); }catch{ return null; } }
	_normalizeHexColor(value){
		try{
			let v = String(value||'').trim().toLowerCase();
			if (!v) return '';
			if (!v.startsWith('#')) v = '#' + v;
			const m3 = v.match(/^#([0-9a-f]{3})$/);
			if (m3){ const s=m3[1]; return `#${s[0]}${s[0]}${s[1]}${s[1]}${s[2]}${s[2]}`; }
			if (/^#[0-9a-f]{6}$/.test(v)) return v;
			return '';
		}catch{ return ''; }
	}
	_colorInputValue(value){ return this._normalizeHexColor(value) || '#808080'; }
	_textColorForBg(bg){
		try{
			const hex = this._normalizeHexColor(bg);
			if (!hex) return '';
			const r = parseInt(hex.slice(1,3), 16);
			const g = parseInt(hex.slice(3,5), 16);
			const b = parseInt(hex.slice(5,7), 16);
			const lum = (0.299*r + 0.587*g + 0.114*b) / 255;
			return lum > 0.6 ? '#000000' : '#ffffff';
		}catch{ return ''; }
	}
	_renderCategoryChip(cat){
		try{
			const name = String(cat?.name||'').trim();
			if (!name) return '';
			const bg = this._normalizeHexColor(cat?.color);
			if (!bg) return html`<span class="chip">${name}</span>`;
			const fg = this._textColorForBg(bg) || 'var(--primary-text-color)';
			return html`<span class="chip" style="background:${bg}; color:${fg};">${name}</span>`;
		}catch{ return html``; }
	}
	_orderedCategories(ids){
		try{
			const cats=this._store.categories||[];
			const catMap=new Map(cats.map(c=>[c.id,c]));
			const clean=(ids||[]).filter(id=> catMap.has(id));
			const sorted=[...clean].sort((a,b)=> this._catRankForId(a)-this._catRankForId(b));
			return sorted.map(id=> catMap.get(id)).filter(Boolean);
		}catch{ return []; }
	}
	_orderedCategoryNames(ids){ const cats=this._store.categories||[]; const catMap=new Map(cats.map(c=>[c.id,c.name])); const clean=(ids||[]).filter(id=> catMap.has(id)); const sorted=[...clean].sort((a,b)=> this._catRankForId(a)-this._catRankForId(b)); return sorted.map(id=> catMap.get(id)); }

	// ===== STORE =====
	get _store(){
		const states = this.hass?.states || {};
		const children = Object.values(states)
			.filter((s)=> s && s.entity_id?.startsWith('sensor.') && s.attributes?.child_id && (s.attributes?.slug !== undefined))
			.map((s)=> ({ id: s.attributes.child_id, name: s.attributes.name, slug: s.attributes.slug, points: Number(s.state||0), tasks: s.attributes.tasks||[] }));
		// tasks
		let allTasksSensor = this._idTasks && states[this._idTasks];
		if (!allTasksSensor){ allTasksSensor = Object.values(states).find((s)=> s?.entity_id?.includes('chores4kids_tasks') && s.attributes?.tasks); if (allTasksSensor?.entity_id) this._idTasks = allTasksSensor.entity_id; }
		const allTasks = allTasksSensor?.attributes?.tasks || [];
		const categories = allTasksSensor?.attributes?.categories || [];
		// shop
		let shopSensor = this._idShop && states[this._idShop];
		if (!shopSensor){ shopSensor = Object.values(states).find((s)=> s?.entity_id?.includes('chores4kids_shop')); if (shopSensor?.entity_id) this._idShop = shopSensor.entity_id; }
		const items = shopSensor?.attributes?.items || [];
		const purchases = shopSensor?.attributes?.purchases || [];
		return { children, allTasks, items, purchases, categories };
	}

	// ===== RENDER =====
	render(){
		if (this._mode==='admin' && !this._canManage()) return html`<ha-card><div class="card-content">${this._t('parent.access_required')}</div></ha-card>`;
		return this._mode==='admin' ? this._renderAdmin() : (this._mode==='kid' ? this._renderChild() : this._renderOverviewOnly());
	}

	_isCollapsed(key){ try{ return !!(this._collapsed && this._collapsed[key]); }catch{ return false; } }
	_toggleSection(key){ const next={ ...(this._collapsed||{}) }; next[key]=!this._isCollapsed(key); this._collapsed=next; try{ localStorage.setItem('c4k_admin_collapsed', JSON.stringify(next)); }catch{} this.requestUpdate(); }

	// ------- ADMIN VIEW -------
	_hasBonusTask(t){
		const bonusTitle = String(t?.bonus_title||'').trim();
		const bonusPoints = Number(t?.bonus_points||0);
		return !!t?.bonus_enabled || !!bonusTitle || bonusPoints > 0;
	}

	_getBonusVisualState(t){
		try{
			if (!(t?.status === 'awaiting_approval' || t?.status === 'approved')) return 'assigned';
			if (t?.bonus_approved) return 'done';
			if (t?.bonus_completed_ts) return 'done';
			const id = String(t?.id||'');
			if (!id) return 'assigned';
			const cur = this._bonusVisual || {};
			const state = String(cur[id]||'assigned');
			return state === 'in_progress' ? 'in_progress' : 'assigned';
		}catch{ return 'assigned'; }
	}

	_setBonusVisualState(taskId, state){
		const id = String(taskId||'');
		if (!id) return;
		const next = { ...(this._bonusVisual||{}), [id]: String(state||'assigned') };
		this._bonusVisual = next;
		try{ localStorage.setItem('c4k_bonus_visual', JSON.stringify(next)); }catch{}
		this.requestUpdate();
	}

	async _onChildBonusVisualClick(t){
		if (!t?.id) return;
		if (!(t.status === 'awaiting_approval' || t.status === 'approved')) return;
		const cur = this._getBonusVisualState(t);
		if (cur === 'assigned') return this._setBonusVisualState(t.id, 'in_progress');
		if (cur !== 'in_progress') return;
		if (t.confirm_done) return this._askIfDone(t, true);
		return this._completeBonus(t);
	}

	async _completeBonus(t){
		if (this._isTaskBusy(t.id)) return;
		this._setTaskBusy(t.id, true);
		try{
			if (!t?.bonus_completed_ts){
				await this.hass.callService('chores4kids','complete_bonus_task',{ task_id: t.id, completed_ts: Date.now() });
				t.bonus_completed_ts = Date.now();
			}
			this._setBonusVisualState(t.id, 'done');
			this._playCompletionSound();
			if (this._confettiEnabled()) this._triggerConfetti();
		} catch(err){
			console.error('Failed to complete bonus task:', err);
			const msg = String(err?.message || err || 'Unknown error');
			alert(this._t('alert.bonus_failed',{error:msg}));
		} finally {
			this._setTaskBusy(t.id, false);
		}
	}

	async _approveBonusOnly(t){
		if(!t?.id) return;
		if(!this._hasBonusTask(t)) return;
		if (this._isTaskBusy(t.id)) return;
		this._setTaskBusy(t.id, true);
		try{
			if (!t?.bonus_completed_ts){
				await this.hass.callService('chores4kids','complete_bonus_task',{ task_id: t.id, completed_ts: Date.now() });
			}
			await this.hass.callService('chores4kids','approve_bonus_task',{ task_id: t.id });
			this._setBonusVisualState(t.id, 'done');
		} finally {
			this._setTaskBusy(t.id, false);
		}
	}

	async _approveMainAndBonus(t){
		if(!t?.id) return;
		if (this._isTaskBusy(t.id)) return;
		this._setTaskBusy(t.id, true);
		try{
			if (!await this._approve(t, true)) return;
			if (this._reassignTask?.id === t.id) return;
			if (!this._hasBonusTask(t)) return;
			if (!t?.bonus_completed_ts){
				await this.hass.callService('chores4kids','complete_bonus_task',{ task_id: t.id, completed_ts: Date.now() });
			}
			await this.hass.callService('chores4kids','approve_bonus_task',{ task_id: t.id });
			this._setBonusVisualState(t.id, 'done');
		} finally {
			this._setTaskBusy(t.id, false);
		}
	}

	_renderAwaitingApproveBtns(t){
		if (!this._hasBonusTask(t)){
			return html`<button class="btn-primary" ?disabled=${this._isTaskBusy(t.id)} @click=${(e)=>{ e?.stopPropagation?.(); this._approve(t); }}>${this._t('btn.approve')}</button>`;
		}
		return html`
			<button class="btn-primary" ?disabled=${this._isTaskBusy(t.id)} @click=${(e)=>{ e?.stopPropagation?.(); this._approveMainAndBonus(t); }}>${this._t('btn.approve_all')}</button>
			<button class="btn-ghost" ?disabled=${this._isTaskBusy(t.id)} @click=${(e)=>{ e?.stopPropagation?.(); this._approve(t); }}>${this._t('btn.approve_partial')}</button>
		`;
	}

	_renderAwaitingActions(t){
		if (!this._hasBonusTask(t)){
			return html`${this._renderAwaitingApproveBtns(t)}
				<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'assigned')}>${this._t('btn.back')}</button>
				<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>`;
		}
		return html`
			<div class="awaiting-actions">
				<div class="awaiting-row">
					${this._renderAwaitingApproveBtns(t)}
				</div>
				<div class="awaiting-row">
					<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'assigned')}>${this._t('btn.back')}</button>
					<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
				</div>
			</div>
		`;
	}

	_renderBonusApproveBtn(t){
		if (!this._hasBonusTask(t)) return '';
		if (!!t?.bonus_approved) return html`<span class="chip status-approved">✓ ${this._t('lbl.bonus')}</span>`;
		if (t?.status === 'awaiting_approval') return '';
		if (t?.status !== 'approved') return '';
		return html`<button class="btn-primary" ?disabled=${this._isTaskBusy(t.id)} @click=${()=>this._approveBonusOnly(t)}>${this._t('btn.approve_bonus')}</button>`;
	}
	_renderUndoBtn(t){
		if (t?.status !== 'approved' || !t.assigned_to) return '';
		return html`<button class="btn-ghost" ?disabled=${this._isTaskBusy(t.id)} @click=${()=>this._undoApproval(t)}>${this._t('btn.undo')}</button>`;
	}
	async _undoApproval(t){
		if (this._isTaskBusy(t.id) || !confirm(this._t('confirm.undo_approval',{title:t.title,name:t.assigned_to_name||''}))) return;
		this._setTaskBusy(t.id, true);
		try{
			await this.hass.callService('chores4kids','undo_approval',{ task_id: t.id });
			this._clearCompleted(t.id);
			this._setBonusVisualState(t.id, 'assigned');
		} catch {
			alert(this._t('undo_approval.failed'));
		} finally {
			this._setTaskBusy(t.id, false);
		}
	}
	async _loadHistory() {
		const request = this._historyRequest = (this._historyRequest || 0) + 1;
		this._historySnapshot = this.hass?.states?.[this._idTasks];
		this._historyRows = null;
		this._historyError = false;
		this.requestUpdate();
		try {
			const {response} = await this.hass.callWS({
				type:'call_service', domain:'chores4kids', service:'get_activity_history', return_response:true,
				service_data:{start:this._historyStart, end:this._historyEnd}
			});
			if (this._historyRequest !== request) return;
			this._historyStart = response.start;
			this._historyEnd = response.end;
			this._historyRows = response.entries;
		} catch {
			if (this._historyRequest !== request) return;
			this._historyError = true;
		}
		this.requestUpdate();
	}

	_renderHistory() {
		const toggle = () => {
			this._historyOpen = !this._historyOpen;
			if (this._historyOpen) this._loadHistory();
			this.requestUpdate();
		};
		const columns = ['shop.date','shop.child','ph.title','th.status'];
		if (this._pointsEnabled()) columns.push('th.points');
		const formatter = new Intl.DateTimeFormat(this._locale(), {
			timeZone:this.hass?.config?.time_zone, dateStyle:'medium', timeStyle:'short'
		});
		return html`<h3><button type="button" class="btn-ghost" aria-expanded=${!!this._historyOpen} @click=${toggle}>
			${this._t('history.title')}</button></h3>
			${this._historyOpen ? html`<div class="row">
				<label>${this._t('history.from')} <input type="date" .value=${this._historyStart || ''} max=${this._historyEnd || ''}
					@change=${e=>{this._historyStart=e.target.value; this._loadHistory();}}></label>
				<label>${this._t('history.through')} <input type="date" .value=${this._historyEnd || ''} min=${this._historyStart || ''}
					@change=${e=>{this._historyEnd=e.target.value; this._loadHistory();}}></label>
				<button class="btn-ghost" @click=${()=>this._loadHistory()}>${this._t('history.refresh')}</button>
			</div>
			${this._historyRows?.length ? html`<div class="table-wrap"><table><thead><tr>
				${columns.map(key=>html`<th>${this._t(key)}</th>`)}
			</tr></thead><tbody>${this._historyRows.map(row=>html`<tr>
				<td data-label=${this._t('shop.date')}>${formatter.format(row.completed_ts)}</td>
				<td data-label=${this._t('shop.child')}>${row.child_name}</td>
				<td data-label=${this._t('ph.title')}>${row.title}${row.bonus_title ? ' · '+this._t('lbl.bonus')+' · '+row.bonus_title : ''}</td>
				<td data-label=${this._t('th.status')}><span class="badge status-${row.status}">${this._statusLabel(row.status)}</span></td>
				${this._pointsEnabled() ? html`<td data-label=${this._t('th.points')}>${row.points ?? '—'}</td>` : ''}
			</tr>`)}</tbody></table></div>` : html`<p role="status">${this._t(this._historyError ? 'history.error' : this._historyRows ? 'history.empty' : 'history.loading')}</p>`}` : ''}`;
	}

	_renderAdmin(){
		const { children } = this._store; const totalKids = children.length;
		const pointsEnabled = this._pointsEnabled();
		const showScoreboard = pointsEnabled && (this.config?.show_scoreboard !== false);
		const sections = this.config?.admin_sections;
		const customized = Array.isArray(sections);
		const visible = key => !customized || sections.includes(key);
		return html`
			<ha-card header="${this._t('card.admin_title')}">
				<div class="card-content">
					<details @toggle=${e=>{
						if (this._settingsOpen!==e.target.open) { this._settingsOpen=e.target.open; this.requestUpdate(); }
					}}>
						<summary>${this._t('parent.settings')}</summary>
						${this._settingsOpen ? html`<chores4kids-card-editor .hass=${this.hass} .sharedOnly=${true}></chores4kids-card-editor>` : ''}
					</details>
					${visible('children') ? html`
					<div class="row">
						<input placeholder="${this._t('input.new_child_name')}" .value=${this._name||''} @input=${(e)=>this._name=e.target.value} />
						<button class="btn-primary" @click=${this._addChild}>${this._t('btn.add_child')}</button>
						${pointsEnabled && !customized ? html`<button class="btn-ghost" style="margin-left:auto; min-height:40px;" @click=${()=>this._shopModalOpen=true}>${this._t('shop.open')}</button>` : ''}
					</div>

					<div class="list section">
						<h3 class="h3-row">
							<span class="collapsible" @click=${()=>this._toggleSection('children')}><ha-icon class="chev ${this._isCollapsed('children')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('section.children')} (${totalKids})</span>
						</h3>
						${this._isCollapsed('children')? '' : html`<div class="table-wrap"><table class="table-center">
							<thead><tr><th>${this._t('th.name')}</th>${pointsEnabled ? html`<th>${this._t('th.points')}</th>`:''}<th>${this._t('th.pending')}</th><th>${this._t('th.actions')}</th></tr></thead>
							<tbody>
								${children.map((c)=> html`
									<tr>
										<td data-label="${this._t('th.name')}">${c.name}</td>
										${pointsEnabled ? html`<td data-label="${this._t('th.points')}"><b>${c.points}</b></td>`:''}
										<td data-label="${this._t('th.pending')}"><span class="badge status-awaiting_approval">${(c.tasks||[]).filter(t=>t.status==="awaiting_approval").length}</span></td>
										<td data-label="${this._t('th.actions')}">
											<button class="btn-ghost" @click=${()=>this._promptRename(c)}>${this._t('btn.rename')}</button>
											${pointsEnabled ? html`<button class="btn-ghost" @click=${()=>this._openPoints(c)}>${this._t('btn.add_points')}</button>`:''}
											${pointsEnabled ? html`<button class="btn-ghost" @click=${()=>this._resetPoints(c)}>${this._t('btn.reset_points')}</button>`:''}
											<button class="btn-danger" @click=${()=>this._removeChild(c)}>${this._t('btn.delete')}</button>
										</td>
									</tr>
								`)}
							</tbody>
						</table></div>`}
					</div>
					` : ''}

					${visible('categories') ? html`
					<hr />

					<!-- Categories management -->
					<div class="list section">
						<h3 class="h3-row">
							<span class="collapsible" @click=${()=>this._toggleSection('categories')}><ha-icon class="chev ${this._isCollapsed('categories')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('section.categories')} (${(this._store.categories||[]).length})</span>
						</h3>
						${this._isCollapsed('categories')? '' : html`<div class="row">
							<input placeholder="${this._t('input.new_category_name')}" .value=${this._newCategoryName||''} @input=${(e)=> this._newCategoryName = e.target.value} />
							<div class="color-cell" style="flex:0 0 auto; align-items:center;">
								<input type="color" .value=${this._colorInputValue(this._newCategoryColor)} @change=${(e)=>{ this._newCategoryColor = e?.target?.value || ''; }} />
							</div>
							<button class="btn-ghost" @click=${this._addCategory}>${this._t('btn.add_category')}</button>
						</div>
						<div class="table-wrap"><table class="table-center">
							<thead><tr><th>${this._t('th.name')}</th><th>${this._t('th.color')}</th><th>${this._t('th.actions')}</th></tr></thead>
							<tbody>
								${(this._store.categories||[]).map(cat=> html`
									<tr>
										<td data-label="${this._t('th.name')}">${cat.name}</td>
										<td data-label="${this._t('th.color')}">
											<div class="color-cell">
												<input type="color" .value=${this._colorInputValue(cat?.color)} @change=${(e)=>this._setCategoryColor(cat, e)} />
											</div>
										</td>
										<td data-label="${this._t('th.actions')}">
											<button class="btn-ghost" @click=${()=> this._promptRenameCategory(cat)}>${this._t('btn.rename')}</button>
											<button class="btn-danger" @click=${()=> this._deleteCategory(cat)}>${this._t('btn.delete')}</button>
										</td>
									</tr>
								`)}
							</tbody>
						</table></div>`}
					</div>
					` : ''}

					${visible('create') || (visible('tasks') && this._editingTask) ? html`
					<hr />
					<h3 class="h3-row"><span class="collapsible" @click=${()=>this._toggleSection('newtask')}><ha-icon class="chev ${this._isCollapsed('newtask')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('section.new_task')}</span></h3>
					${!this._editingTask && this._isCollapsed('newtask')? '' : html`<div class="row fields">
						<div class="form-field title">
							<input class="${this._showTitleError? 'invalid':''}" placeholder="${this._t('ph.title')}" .value=${this._taskTitle||''} @input=${e=>{this._taskTitle=e.target.value; this.requestUpdate();}} />
							<div class="error-space">${this._showTitleError? html`<span class="error-text">${this._t('err.title_required')}</span>`:''}</div>
						</div>
						${pointsEnabled ? html`
							<div class="form-field points">
								<input class="${this._showPointsError? 'invalid':''}" type="number" placeholder="${this._t('ph.points')}" .value=${this._taskPoints||''} @input=${e=>{this._taskPoints=e.target.value; this.requestUpdate();}} />
								<div class="error-space">${this._pointsErrorKey? html`<span class="error-text">${this._t(this._pointsErrorKey)}</span>`:''}</div>
							</div>
						` : ''}
					</div>
					<label class="row">${this._t('task.due_time')}
						<input type="time" .value=${this._taskDueTime || ''} @input=${e=>this._taskDueTime=e.target.value}>
					</label>
					${pointsEnabled ? html`<label class="row"><input type="checkbox" .checked=${!!this._penaltyEnabled}
						@change=${e=>this._penaltyEnabled=e.target.checked}> ${this._t('penalty.enable')}</label>
						${this._penaltyEnabled ? html`<div class="row fields">
							<label>${this._t('th.points')} <input type="number" min="1" step="1" .value=${String(this._penaltyAmount ?? 1)} @input=${e=>this._penaltyAmount=e.target.value}></label>
							<label>${this._t('shop.time')} <input type="time" .value=${this._penaltyTime || ''} @input=${e=>this._penaltyTime=e.target.value}></label>
						</div>` : ''}` : ''}
					<div class="row"><textarea rows="2" placeholder="${this._t('ph.description')}" .value=${this._taskDesc||''} @input=${e=>this._taskDesc=e.target.value}></textarea></div>
					<div class="row">
						<div style="flex:1 1 260px;">
							<div style="font-size:.9rem; color: var(--secondary-text-color); margin-bottom:4px;">${this._t('ph.categories')}</div>
							<div class="multi-dd" @click=${(e)=>{ e.stopPropagation(); this._openCategoriesMenu = !this._openCategoriesMenu; }}>
								<div class="box">
									<span class="multi-dd-value ${this._taskCategories && this._taskCategories.size ? '' : 'placeholder'}">
										${(()=>{ const ids=this._taskCategories||new Set(); const names=(this._store.categories||[]).filter(c=> ids.has(c.id)).map(c=>c.name); return names.length? (names.slice(0,2).join(', ')+(names.length>2?` +${names.length-2}`:'')) : this._t('select.categories'); })()}
									</span>
									<ha-icon icon="mdi:chevron-down"></ha-icon>
								</div>
								${this._openCategoriesMenu ? html`
									<div class="multi-dd-menu" @click=${e=> e.stopPropagation()}>
										${(this._store.categories||[]).map(c=> html`<label><input type="checkbox" .checked=${this._taskCategories?.has?.(c.id)} @change=${(e)=>{ const s=this._taskCategories instanceof Set? this._taskCategories : new Set(this._taskCategories||[]); if(e.target.checked){ s.add(c.id);}else{ s.delete(c.id);} this._taskCategories=s; this.requestUpdate(); }} /><span>${c.name}</span></label>`) }
									</div>
								` : ''}
							</div>
						</div>
					</div>
					<div class="row" style="justify-content:flex-start; align-items:flex-start;">
						<div style="flex:1 1 520px; min-width:260px;">
							<div style="display:flex; flex-direction:column; gap:6px; align-items:flex-start;">
								${pointsEnabled ? html`
									<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
										<input style="margin:0;" type="checkbox" .checked=${!!this._taskEarlyBonusEnabled} @change=${e=>{ this._taskEarlyBonusEnabled = !!e.target.checked; this.requestUpdate(); }} />
										<span style="white-space:nowrap;">${this._t('ui.early_bonus_enabled')}</span>
									</label>
									<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
										<input style="margin:0;" type="checkbox" .checked=${!!this._taskBonusEnabled} @change=${e=>{ this._taskBonusEnabled = !!e.target.checked; this.requestUpdate(); }} />
										<span style="white-space:nowrap;">${this._t('ui.bonus_task')}</span>
									</label>
									${this._taskBonusEnabled ? html`
										<div style="width:100%;">
											<div class="row fields" style="margin-top:4px;">
												<div class="form-field">
													<input placeholder="${this._t('ph.bonus_title')}" .value=${this._taskBonusTitle||''} @input=${e=>{ this._taskBonusTitle=e.target.value; this.requestUpdate(); }} />
												</div>
												<div class="form-field">
													<input type="number" min="0" step="1" placeholder="${this._t('ph.bonus_points')}" .value=${this._taskBonusPoints||''} @input=${e=>{ this._taskBonusPoints=e.target.value; this.requestUpdate(); }} />
												</div>
											</div>
										</div>
									` : ''}
									${(!!this._taskEarlyBonusEnabled || this._penaltyEnabled || String(this._taskDue||'').trim()) ? html`
										<div style="width:100%;">
											<div class="row fields" style="margin-top:4px;">
												<div class="form-field">
													<input type="date" placeholder="${this._t('ph.due')}" ?disabled=${(!!this._taskEarlyBonusEnabled) && (!!this._repeatEnabled || !!this._weeklyEnabled || !!this._monthlyEnabled)} .value=${this._taskDue||''} @input=${e=>{ this._taskDue=e.target.value; this.requestUpdate(); }} />
													<div class="error-space">${((!!this._taskEarlyBonusEnabled) && (!!this._repeatEnabled || !!this._weeklyEnabled || !!this._monthlyEnabled)) ? html`<span class="error-text">${this._t('warn.schedule_overrides_due')}</span>` : ''}</div>
												</div>
												${this._taskEarlyBonusEnabled ? html`
													<div class="form-field">
														<input type="number" min="0" step="1" placeholder="${this._t('ph.early_bonus_days')}" .value=${this._taskEarlyBonusDays||''} @input=${e=>{ this._taskEarlyBonusDays=e.target.value; this.requestUpdate(); }} />
													</div>
												` : html`<div class="form-field"></div>`}
											</div>
											${this._taskEarlyBonusEnabled ? html`
												<div class="row fields">
													<div class="form-field">
														<input type="number" min="0" step="1" placeholder="${this._t('ph.early_bonus_points')}" .value=${this._taskEarlyBonusPoints||''} @input=${e=>{ this._taskEarlyBonusPoints=e.target.value; this.requestUpdate(); }} />
													</div>
													<div class="form-field"></div>
												</div>
											` : ''}
										</div>
									` : ''}
								` : ''}
									<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
									<input style="margin:0;" type="checkbox" .checked=${!!this._taskTimeBonusEnabled}
										@change=${e=>{ this._taskTimeBonusEnabled = !!e.target.checked; this.requestUpdate(); }} />
									<span style="white-space:nowrap;">${this._t('ui.time_bonus_enabled')}</span>
									</label>

									${this._taskTimeBonusEnabled ? html`
									<div style="width:100%;">
										<div class="row fields" style="margin-top:4px;">
										<div class="form-field">
											<input placeholder="${this._t('ph.time_bonus_before')}" .value=${this._taskTimeBonusBefore||''}
											@input=${e=>{ this._taskTimeBonusBefore = e.target.value; this.requestUpdate(); }} />
										</div>
										<div class="form-field">
											<input type="number" min="0" step="1" placeholder="${this._t('ph.time_bonus_points')}" .value=${this._taskTimeBonusPoints||''}
											@input=${e=>{ this._taskTimeBonusPoints = e.target.value; this.requestUpdate(); }} />
										</div>
										</div>
									</div>
									` : ''}
									<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
																	<input style="margin:0;" type="checkbox" .checked=${!!this._persistUntilDone} ?disabled=${!!this._weeklyEnabled || !!this._monthlyEnabled} @change=${e=>{ this._persistUntilDone = !!e.target.checked; this._normalizeScheduleFlags(); this.requestUpdate(); }} />
																	<span style="white-space:nowrap;">${this._t('ui.persist_until_done')}</span>
																</label>
																${this._persistUntilDone ? html`
																	<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin-left:24px; font-size:.9rem; width:fit-content; text-align:left;">
																		<input style="margin:0;" type="checkbox" .checked=${this._markOverdue!==false} @change=${e=>{ this._markOverdue = !!e.target.checked; this.requestUpdate(); }} />
																		<span style="white-space:nowrap;">${this._t('ui.mark_overdue')}</span>
																	</label>
																` : ''}
								<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
									<input style="margin:0;" type="checkbox" .checked=${!!this._multiplePerDay} @change=${e=>{ this._multiplePerDay = !!e.target.checked; }} />
									<span style="white-space:nowrap;">${this._t('ui.multiple_per_day')}</span>
								</label>
								<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
									<input style="margin:0;" type="checkbox" .checked=${!!this._quickComplete} @change=${e=>{ this._quickComplete = !!e.target.checked; }} />
									<span style="white-space:nowrap;">${this._t('ui.quick_complete')}</span>
								</label>
								<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
									<input style="margin:0;" type="checkbox" .checked=${!!this._skipApproval} @change=${e=>{ this._skipApproval = !!e.target.checked; }} />
									<span style="white-space:nowrap;">${this._t('ui.skip_approval')}</span>
								</label>
								<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
									<input style="margin:0;" type="checkbox" .checked=${!!this._confirmDone} @change=${e=>{ this._confirmDone = !!e.target.checked; }} />
									<span>${this._t('ui.confirm_done')}</span>
								</label>
								<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
									<input style="margin:0;" type="checkbox" .checked=${!!this._fastestWins} @change=${e=>{ this._fastestWins = !!e.target.checked; }} />
									<span style="white-space:nowrap;">${this._t('ui.fastest_wins')}</span>
								</label>
								<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
																	<input style="margin:0;" type="checkbox" .checked=${!!this._repeatEnabled} ?disabled=${(!!this._weeklyEnabled || !!this._monthlyEnabled) && !this._repeatEnabled} @change=${this._toggleRepeat} />
									<span style="white-space:nowrap;">${this._t('repeat.enable')}</span>
								</label>
																<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
																	<input style="margin:0;" type="checkbox" .checked=${!!this._weeklyEnabled} ?disabled=${!!this._persistUntilDone || ((!!this._repeatEnabled || !!this._monthlyEnabled) && !this._weeklyEnabled)} @change=${this._toggleWeekly} />
																	<span style="white-space:nowrap;">${this._t('schedule.weekly')}</span>
																</label>
																<label style="display:flex; align-items:center; justify-content:flex-start; gap:8px; margin:0; font-size:.95rem; width:fit-content; text-align:left;">
																	<input style="margin:0;" type="checkbox" .checked=${!!this._monthlyEnabled} ?disabled=${!!this._persistUntilDone || ((!!this._repeatEnabled || !!this._weeklyEnabled) && !this._monthlyEnabled)} @change=${this._toggleMonthly} />
																	<span style="white-space:nowrap;">${this._t('schedule.monthly')}</span>
																</label>
							</div>
															${this._weeklyEnabled ? html`
															<label>${this._t('schedule.weekly_day')}
															    <select class="weekly-day" @change=${e=>{ this._weeklyDay = Number(e.target.value); this.requestUpdate(); }}>
															        ${['mon','tue','wed','thu','fri','sat','sun'].map((key, day)=>html`<option value=${day} .selected=${day === this._weeklyDay}>${this._t('repeat.days.'+key)}</option>`)}
															    </select>
															</label>` : ''}
															${this._monthlyEnabled ? html`
															<label>${this._t('schedule.monthly_day')}
															    <select @change=${e=>{ this._monthlyDay = Number(e.target.value); this.requestUpdate(); }}>
															        ${Array.from({length:31}, (_, i)=>i+1).map(day=>html`<option value=${day} .selected=${day === this._monthlyDay}>${day}</option>`)}
															    </select>
															</label>` : ''}
															${(this._repeatEnabled || this._weeklyEnabled || this._monthlyEnabled) ? html`
								<div class="repeat-line">
									${this._repeatEnabled ? html`<div class="repeat-days">
										<div style="font-size:.9rem; color: var(--secondary-text-color); margin-bottom:4px;">${this._t('repeat.label')}</div>
										<div class="days">
											${['mon','tue','wed','thu','fri','sat','sun'].map(k=> html`
												<span class="day ${this._repeatDays.has(k)?'on':''}" @click=${()=>{ const s=this._repeatDays; s.has(k)?s.delete(k):s.add(k); this.requestUpdate(); }}>${this._t('repeat.days.'+k)}</span>
											`)}
										</div>
									</div>` : ''}
									<div class="repeat-assign">
										<div style="font-size:.9rem; color: var(--secondary-text-color); margin-bottom:4px;">${this._t('repeat.auto_assign')}</div>
										<div class="multi-dd" @click=${(e)=>{ e.stopPropagation(); this._openRepeatMenu = !this._openRepeatMenu; }}>
											<div class="box">
												<span class="multi-dd-value ${this._repeatAssign && this._repeatAssign.size ? '' : 'placeholder'}">
													${(()=>{ const ids=this._repeatAssign||new Set(); const names=children.filter(c=>ids.has(c.id)).map(c=>c.name); return names.length? (names.slice(0,2).join(', ')+(names.length>2?` +${names.length-2}`:'')) : '—'; })()}
												</span>
												<ha-icon icon="mdi:chevron-down"></ha-icon>
											</div>
											${this._openRepeatMenu ? html`
												<div class="multi-dd-menu" @click=${e=> e.stopPropagation()}>
													${children.map(c=> html`<label><input type="checkbox" .checked=${this._repeatAssign?.has?.(c.id)} @change=${(e)=>{ const s=this._repeatAssign instanceof Set? this._repeatAssign : new Set(this._repeatAssign||[]); if(e.target.checked){ s.add(c.id);}else{ s.delete(c.id);} this._repeatAssign=s; this.requestUpdate(); }} /><span>${c.name}</span></label>`)}
												</div>
											` : ''}
										</div>
									</div>
								</div>
							` : ''}
						</div>
					</div>
					<div class="row">
						<button type="button" class="btn-ghost" @click=${()=> this._iconModalOpen = true}>${this._t('icon.choose')}</button>
						${this._editingTask ? html`
							<button class="btn-primary" ?disabled=${this._hasFormErrors} @click=${this._saveEditedTask}>${this._t('btn.update_task')}</button>
							<span style="font-size:.9rem; color: var(--secondary-text-color);">${this._t('editor.loaded_task')}</span>
						` : html`
							<button class="btn-primary" ?disabled=${this._hasFormErrors} @click=${this._createTask}>${this._t('btn.create_task')}</button>
						`}
					</div>
				`}
					` : ''}


					${visible('tasks') ? html`
					<hr />
					<h3 class="h3-row">
						<span class="collapsible" @click=${()=>this._toggleSection('tasks')}><ha-icon class="chev ${this._isCollapsed('tasks')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('section.tasks')}</span>
						<button class="btn-ghost icon-btn" title="${this._t('sort.configure')}" @click=${()=> this._sortModalOpen = true}><ha-icon icon="mdi:sort-variant"></ha-icon></button>
					</h3>
					${this._isCollapsed('tasks')? '' : html`<div class="table-wrap chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}><table class="table-center">
						<thead><tr><th>${this._t('ph.title')}</th>${pointsEnabled ? html`<th>${this._t('ph.points')}</th>`:''}<th>${this._t('th.categories')}</th><th class="assign-col">${this._t('th.assign')}</th><th>${this._t('th.actions')}</th></tr></thead>
						<tbody @click=${()=>{ this._openAssignMenuFor = null; this._assignMenuStyle=''; }}>
										${this._sortTasks(this._store.allTasks.filter(t=>!t.assigned_to), false).map(t=> html`
								<tr data-task="${t.id}">
									<td data-label="${this._t('ph.title')}">${t.title}${String(t?.bonus_title||'').trim() ? ` • ${this._t('lbl.bonus')}: ${String(t?.bonus_title||'').trim()}` : ''}${c4kTaskIcon(t.icon, 'inline-ico')}${t.due_time ? this._renderDeadline(t) : ''}</td>
								${pointsEnabled ? html`<td data-label="${this._t('ph.points')}"><b>${t.points}</b></td>`:''}
									<td data-label="${this._t('th.categories')}">
										${(()=>{ const ids=Array.isArray(t.categories)? t.categories:[]; const cats=this._orderedCategories(ids); return cats.length? cats.map(c=> this._renderCategoryChip(c)) : html`—`; })()}
									</td>
												<td class="assign-cell" data-label="${this._t('th.assign')}">
													${this._autoAssignActive(t) ? (()=>{
														const ids = (Array.isArray(t.repeat_child_ids)&&t.repeat_child_ids.length)? t.repeat_child_ids : (t.repeat_child_id? [t.repeat_child_id]:[]);
														const names = this._store.children.filter(c=> ids.includes(c.id)).map(c=> c.name);
														return html`<span>${this._t('assign.auto_to',{names: (names.length? names.join(', ') : '—')})}</span>`;
													})() : html`
													<div class="multi-dd task-assign-dd" @click=${(e)=>{ e.stopPropagation(); const open = this._openAssignMenuFor===t.id? null : t.id; this._openAssignMenuFor = open; if (open){ try{ const box=e.currentTarget.querySelector('.box'); const r=box.getBoundingClientRect(); this._assignMenuStyle=`position:fixed;left:${Math.round(r.left)}px;top:${Math.round(r.bottom+4)}px;width:${Math.round(r.width)}px;z-index:200000`; }catch{ this._assignMenuStyle=''; } } else { this._assignMenuStyle=''; } }}>
														<div class="box"><span class="multi-dd-value placeholder">${this._t('select.assign_child')}</span><ha-icon icon="mdi:chevron-down"></ha-icon></div>
														${this._openAssignMenuFor===t.id ? html`
															<div class="multi-dd-menu" style="${this._assignMenuStyle||''}" @click=${e=> e.stopPropagation()}>
																${this._store.children.map(c=> html`<label><input class="c4k-assign" type="checkbox" value=${c.id} @change=${(e)=> this._updateAssignSummary(t.id, t)} /><span>${c.name}</span></label>`)}
															</div>
														`: ''}
													</div>`}
												</td>
									<td data-label="${this._t('th.actions')}">
														<!-- Weekly/monthly auto-assign is edited via the task edit modal
														     (see _editTask + the repeat-assign block above around
														     line 1998), which properly scopes _repeatAssign to the
														     single task being edited AND actually persists the change
														     via set_task_repeat. This inline per-row copy shared the
														     same component-level _repeatAssign/_openRepeatMenu state
														     across every row in the table (so checking a box appeared
														     to "auto assign" every other weekly/monthly task too) and
														     never called any service to save the change - removed (#39). -->
										<button class="btn-ghost" @click=${()=> this._editTask(t)}>${this._t('btn.edit')}</button>
										<button class="btn-primary" ?disabled=${this._autoAssignActive(t)} title="${this._autoAssignActive(t)? this._t('assign.disabled_auto') : ''}" @click=${()=> {
											const row = this.shadowRoot.querySelector(`tr[data-task="${t.id}"]`);
											const checkedNow = Array.from(row?.querySelectorAll('.c4k-assign:checked')||[]).map(i=> i.value);
											const ids = (Array.isArray(t._assignToMulti) && t._assignToMulti.length) ? t._assignToMulti : checkedNow;
											this._assignTaskMulti(t, ids);
										}}>${this._t('btn.assign')}</button>
										<button class="btn-danger" @click=${()=> this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
									</td>
								</tr>
							`)}
						</tbody>
						</table></div>`}
					` : ''}

					${visible('assigned') ? html`
					<hr />
					<h3 class="h3-row">
						<span class="collapsible" @click=${()=>this._toggleSection('overview')}><ha-icon class="chev ${this._isCollapsed('overview')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('overview.title')}</span>
						<button class="btn-ghost icon-btn" title="${this._t('sort.configure')}" @click=${()=> this._sortModalOpen = true}><ha-icon icon="mdi:sort-variant"></ha-icon></button>
					</h3>
					${this._isCollapsed('overview')? '' : (()=>{
						const allAssigned=(this._store.allTasks||[]).filter(t=>!!t.assigned_to);
						const active=allAssigned.filter(t=>!['approved','awaiting_approval','taken'].includes(this._effectiveStatus(t)));
						if(!active.length) return html`<i>${this._t('overview.none_active')}</i>`;
						const sorted=this._sortTasks(active, true);
						const top=sorted.slice(0,3); const pending=allAssigned.filter(t=>t.status==='awaiting_approval').length;
						const row=(t)=> html`<tr>
							<td data-label="${this._t('ph.title')}">${t.title}${String(t?.bonus_title||'').trim() ? ` • ${this._t('lbl.bonus')}: ${String(t?.bonus_title||'').trim()}` : ''}${c4kTaskIcon(t.icon, 'inline-ico')}${t.due_time ? this._renderDeadline(t) : ''}</td>
							${pointsEnabled ? html`<td data-label="${this._t('ph.points')}"><b>${t.points}</b></td>`:''}
							<td data-label="${this._t('th.categories')}">${(()=>{ const ids=Array.isArray(t.categories)? t.categories:[]; const names=this._orderedCategoryNames(ids); return names.length? names.map(n=> html`<span class='chip'>${n}</span>`): html`—`; })()}</td>
							<td data-label="${this._t('th.status')}">${this._renderStatusBadge(t)}</td>
							<td data-label="${this._t('th.completed')}">${(()=>{ const ts=this._displayedTsFor(t); if(!ts) return html`—`; const dt=this._fmtDateTime(ts); return html`${dt.formatted}`; })()}</td>
							<td data-label="${this._t('th.assign')}">${t.assigned_to_name || this._t('status.unassigned')}</td>
							<td data-label="${this._t('th.actions')}">
								${t.status==="assigned" ? html`
									${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}
									<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
								`: t.status==="in_progress" ? html`
									<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'awaiting_approval')}>${this._t('btn.awaiting')}</button>
									<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'assigned')}>${this._t('btn.back')}</button>
									<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
								`: t.status==="awaiting_approval" ? html`
									${this._renderAwaitingActions(t)}
								`: html`${this._renderBonusApproveBtn(t)}${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>`}
							</td>
						</tr>`;
						return html`
							<div class="table-wrap chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}><table class="table-center table-fixed">${this._renderAssignedFinishedColgroup()}
								<thead><tr><th>${this._t('ph.title')}</th>${pointsEnabled ? html`<th>${this._t('ph.points')}</th>`:''}<th>${this._t('th.categories')}</th><th>${this._t('th.status')}</th><th>${this._t('th.completed')}</th><th>${this._t('th.assign')}</th><th>${this._t('th.actions')}</th></tr></thead>
								<tbody>${top.map(row)}</tbody>
							</table></div>
							<div class="row" style="justify-content:flex-end;">${active.length>3? html`<button class="btn-primary" @click=${()=>this._tasksModalOpen=true}>${this._t('overview.show_all',{pending})}</button>`:''}</div>
						`;
					})()}
					` : ''}

					${visible('approvals') ? html`
					<h3 class="h3-row">
						<span class="collapsible" @click=${()=>this._toggleSection('awaiting')}><ha-icon class="chev ${this._isCollapsed('awaiting')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('lbl.awaiting')}</span>
					</h3>
					${this._isCollapsed('awaiting')? '' : (()=>{
						const allAssigned=(this._store.allTasks||[]).filter(t=>!!t.assigned_to);
						const awaiting=allAssigned.filter(t=>this._effectiveStatus(t)==='awaiting_approval');
						if(!awaiting.length) return html`<i>${this._t('overview.none_active')}</i>`;
						const sorted=this._sortTasks(awaiting, true);
						const row=(t)=> html`<tr>
							<td data-label="${this._t('ph.title')}">${t.title}${String(t?.bonus_title||'').trim() ? ` • ${this._t('lbl.bonus')}: ${String(t?.bonus_title||'').trim()}` : ''}${c4kTaskIcon(t.icon, 'inline-ico')}${t.due_time ? this._renderDeadline(t) : ''}</td>
							${pointsEnabled ? html`<td data-label="${this._t('ph.points')}"><b>${t.points}</b></td>`:''}
							<td data-label="${this._t('th.categories')}">${(()=>{ const ids=Array.isArray(t.categories)? t.categories:[]; const names=this._orderedCategoryNames(ids); return names.length? names.map(n=> html`<span class='chip'>${n}</span>`): html`—`; })()}</td>
							<td data-label="${this._t('th.status')}">${this._renderStatusBadge(t)}</td>
							<td data-label="${this._t('th.completed')}">${(()=>{ const ts=this._displayedTsFor(t); if(!ts) return html`—`; const dt=this._fmtDateTime(ts); return html`${dt.formatted}`; })()}</td>
							<td data-label="${this._t('th.assign')}">${t.assigned_to_name || this._t('status.unassigned')}</td>
							<td data-label="${this._t('th.actions')}">
								${this._renderAwaitingActions(t)}
							</td>
						</tr>`;
						return html`
							<div class="table-wrap chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}><table class="table-center table-fixed">${this._renderAssignedFinishedColgroup()}
								<thead><tr><th>${this._t('ph.title')}</th>${pointsEnabled ? html`<th>${this._t('ph.points')}</th>`:''}<th>${this._t('th.categories')}</th><th>${this._t('th.status')}</th><th>${this._t('th.completed')}</th><th>${this._t('th.assign')}</th><th>${this._t('th.actions')}</th></tr></thead>
								<tbody>${sorted.map(row)}</tbody>
							</table></div>
						`;
					})()}
					` : ''}

					${visible('finished') ? html`
					<h3 class="h3-row">
						<span class="collapsible" @click=${()=>this._toggleSection('finished')}><ha-icon class="chev ${this._isCollapsed('finished')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('overview.finished_title')}</span>
					</h3>
					${this._isCollapsed('finished')? '' : (()=>{
						const allAssigned=(this._store.allTasks||[]).filter(t=>!!t.assigned_to);
						const finished=allAssigned.filter(t=>['approved','taken'].includes(this._effectiveStatus(t)));
						if(!finished.length) return html`<i>${this._t('overview.finished_none')}</i>`;
						const sorted=this._sortTasks(finished, true);
						const row=(t)=> html`<tr>
							<td data-label="${this._t('ph.title')}">${t.title}${String(t?.bonus_title||'').trim() ? ` • ${this._t('lbl.bonus')}: ${String(t?.bonus_title||'').trim()}` : ''}${c4kTaskIcon(t.icon, 'inline-ico')}${t.due_time ? this._renderDeadline(t) : ''}</td>
							${pointsEnabled ? html`<td data-label="${this._t('ph.points')}"><b>${t.points}</b></td>`:''}
							<td data-label="${this._t('th.categories')}">${(()=>{ const ids=Array.isArray(t.categories)? t.categories:[]; const names=this._orderedCategoryNames(ids); return names.length? names.map(n=> html`<span class='chip'>${n}</span>`): html`—`; })()}</td>
								<td data-label="${this._t('th.status')}">${this._renderStatusBadge(t)}</td>
							<td data-label="${this._t('th.completed')}">${(()=>{ const ts=this._displayedTsFor(t); if(!ts) return html`—`; const dt=this._fmtDateTime(ts); return html`${dt.formatted}`; })()}</td>
							<td data-label="${this._t('th.assign')}">${t.assigned_to_name || this._t('status.unassigned')}</td>
							<td data-label="${this._t('th.actions')}">
								${t.status==="awaiting_approval" ? html`
									${this._renderAwaitingActions(t)}
								` : html`
									${this._renderBonusApproveBtn(t)}
									${this._renderUndoBtn(t)}
									${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}
									<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
								`}
							</td>
						</tr>`;
						return html`
							<div class="table-wrap chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}><table class="table-center table-fixed">${this._renderAssignedFinishedColgroup()}
								<thead><tr><th>${this._t('ph.title')}</th>${pointsEnabled ? html`<th>${this._t('ph.points')}</th>`:''}<th>${this._t('th.categories')}</th><th>${this._t('th.status')}</th><th>${this._t('th.completed')}</th><th>${this._t('th.assign')}</th><th>${this._t('th.actions')}</th></tr></thead>
								<tbody>${sorted.map(row)}</tbody>
							</table></div>
						`;
					})()}
					` : ''}

				${visible('history') ? this._renderHistory() : ''}

				${visible('scoreboard') && showScoreboard ? html`
					<hr />
					<h3 class="h3-row"><span class="collapsible" @click=${()=>this._toggleSection('scoreboard')}><ha-icon class="chev ${this._isCollapsed('scoreboard')?'rot':''}" icon="mdi:chevron-down"></ha-icon>${this._t('section.scoreboard')}</span></h3>
					${this._isCollapsed('scoreboard')? '' : html`
						<ol style="display:grid; gap:8px; padding-left:18px;">
							${[...children].sort((a,b)=>b.points-a.points).map((c,i)=> html`
								<li style="display:flex; align-items:center; gap:10px;"><span class="badge status-in_progress">#${i+1}</span><span style="flex:1;">${c.name}</span><b>${c.points} ${this._t('lbl.points')}</b></li>
							`)}
						</ol>
					`}
				` : ''}
				${visible('deliveries') ? this._renderDeliveries(customized) : ''}
				${customized && visible('shop') && pointsEnabled ? html`<section class="shop-modal">${this._renderAdminShop()}</section>` : ''}
				</div>

				${pointsEnabled ? this._renderPointsModal() : ''}
				${this._renderAllTasksModal()}
				${!customized && pointsEnabled ? this._renderShopModal() : ''}
			${this._renderAdvancedModal()}
			${this._renderSortModal()}
				${this._renderReassignModal()}
		</ha-card>
		${this._renderIconModal()}
		${this._renderCustomIconModal()}
	`;
}	// ------- OVERVIEW-ONLY VIEW -------
	_canManage(){
		const user=this.hass?.user;
		return !!user && (user.is_admin || (c4kSettings(this.hass).parent_users || []).includes(user.id));
	}

	_renderOverviewOnly(){
		const pointsEnabled = this._pointsEnabled();
		const all=(this._store.allTasks||[]).filter(t=>!!t.assigned_to && !['approved','awaiting_approval','taken'].includes(this._effectiveStatus(t)));
		return html`
			<ha-card header="${this._t('overview.title')}">
				<div class="card-content">
					${all.length===0 ? html`<i>${this._t('overview.none')}</i>` : (()=>{
						const parse=(x)=>{ try{ return x? new Date(x).getTime():0; }catch{return 0;} };
						const sorted=this._sortTasks(all, true);
						const top=sorted.slice(0,3); const pending=all.filter(t=>t.status==='awaiting_approval').length;
						const row=(t)=> html`<tr>
							<td data-label="${this._t('ph.title')}">${t.title}${String(t?.bonus_title||'').trim() ? ` • ${this._t('lbl.bonus')}: ${String(t?.bonus_title||'').trim()}` : ''}${c4kTaskIcon(t.icon, 'inline-ico')}${t.due_time ? this._renderDeadline(t) : ''}</td>
							${pointsEnabled ? html`<td data-label="${this._t('ph.points')}"><b>${t.points}</b></td>`:''}
							<td data-label="${this._t('th.categories')}">${(()=>{ const ids=Array.isArray(t.categories)? t.categories:[]; const names=(this._store.categories||[]).filter(c=> ids.includes(c.id)).map(c=> c.name); return names.length? names.map(n=> html`<span class='chip'>${n}</span>`): html`—`; })()}</td>
							<td data-label="${this._t('th.status')}">${this._renderStatusBadge(t)}</td>
							<td data-label="${this._t('th.assign')}">${t.assigned_to_name || this._t('status.unassigned')}</td>
							<td data-label="${this._t('th.actions')}">
								${!this._canManage() ? "" : t.status==="assigned" ? html`
									${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}
									<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
								` : t.status==="in_progress" ? html`
									<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'awaiting_approval')}>${this._t('btn.awaiting')}</button>
									<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'assigned')}>${this._t('btn.back')}</button>
									<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
								`: t.status==="awaiting_approval" ? html`
									${this._renderAwaitingApproveBtns(t)}
									<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'assigned')}>${this._t('btn.back')}</button>
									<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>
								`: html`${this._renderBonusApproveBtn(t)}${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>`}
							</td>
						</tr>`;
						return html`
							<div class="table-wrap chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}><table class="table-center">
								<thead><tr><th>${this._t('ph.title')}</th>${pointsEnabled ? html`<th>${this._t('ph.points')}</th>`:''}<th>${this._t('th.categories')}</th><th>${this._t('th.status')}</th><th>${this._t('th.completed')}</th><th>${this._t('th.assign')}</th><th>${this._t('th.actions')}</th></tr></thead>
								<tbody>${top.map(row)}</tbody>
							</table></div>
							<div class="row" style="justify-content:flex-end;">${all.length>3 && this._canManage()? html`<button class="btn-primary" @click=${()=>this._tasksModalOpen=true}>${this._t('overview.show_all',{pending})}</button>`:''}</div>
						`;
					})()}
				</div>
				${this._canManage() ? this._renderAllTasksModal() : ''}
			</ha-card>`;
	}

	_renderPointsModal(){
		return html`<div class="overlay ${this._pointsChild?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) this._closePoints(); }}>
			<div class="modal" @click=${e=>e.stopPropagation()}>
				<h3>${this._pointsChild ? this._t('points.title', { name: this._pointsChild.name }) : ''}</h3>
				<div style="font-size:.85rem; color: var(--secondary-text-color);">${this._t('points.quick')}</div>
				<div class="row" style="gap:8px;">${[5,10,15,20].map(n=> html`<button class="btn-primary" @click=${()=>this._addPointsQuick(n)}>+${n}</button>`)}</div>
				<div style="font-size:.85rem; color: var(--secondary-text-color);">${this._t('points.remove')}</div>
				<div class="row" style="gap:8px;">${[5,10,15,20].map(n=> html`<button class="btn-danger" @click=${()=>this._addPointsQuick(-n)}>−${n}</button>`)}</div>
				<div style="font-size:.85rem; color: var(--secondary-text-color);">${this._t('points.custom')}</div>
				<div class="row" style="gap:6px; align-items:center;">
					<input type="number" .value=${String(this._pointsValue||0)} @input=${e=> this._pointsValue = Number(e.target.value||0)} style="max-width:120px;" />
					<button class="btn-primary" @click=${()=>this._addPointsQuick(this._pointsValue||0)}>${this._t('form.add')}</button>
					<button class="btn-ghost" @click=${this._closePoints}>${this._t('form.cancel')}</button>
				</div>
			</div>
		</div>`;
	}
	_renderAllTasksModal(){
		const pointsEnabled = this._pointsEnabled();
		return html`<div class="overlay ${this._tasksModalOpen?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) this._tasksModalOpen=false; }}>
			${this._tasksModalOpen ? html`<div class="modal" style="max-width: 820px; width: min(95vw, 820px);" @click=${e=>e.stopPropagation()}>
				<h3>${this._t('overview.title')}</h3>
				<div style="max-height:60vh; overflow:visible;">
						<div class="table-wrap chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}><table class="table-center table-fixed">${this._renderAssignedFinishedColgroup()}
							<thead><tr><th>${this._t('ph.title')}</th>${pointsEnabled ? html`<th>${this._t('ph.points')}</th>`:''}<th>${this._t('th.categories')}</th><th>${this._t('th.status')}</th><th>${this._t('th.completed')}</th><th>${this._t('th.assign')}</th><th>${this._t('th.actions')}</th></tr></thead>
						<tbody>${(()=>{
							const all=(this._store.allTasks||[]).filter(t=>!!t.assigned_to && !['approved','awaiting_approval','taken'].includes(this._effectiveStatus(t)));
							const parse=(x)=>{ try{ return x? new Date(x).getTime():0; }catch{return 0;} };
							const sorted=this._sortTasks(all, true);
							return sorted.map((t)=> html`<tr>
								<td data-label="${this._t('ph.title')}">${t.title}${String(t?.bonus_title||'').trim() ? ` • ${this._t('lbl.bonus')}: ${String(t?.bonus_title||'').trim()}` : ''}${c4kTaskIcon(t.icon, 'inline-ico')}${t.due_time ? this._renderDeadline(t) : ''}</td>
								${pointsEnabled ? html`<td data-label="${this._t('ph.points')}"><b>${t.points}</b></td>`:''}
								<td data-label="${this._t('th.categories')}">${(()=>{ const ids=Array.isArray(t.categories)? t.categories:[]; const names=this._orderedCategoryNames(ids); return names.length? names.map(n=> html`<span class='chip'>${n}</span>`): html`—`; })()}</td>
								<td data-label="${this._t('th.status')}">${this._renderStatusBadge(t)}</td>
								<td data-label="${this._t('th.completed')}">${(()=>{ const ts=this._displayedTsFor(t); if(!ts) return html`—`; const dt=this._fmtDateTime(ts); return html`${dt.formatted}`; })()}</td>
								<td data-label="${this._t('th.assign')}">${t.assigned_to_name || this._t('status.unassigned')}</td>
								<td data-label="${this._t('th.actions')}">
									${t.status==="assigned" ? html`${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>`
										: t.status==="in_progress" ? html`
											<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'awaiting_approval')}>${this._t('btn.awaiting')}</button>
											<button class="btn-ghost" @click=${()=>this._setStatus(t.id,'assigned')}>${this._t('btn.back')}</button>
											<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>`
										: t.status==="awaiting_approval" ? html`
											${this._renderAwaitingActions(t)}`
										: html`${this._renderBonusApproveBtn(t)}${this._canManualReassign(t) ? html`<button class="btn-ghost" @click=${()=>this._manualReassign(t)}>${this._t('btn.back')}</button>`:''}<button class="btn-danger" @click=${()=>this._deleteTask(t.id)}>${this._t('btn.delete')}</button>`}
								</td>
							</tr>`);
						})()}</tbody>
					</table></div>
				</div>
				<div class="row" style="justify-content:flex-end; margin-top:8px;"><button class="btn-ghost" @click=${()=>this._tasksModalOpen=false}>${this._t('form.cancel')}</button></div>
			</div>`: ''}
		</div>`;
	}

		_renderAssignedFinishedColgroup(){
			const pointsEnabled = this._pointsEnabled();
			// Keep Assigned/Finished tables aligned by forcing identical column widths.
			// Uses percentages so it scales with the available width.
			return pointsEnabled ? html`<colgroup>
				<col style="width:22%;" />
				<col style="width:8%;" />
				<col style="width:16%;" />
				<col style="width:12%;" />
				<col style="width:22%;" />
				<col style="width:10%;" />
				<col style="width:10%;" />
			</colgroup>` : html`<colgroup>
				<col style="width:24%;" />
				<col style="width:18%;" />
				<col style="width:12%;" />
				<col style="width:24%;" />
				<col style="width:12%;" />
				<col style="width:10%;" />
			</colgroup>`;
		}
	_renderShopModal(){
		if (!this._pointsEnabled()) return '';
		return html`<div class="overlay shop-admin-overlay ${this._shopModalOpen?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) this._shopModalOpen=false; }}>
			<div class="modal shop-modal shop-admin-modal" @click=${e=>e.stopPropagation()}>
				${this._renderAdminShop()}
				<div class="row" style="justify-content:flex-end; margin-top:8px;"><button class="btn-ghost" @click=${()=>this._shopModalOpen=false}>${this._t('form.close')}</button></div>
			</div>
		</div>`;
	}
	_shopAudience(item){
		const key = item?.id || 'new';
		const drafts = this._shopAudienceDrafts || {};
		const selected = drafts[key] ?? item?.child_ids ?? [];
		const children = this._store.children;
		const visible = children.filter(child => selected.includes(child.id));
		const summary = selected.length ? visible.map(child=>child.name).join(', ') || '—' : this._t('shop.all_children');
		const change = ids => { this._shopAudienceDrafts = {...this._shopAudienceDrafts, [key]:ids}; };
		return html`<details class="shop-audience"><summary>${this._t('shop.visible_to')} · ${summary}</summary>
			<label><input type="checkbox" .checked=${!selected.length} @change=${e=>{
				change([]); e.target.checked=true;
			}}> ${this._t('shop.all_children')}</label>
			${children.map(child=>html`<label><input type="checkbox" .checked=${selected.includes(child.id)}
				@change=${e=>change([...visible.filter(c=>c.id!==child.id).map(c=>c.id), ...(e.target.checked ? [child.id] : [])])}> ${child.name}</label>`)}
			${item && drafts[key] ? html`<button class="btn-primary" @click=${async ()=>{
				await this.hass.callService('chores4kids','update_shop_item',{item_id:item.id,child_ids:selected});
				if (this._shopAudienceDrafts[key]===selected) this._clearShopAudience(key);
			}}>${this._t('form.save')}</button>` : ''}
		</details>`;
	}
	_clearShopAudience(key){
		const drafts = {...this._shopAudienceDrafts};
		delete drafts[key];
		this._shopAudienceDrafts = drafts;
	}
	_deliveryToggle(item){
		return html`<label><input type="checkbox" .checked=${!!item.requires_delivery} @change=${async e=>{
			const input=e.target;
			input.disabled=true;
			try {
				await this.hass.callService('chores4kids','update_shop_item',{item_id:item.id, requires_delivery:input.checked});
			} catch(error) {
				input.checked=!!item.requires_delivery;
				throw error;
			} finally { input.disabled=false; }
		}}> ${this._t('delivery.required')}</label>`;
	}
	_deliveryStatus(p){
		if (!p.requires_delivery) return '';
		if (!p.delivered_at) return this._t('delivery.pending');
		const {date,time}=this._fmtDateTime(p.delivered_at);
		return `${this._t('delivery.done')} · ${date} ${time}`;
	}
	_renderDeliveries(alwaysShow){
		const pending=this._store.purchases.filter(p=>p.requires_delivery && !p.delivered_at);
		if (!pending.length && !alwaysShow) return '';
		return html`<section><h3>${this._t('delivery.pending')} (${pending.length})</h3>
			${pending.map(p=>html`<div class="row"><b>${p.child_name||p.child_id}</b><span>${p.title} · ${p.price} ${this._t('lbl.points')}</span>
				<button class="btn-primary" @click=${()=>this.hass.callService('chores4kids','mark_purchase_delivered',{purchase_id:p.id})}>${this._t('delivery.mark')}</button></div>`)}
		</section>`;
	}
	_renderAdminShop(){
		return html`
                <h3>${this._t('shop.title')}</h3>
				<div class="row fields">
					<div class="form-field title"><input placeholder="${this._t('shop.item')}" .value=${this._shopTitle||''} @input=${e=>this._shopTitle=e.target.value} /></div>
					<div class="form-field points"><input type="number" placeholder="${this._t('shop.price')}" .value=${this._shopPrice||''} @input=${e=>this._shopPrice=e.target.value} /></div>
				</div>
				<label><input type="checkbox" .checked=${!!this._shopRequiresDelivery} @change=${e=>this._shopRequiresDelivery=e.target.checked}> ${this._t('delivery.required')}</label>
				${this._shopAudience(null)}
				<div class="shop-add-row">
					<div class="shop-add-left">
						${this._shopImage ? html`<img class="img-preview" src="${this._resolveUrl(this._shopImage)}" alt="preview" loading="lazy" decoding="async"/>` : html`<div class="img-preview" style="display:grid;place-items:center;color:var(--secondary-text-color);">${this._t('shop.image')}</div>`}
						<input id="c4k-shop-file" class="file-hidden" type="file" accept="image/*" @change=${this._onPickImage} />
						<button class="btn-ghost" @click=${()=> this.shadowRoot.getElementById('c4k-shop-file')?.click()}>${this._t('shop.upload')}</button>
					</div>
					<button class="btn-primary" style="flex:0 0 auto;" @click=${this._addShopItem}>${this._t('shop.add_item')}</button>
				</div>
								<div class="table-wrap desktop-only"><table class="table-center">
					<thead><tr><th>${this._t('shop.item')}</th><th>${this._t('shop.price')}</th><th>${this._t('shop.active')}</th><th>${this._t('delivery.required')}</th><th>${this._t('th.actions')}</th></tr></thead>
					<tbody>
						${this._store.items.map(i=> html`
							${this._editItem && this._editItem.id===i.id ? html`
								<tr>
									<td data-label="${this._t('shop.item')}"><div style="display:flex; align-items:center; gap:8px;">${this._editItem.image? html`<img class="img-preview" style="width:36px;height:36px;" src="${this._resolveUrl(this._editItem.image)}" loading="lazy" decoding="async">`:''}<input style="max-width:220px;" .value=${this._editItem.title||''} @input=${e=> this._editItem={...this._editItem, title:e.target.value}} /><input type="file" accept="image/*" @change=${this._onPickEditImage} /></div>${this._shopAudience(i)}</td>
									<td data-label="${this._t('shop.price')}"><input type="number" style="max-width:120px;" .value=${this._editItem.price||0} @input=${e=> this._editItem={...this._editItem, price:Number(e.target.value||0)}} /></td>
									<td data-label="${this._t('shop.active')}"><input type="checkbox" .checked=${this._editItem.active!==false} @change=${e=> this._editItem={...this._editItem, active: e.target.checked}} /></td>
									<td>${this._deliveryToggle(i)}</td>
									<td data-label="${this._t('th.actions')}"><button class="btn-primary" @click=${this._saveEditItem}>${this._t('form.save')}</button><button class="btn-ghost" @click=${()=>{this._editItem=null; this.requestUpdate();}}>${this._t('form.cancel')}</button></td>
								</tr>
							`: html`
								<tr>
									<td data-label="${this._t('shop.item')}">${i.image? html`<img class="img-preview" style="width:36px;height:36px;margin-right:6px;vertical-align:middle;" src="${this._resolveUrl(i.image)}" loading="lazy" decoding="async">`:''}${i.title}${this._shopAudience(i)}</td>
									<td data-label="${this._t('shop.price')}"><b>${i.price} ${this._t('lbl.points')}</b></td>
									<td data-label="${this._t('shop.active')}"><input type="checkbox" .checked=${i.active!==false} @change=${e=> this._toggleItemActive(i,e)} /></td>
									<td>${this._deliveryToggle(i)}</td>
									<td data-label="${this._t('th.actions')}"><button class="btn-ghost" @click=${()=> this._startEditItem(i)}>${this._t('btn.edit')}</button><button class="btn-ghost" @click=${()=> this._openAdvanced(i)}>${this._t('shop.advanced')}</button><button class="btn-danger" @click=${()=>this._deleteShopItem(i.id)}>${this._t('btn.delete')}</button></td>
								</tr>
							`}
						`)}
					</tbody>
				</table></div>
								<!-- Mobile cards for items -->
								<div class="mobile-only mobile-only-grid">
									${this._store.items.map(i=> html`
										<div class="shop-admin-card">
											<div class="shop-admin-head">
												${i.image? html`<img src="${this._resolveUrl(i.image)}" alt="${i.title}" loading="lazy" decoding="async">` : html`<div class="img-preview" style="width:44px;height:44px;display:grid;place-items:center;">?</div>`}
												<div class="shop-admin-meta">
													<div class="shop-admin-title">${i.title}</div>
													<div class="shop-admin-price">${i.price} ${this._t('lbl.points')}</div>
												</div>
																								<label class="shop-admin-toggle">
																									<span>${this._t('shop.active')}</span>
																									<ha-switch .checked=${i.active!==false} @change=${e=> this._toggleItemActive(i,e)}></ha-switch>
																								</label>
											</div>
											${this._deliveryToggle(i)} ${this._shopAudience(i)}
											<div class="shop-admin-actions">
												<button class="btn-ghost" @click=${()=> this._startEditItem(i)}>${this._t('btn.edit')}</button>
												<button class="btn-ghost" @click=${()=> this._openAdvanced(i)}>${this._t('shop.advanced')}</button>
												<button class="btn-danger" @click=${()=> this._deleteShopItem(i.id)}>${this._t('btn.delete')}</button>
											</div>
										</div>
									`)}
								</div>
				<div class="row" style="align-items:center; justify-content:space-between; margin-top:12px;">
					<h3 style="margin:0;">${this._t('shop.history')}</h3>
					${(this._store.purchases||[]).length ? html`<button class="btn-danger" @click=${this._clearShopHistory}>${this._t('shop.clear_history')}</button>`:''}
				</div>
								<div class="table-wrap desktop-only"><table class="table-center">
					<thead><tr><th>${this._t('shop.date')}</th><th>${this._t('shop.time')}</th><th>${this._t('shop.child')}</th><th>${this._t('shop.item')}</th><th>${this._t('shop.price')}</th></tr></thead>
					<tbody>
						${[...(this._store.purchases||[])].slice().reverse().map(p=> { const dt=this._fmtDateTime(p.ts); return html`<tr>
							<td data-label="${this._t('shop.date')}">${dt.date}</td>
							<td data-label="${this._t('shop.time')}">${dt.time}</td>
							<td data-label="${this._t('shop.child')}">${p.child_name||p.child_id}</td>
							<td data-label="${this._t('shop.item')}">${p.title}<div>${this._deliveryStatus(p)}</div></td>
							<td data-label="${this._t('shop.price')}"><b>${p.price} ${this._t('lbl.points')}</b></td>
						</tr>`; })}
					</tbody>
				</table></div>
								<!-- Mobile cards for purchases -->
								<div class="mobile-only mobile-only-grid">
									${[...(this._store.purchases||[])].slice().reverse().map(p=> { const dt=this._fmtDateTime(p.ts); return html`
										<div class="purchase-card">
											<div class="kv"><b>${this._t('shop.date')}</b><span>${dt.date}</span></div>
											<div class="kv"><b>${this._t('shop.time')}</b><span>${dt.time}</span></div>
											<div class="kv"><b>${this._t('shop.child')}</b><span>${p.child_name||p.child_id}</span></div>
											<div class="kv"><b>${this._t('shop.item')}</b><span>${p.title}<br>${this._deliveryStatus(p)}</span></div>
											<div class="kv"><b>${this._t('shop.price')}</b><b>${p.price} ${this._t('lbl.points')}</b></div>
										</div>`; })}
								</div>
		`;
	}
	_renderAdvancedModal(){
		return html`<div class="overlay ${this._advItem?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) this._advItem=null; }}>
			${this._advItem ? html`<div class="modal" style="max-width: 900px; width: min(95vw, 900px);" @click=${e=>e.stopPropagation()}>
				<h3>${this._t('shop.advanced')} — ${this._advItem.title}</h3>
				<div style="font-size:.9rem; color: var(--secondary-text-color); margin-bottom:6px;">${this._t('shop.steps')}</div>
				<div style="display:grid; gap:8px;">${(this._advSteps||[]).map((st,idx)=> html`
					<div style="display:grid; grid-template-columns: 1fr auto; gap:8px; align-items:center; border:1px solid var(--divider-color); padding:8px; border-radius:8px;">
						${st.type==='delay' ? html`<div style="display:flex; gap:8px; align-items:center;"><b>${this._t('shop.delay')}</b><input type="number" style="width:110px;" .value=${st.seconds||0} @input=${e=>{ st.seconds=Number(e.target.value||0); this.requestUpdate(); }} /><span>${this._t('shop.seconds')}</span></div>` : html`
							<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
								<b>${this._t('shop.entity')}</b>
								<select style="min-width:260px;" .value=${st.entity_id||''} @change=${e=>{ st.entity_id=e.target.value; if(!st.op) st.op = this._defaultOpFor(st.entity_id); this.requestUpdate(); }}>
									<option value="">—</option>
									${(()=>{ const ents=Object.values(this.hass.states); const cur=st.entity_id||''; const exists=cur && ents.some(x=>x.entity_id===cur); return html`${!exists&&cur? html`<option value=${cur} selected>${cur}</option>`:''}${ents.map(s=> html`<option value=${s.entity_id} ?selected=${s.entity_id===cur}>${s.attributes.friendly_name||s.entity_id}</option>`)}`; })()}
								</select>
								<b>${this._t('shop.operation')}</b>
								<select .value=${st.op||(st.entity_id?this._defaultOpFor(st.entity_id):'')} @change=${e=>{ st.op=e.target.value; this.requestUpdate(); }}>
									${this._opsForDomain((st.entity_id||'').split('.')[0]).map(op=> html`<option value=${op} ?selected=${op===st.op}>${op}</option>`)}</select>
							</div>`}
						<button class="btn-danger" @click=${()=>{ this._advSteps.splice(idx,1); this.requestUpdate(); }}>${this._t('btn.delete')}</button>
					</div>`)}
				</div>
				<div class="row" style="gap:8px; margin-top:10px;">
					<button class="btn-ghost" @click=${()=>{ this._advSteps.push({ type:'entity_service', entity_id:'', op:'turn_on' }); this.requestUpdate(); }}>${this._t('shop.add_action')}</button>
					<button class="btn-ghost" @click=${()=>{ this._advSteps.push({ type:'delay', seconds:60 }); this.requestUpdate(); }}>${this._t('shop.add_delay')}</button>
				</div>
				<div class="row" style="justify-content:flex-end; gap:8px; margin-top:10px;">
					<button class="btn-ghost" @click=${()=>{ this._advItem=null; }}>${this._t('form.cancel')}</button>
					<button class="btn-primary" @click=${this._saveAdvanced}>${this._t('form.save')}</button>
				</div>
			</div>`: ''}
		</div>`;
	}
	_renderIconModal(){
		return html`<div class="overlay ${this._iconModalOpen?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) this._iconModalOpen=false; }}>
			<div class="modal" style="max-width: 560px; width: min(95vw, 560px);" @click=${e=>e.stopPropagation()}>
				<h3>${this._t('icon.choose')}</h3>
				<div class="row" style="gap:8px; align-items:center;">
					<input style="flex:1" placeholder="${this._t('icon.search')} (custom:braces)" .value=${this._iconSearch||''} @input=${e=>{ this._iconSearch=e.target.value; this.requestUpdate(); }} />
					${this._taskIcon ? html`<button class="btn-ghost" @click=${()=>{ this._taskIcon=''; this.requestUpdate(); }}>${this._t('icon.clear')}</button>`: ''}
				</div>
				${(()=>{ 
					const iconId=String(this._iconSearch||'').trim();
					const q=iconId.toLowerCase();
					const filter=(arr)=> arr.filter(i=> i.id.toLowerCase().includes(q) || (i.label||'').toLowerCase().includes(q)); 
					const customIcons = (this._customIcons||[]).map(c=> ({id:c.id, label:c.label}));
					const uploaded = this._uploadedIcons();
					const allIcons = [...uploaded, ...customIcons, ...C4K_ICON_SET];
					// Another dashboard may have removed an uploaded image from the library.
					const recent = filter((this._iconRecents || [])
						.filter(id => !id.startsWith('/') || uploaded.some(i => i.id === id))
						.map(id => allIcons.find(i => i.id === id) || {id, label: id})).slice(0,12);
					const base=filter(C4K_ICON_SET);
					const custom=filter(customIcons);
					const tile=(i)=> html`<button class="btn-ghost" style="display:flex;align-items:center;gap:8px;border:1px solid var(--divider-color);border-radius:8px;padding:8px;" @click=${()=> this._pickIcon(i.id)}>${c4kTaskIcon(i.id)}<small>${i.label||i.id}</small></button>`;
					const customTile = html`<button class="btn-primary" style="display:flex;align-items:center;gap:8px;border:1px solid var(--divider-color);border-radius:8px;padding:8px;" @click=${()=> this._openCustomIconModal()}><ha-icon icon="mdi:plus-circle"></ha-icon><small>${this._t('icon.custom')}</small></button>`;
					return html`
						${/^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9_.-]*$/i.test(iconId) && !allIcons.some(i=>i.id===iconId) ? tile({id:iconId}) : ''}
						${filter(uploaded).length ? html`<h4>${this._t('icon.library')}</h4><div class="row">${filter(uploaded).map(tile)}</div>` : ''}
						${recent.length? html`<div style="font-size:.9rem;color:var(--secondary-text-color);margin:6px 0;">${this._t('icon.recent')}</div>`:''}${recent.length? html`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;">${recent.map(tile)}</div>`:''}
						${custom.length? html`<div style="font-size:.9rem;color:var(--secondary-text-color);margin:6px 0;">${this._t('icon.custom')}</div>`:''}
						${custom.length? html`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;">${custom.map(tile)}</div>`:''}
						<div style="font-size:.9rem;color:var(--secondary-text-color);margin:6px 0;">${this._t('icon.all')}</div>
						<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;">${customTile}${base.map(tile)}</div>
					`; 
				})()}
				<div class="row" style="justify-content:flex-end; margin-top:10px;"><button class="btn-ghost" @click=${()=> this._iconModalOpen=false}>${this._t('form.cancel')}</button></div>
			</div>
		</div>`;
	}

	_renderCustomIconModal(){
		const savedIcons = [
			...this._uploadedIcons().map(i=> ({...i, uploaded: true})),
			...(this._customIcons||[]),
		];
		return html`<div class="overlay ${this._customIconModalOpen?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) this._closeCustomIconModal(); }}>
			<div class="modal" style="max-width: 800px; width: min(95vw, 800px); box-sizing:border-box; max-height: 85vh; display:flex; flex-direction:column;" @click=${e=>e.stopPropagation()}>
				<h3>${this._t('icon.custom_title')}</h3>
				<div class="row" style="gap:8px; align-items:center; margin-bottom:8px;">
					<input style="flex:1" placeholder=${this._t('icon.custom_search')} aria-label=${this._t('icon.search')} .value=${this._customIconSearch||''} @input=${e=>{ this._customIconSearch=e.target.value; this._iconDisplayLimit = 200; this.requestUpdate(); }} />
					${this._customIconSearch ? html`<button class="btn-ghost" @click=${()=>{ this._customIconSearch=''; this._iconDisplayLimit = 200; this.requestUpdate(); }}>${this._t('form.clear')}</button>` : ''}
				</div>
				<div style="margin-bottom:8px;">
					<label class="custom-icon-upload">
						<ha-icon icon="mdi:upload"></ha-icon><span>${this._t('shop.upload')}</span>
						<input type="file" accept=".svg,.png,.jpg,.jpeg,.webp" @change=${this._uploadCustomIcon} />
					</label>
				</div>
				<div 
					style="flex:1 0 220px; height:220px; overflow-y:auto; border:1px solid var(--divider-color); border-radius:8px; padding:12px; margin:8px 0; background:var(--card-background-color);"
					@scroll=${(e) => {
						const el = e.target;
						const scrolledToBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 100;
						if (scrolledToBottom && this._iconDisplayLimit < (this._availableIcons?.length || 0)) {
							this._iconDisplayLimit += 200;
							this.requestUpdate();
						}
					}}
				>
					${(()=>{
						const q = String(this._customIconSearch||'').toLowerCase().trim();
						// Show a loading state until the icon list is ready
						if(!this._availableIcons || !this._availableIcons.length) {
							return html`<div style="text-align:center; padding:40px; color:var(--secondary-text-color);">
								<ha-icon icon="mdi:loading" style="--mdc-icon-size:48px; animation: spin 1s linear infinite;"></ha-icon>
								<div style="margin-top:12px;">${this._t('history.loading')}</div>
							</div>`;
						}
						// Match the search with or without the "mdi:" prefix
						const filtered = q 
							? this._availableIcons.filter(i=> {
								const iconName = i.toLowerCase();
								const searchTerm = q.startsWith('mdi:') ? q : q;
								return iconName.includes(searchTerm) || iconName.replace('mdi:','').includes(searchTerm);
							  })
							: this._availableIcons;
						
						if(!filtered.length) {
							return html`<div style="text-align:center; padding:40px; color:var(--secondary-text-color);">
								<ha-icon icon="mdi:magnify-close" style="--mdc-icon-size:48px;"></ha-icon>
								<div style="margin-top:12px;">${this._t('icon.none_found',{q:this._customIconSearch})}</div>
								<div style="margin-top:8px; font-size:0.85rem;">${this._t('icon.try')}</div>
							</div>`;
						}
						
						// Limit how many are drawn, for performance
						const displayLimit = this._iconDisplayLimit || 200;
						const toShow = filtered.slice(0, displayLimit);
						const hasMore = filtered.length > displayLimit;
						
						return html`
							<div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(85px,1fr)); gap:8px;">
								${toShow.map(icon=> html`
									<button 
										class=${this._customIconPreview===icon?'btn-primary':'btn-ghost'}
										aria-pressed=${this._customIconPreview===icon?'true':'false'}
										style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:1px solid var(--divider-color);border-radius:10px;padding:12px 6px;min-height:90px;transition:all 0.2s ease;${this._customIconPreview===icon?'transform:scale(1.05);box-shadow:0 4px 12px rgba(var(--rgb-primary-color),0.3);border-color:var(--primary-color);':''}" 
										@click=${()=> this._previewCustomIcon(icon)}
										title="${icon}"
									>
										<ha-icon icon="${icon}" style="--mdc-icon-size:36px;"></ha-icon>
										<small style="font-size:9px;text-align:center;word-break:break-word;line-height:1.3;max-width:100%;opacity:0.8;">${icon.replace('mdi:','').replace(/-/g,' ')}</small>
									</button>
								`)}
							</div>
							${hasMore ? html`
								<div style="text-align:center; margin-top:16px; padding:12px; color:var(--secondary-text-color); font-size:0.9rem; background:color-mix(in srgb, var(--primary-color) 6%, transparent); border-radius:8px;">
									<ha-icon icon="mdi:arrow-down" style="--mdc-icon-size:24px;"></ha-icon>
									<div style="margin-top:6px;">${this._t('icon.more')}</div>
								</div>
							` : ''}
							<div style="text-align:center; margin-top:12px; padding:8px; color:var(--secondary-text-color); font-size:0.85rem;">
								${this._t('icon.showing',{shown:toShow.length,total:filtered.length})}
							</div>
						`;
					})()}
				</div>
				${this._customIconPreview ? html`
					<div style="border:1px solid var(--primary-color); border-radius:12px; padding:16px; margin-bottom:8px; background:color-mix(in srgb, var(--primary-color) 4%, transparent);">
						<div style="font-size:.9rem; font-weight:600; color:var(--primary-text-color); margin-bottom:10px;">${this._t(this._customIconEditing ? 'icon.edit_hint' : 'icon.selected')}</div>
						<div style="display:flex; align-items:center; gap:16px;">
							<div style="width:80px; height:80px; display:grid; place-items:center; border:2px solid var(--primary-color); border-radius:12px; background:var(--card-background-color); box-shadow:0 2px 8px rgba(0,0,0,0.1);">
								${c4kTaskIcon(this._customIconPreview, 'custom-icon-large')}
							</div>
							<div style="flex:1;">
								${this._customIconPreview.startsWith('/') ? '' : html`<div style="font-size:.85rem; color:var(--secondary-text-color); margin-bottom:8px;">
									<b>${this._t('icon.id')}:</b> ${this._customIconPreview}
								</div>`}
								<label for="c4k-custom-icon-name" style="display:block; font-size:.85rem; color:var(--secondary-text-color); margin-bottom:6px;">${this._t('icon.name')}</label>
								<input 
									id="c4k-custom-icon-name" maxlength="80"
									placeholder=${this._t('icon.name_ph')}
									.value=${this._customIconLabel||''} 
									@input=${e=>{ this._customIconLabel=e.target.value; this.requestUpdate(); }}
									style="width:100%; box-sizing:border-box; padding:10px; border-radius:8px; border:1px solid var(--divider-color);" 
								/>
							</div>
						</div>
					</div>
				` : ''}
				${savedIcons.length ? html`
					<div style="border:1px solid var(--divider-color); border-radius:12px; padding:12px; margin-bottom:8px; background:color-mix(in srgb, var(--success-color,#43a047) 4%, transparent);">
						<div style="font-size:.9rem; font-weight:600; color:var(--primary-text-color); margin-bottom:8px; display:flex; align-items:center; gap:6px;">
							<ha-icon icon="mdi:star-circle" style="--mdc-icon-size:20px; color:var(--success-color,#43a047);"></ha-icon>
							${this._t('icon.saved')} (${savedIcons.length})
						</div>
						<div style="display:grid; gap:6px;">
							${savedIcons.map(c=> html`
								<div style="display:flex; align-items:center; gap:10px; padding:8px 10px; border-radius:8px; background:var(--card-background-color); border:1px solid var(--divider-color);">
									${c4kTaskIcon(c.id)}
									<span style="flex:1; min-width:0; font-weight:500; overflow-wrap:anywhere;">${c.label}</span>
									${c.uploaded ? '' : html`<small style="color:var(--secondary-text-color); font-size:10px;">${c.id}</small>`}
									<button class="btn-ghost icon-btn" @click=${()=> this._editCustomIcon(c)} title=${this._t('btn.edit')} aria-label="${this._t('btn.edit')}: ${c.label}">
										<ha-icon icon="mdi:pencil"></ha-icon>
									</button>
									<button class="btn-danger icon-btn" @click=${()=> this._deleteCustomIcon(c)} title=${this._t('btn.delete')} aria-label="${this._t('btn.delete')}: ${c.label}">
										<ha-icon icon="mdi:delete"></ha-icon>
									</button>
								</div>
							`)}
						</div>
					</div>
				` : ''}
				<div class="row" style="justify-content:flex-end; gap:8px; margin-top:8px;">
					<button class="btn-ghost" @click=${()=> this._closeCustomIconModal()}>${this._t('form.cancel')}</button>
					<button class="btn-primary" ?disabled=${!this._customIconPreview || !String(this._customIconLabel||'').trim()} @click=${()=> this._saveCustomIcon()}>${this._t('form.save')}</button>
				</div>
			</div>
		</div>`;
	}
	_renderSortModal(){
		const cats = (this._store.categories||[]);
		const NONE = '__none__';
		// Working (draft) order while the modal is open: start from the
		// resolved (backend-driven) order, or a locally-dragged-but-not-yet-
		// saved draft if one exists from earlier in this same modal session.
		let order = Array.isArray(this._catOrderDraft)? [...this._catOrderDraft] : this._catOrderResolved();
		order = order.filter(id => id===NONE || cats.some(c=> c.id===id));
		for (const c of cats){ if (!order.includes(c.id)) order.push(c.id); }
		if (!order.includes(NONE)) order.push(NONE);
		const labelFor = (id)=> id===NONE ? this._t('sort.none') : (cats.find(c=>c.id===id)?.name || id);
		const onDragStart = (e, idx)=>{ e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('text/plain', String(idx)); };
		const onDragOver = (e)=>{ e.preventDefault(); e.currentTarget.classList.add('dragover'); };
		const onDragLeave = (e)=>{ e.currentTarget.classList.remove('dragover'); };
		const onDrop = (e, toIdx)=>{
			e.preventDefault(); e.currentTarget.classList.remove('dragover');
			const fromIdx = Number(e.dataTransfer.getData('text/plain'));
			if (!Number.isFinite(fromIdx)) return;
			const arr = [...order];
			const [it] = arr.splice(fromIdx,1);
			arr.splice(toIdx,0,it);
			this._catOrderDraft = arr; this.requestUpdate();
		};
		const save = async ()=>{
			try{ await this.hass.callService('chores4kids','reorder_categories',{ order: order.filter(id=> id!==NONE) }); }catch{}
			this._catOrderDraft = null;
			this._sortModalOpen=false; this.requestUpdate();
		};
		const reset = ()=>{ const arr = cats.map(c=> c.id); arr.push(NONE); this._catOrderDraft = arr; this.requestUpdate(); };
		return html`<div class="overlay ${this._sortModalOpen?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) { this._sortModalOpen=false; this._catOrderDraft=null; } }}>
			${this._sortModalOpen ? html`<div class="modal" style="max-width: 560px; width: min(95vw, 560px);" @click=${e=>e.stopPropagation()}>
				<h3>${this._t('sort.title')}</h3>
				<div style="font-size:.9rem; color: var(--secondary-text-color);">${this._t('sort.categories_order')}</div>
				<ul class="sort-list">
					${order.map((id, idx)=> html`
						<li class="sort-item" draggable="true" @dragstart=${e=> onDragStart(e, idx)} @dragover=${onDragOver} @dragleave=${onDragLeave} @drop=${e=> onDrop(e, idx)}>
							<span class="sort-handle">⋮⋮</span>
							<span style="flex:1;">${labelFor(id)}</span>
						</li>
					`)}
				</ul>
				<div class="row" style="justify-content:flex-end; gap:8px;">
					<button class="btn-ghost" @click=${reset}>${this._t('sort.reset')}</button>
					<button class="btn-primary" @click=${save}>${this._t('sort.save')}</button>
				</div>
			</div>`: ''}
		</div>`;
	}
	
	_renderReassignModal(){
		const task = this._reassignTask;
		if (!task) return '';
		
		const approveOnly = async () => {
			await this.hass.callService('chores4kids','approve_task',{ task_id: task.id });
			this._reassignTask = null;
			this.requestUpdate();
		};
		
		const approveAndReassign = async () => {
			// First approve
			await this.hass.callService('chores4kids','approve_task',{ task_id: task.id });
			
			// Then assign today's version to same child(ren)
			const targetIds = Array.isArray(task.repeat_child_ids) && task.repeat_child_ids.length 
				? task.repeat_child_ids 
				: (task.repeat_child_id ? [task.repeat_child_id] : [task.assigned_to]);
			
			for (const childId of targetIds) {
				try {
					// Find the unassigned template task
					const templates = this._store.allTasks.filter(t => 
						!t.assigned_to && 
						t.title === task.title && 
						Number(t.points) === Number(task.points)
					);
					
					if (templates.length > 0) {
						await this.hass.callService('chores4kids','assign_task',{ 
							task_id: templates[0].id, 
							child_id: childId 
						});
						this._setBonusVisualState(templates[0].id, 'assigned');
					}
				} catch(e) {
					console.error('Failed to reassign task:', e);
				}
			}
			
			this._reassignTask = null;
			this.requestUpdate();
		};
		
		return html`<div class="overlay ${task?'open':''}" @click=${e=>{ if (e.target.classList.contains('overlay')) { this._reassignTask=null; this.requestUpdate(); } }}>
			<div class="modal" style="max-width: 560px; width: min(95vw, 560px);" @click=${e=>e.stopPropagation()}>
				<h3>${this._t('overdue.reassign_prompt')}</h3>
				<div style="padding: 16px 0; color: var(--secondary-text-color);">
					<div><strong>${task.title}</strong></div>
					<div style="margin-top:8px; font-size:0.9rem;">${task.assigned_to_name || task.assigned_to}</div>
				</div>
				<div class="row" style="justify-content:flex-end; gap:8px;">
					<button class="btn-ghost" @click=${approveOnly}>${this._t('overdue.no')}</button>
					<button class="btn-primary" @click=${approveAndReassign}>${this._t('overdue.yes')}</button>
				</div>
			</div>
		</div>`;
	}

	_openTaskDescription(task, e) {
		try{
			const path = e.composedPath();
			if (path.some(el => {
				if (!el || !el.tagName) return false;
				const tag = el.tagName;
				return tag === 'BUTTON' || tag === 'HA-ICON-BUTTON' || el.classList?.contains?.('btn') || el.classList?.contains?.('btn-primary') || el.classList?.contains?.('btn-ghost') || el.classList?.contains?.('btn-danger');
			})) {
				return;
			}
		}catch(err){}

		// Ensure we have description (rendered tasks should be enriched, but fallback just in case)
		let desc = task.description;
		if (!desc && task.id && this._store?.allTasks) {
			const full = this._store.allTasks.find(t=> t.id===task.id);
			if (full) desc = full.description;
		}

		if (desc) {
			this._viewingTaskDesc = desc === task.description ? task : { ...task, description: desc };
			this.requestUpdate();
		}
	}
	_closeTaskDescription() {
		this._viewingTaskDesc = null;
		this.requestUpdate();
	}
	_renderDescriptionModal() {
		if (!this._viewingTaskDesc) return '';
		return html`
			<div class="overlay open" @click=${()=>this._closeTaskDescription()}>
				<div class="modal" style="max-width: 500px;" @click=${e=>e.stopPropagation()}>
					<div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 12px;">
						<h3 style="margin:0; padding-right: 16px;">${this._viewingTaskDesc.title}</h3>
						<ha-icon icon="mdi:close" style="cursor:pointer;" @click=${()=>this._closeTaskDescription()}></ha-icon>
					</div>
					<div style="white-space: pre-wrap;">${this._viewingTaskDesc.description}</div>
				</div>
			</div>
		`;
	}

	// ------- CHILD VIEW -------
	_findChildSensor(){
		const childName = this._childName || this.config.child;
		if (!childName) return null;
		const slug = (v)=> (v||"")
			.normalize('NFKD')
			.replace(/[̀-ͯ]/g, '')
			.replace(/[^a-zA-Z0-9]+/g, '_')
			.replace(/^_+|_+$/g, '')
			.toLowerCase() || 'child';
		const targetSlug = slug(childName);
		if (this._idChild && this.hass.states[this._idChild]){
			const s = this.hass.states[this._idChild];
			if (s?.attributes?.child_id) return s;
		}
		const sensors = Object.values(this.hass.states).filter(s=> s.entity_id?.startsWith("sensor.") && s.attributes?.child_id);
		const found = sensors.find(s=> (s.attributes?.name||"").toLowerCase() === String(childName).toLowerCase() || (s.attributes?.slug||"") === targetSlug);
		if (found?.entity_id) this._idChild = found.entity_id; return found;
	}
	// ----- Chore order (parents only) -----
	_startTaskDrag(e, task, group, tasks, childId){
		if (this._taskDrag || e.button !== 0 || !e.isPrimary) return;
		e.preventDefault();
		const handle = e.currentTarget;
		const tile = handle.closest('.chore-occurrence');
		const grid = tile.parentElement;
		const scroller = grid.closest('.child-tasks-scroll');
		// Unfinished chores are rendered first, in the same order as tasks.
		const tiles = [...grid.querySelectorAll(':scope > .chore-occurrence')].slice(0, tasks.length);
		const from = tiles.indexOf(tile);
		const start = tile.getBoundingClientRect();
		const gridStart = grid.getBoundingClientRect();
		const pointer = { x: e.clientX, y: e.clientY };
		let to = from, frame = 0;
		const clamp = (v, min, max)=> Math.max(min, Math.min(max, v));
		const place = ()=>{
			const g = grid.getBoundingClientRect();
			// Staying inside the grid also stops the tile from extending the scroll area.
			const left = clamp(start.left + pointer.x - e.clientX, g.left, g.right - start.width);
			const top = clamp(start.top + pointer.y - e.clientY, g.top, g.bottom - start.height);
			const homeLeft = g.left + start.left - gridStart.left;
			const homeTop = g.top + start.top - gridStart.top;
			tile.style.transform = `translate(${left - homeLeft}px, ${top - homeTop}px)`;
			let best = Infinity;
			tiles.forEach((el, i)=>{
				const r = i === from
					? { left: homeLeft, top: homeTop, right: homeLeft + start.width, bottom: homeTop + start.height }
					: el.getBoundingClientRect();
				const d = Math.hypot(Math.max(r.left - pointer.x, 0, pointer.x - r.right), Math.max(r.top - pointer.y, 0, pointer.y - r.bottom));
				if (d < best){ best = d; to = i; }
			});
			tiles.forEach((el, i)=> el.classList.toggle('drop-target', i === to && i !== from));
		};
		const tick = ()=>{
			const r = scroller.getBoundingClientRect();
			const edge = 56;
			const top = Math.max(r.top, 0), bottom = Math.min(r.bottom, window.innerHeight);
			const step = pointer.y < top + edge ? -8 : pointer.y > bottom - edge ? 8 : 0;
			if (step){
				const before = scroller.scrollTop;
				scroller.scrollTop += step;
				const g = grid.getBoundingClientRect();
				// Then scroll the page, but only while this category continues off screen.
				if (scroller.scrollTop === before && (step < 0 ? g.top < 0 : g.bottom > window.innerHeight)) window.scrollBy(0, step);
				place();
			}
			frame = requestAnimationFrame(tick);
		};
		const move = (ev)=>{ if (ev.pointerId !== e.pointerId) return; pointer.x = ev.clientX; pointer.y = ev.clientY; place(); };
		const up = (ev)=>{ if (ev.pointerId !== e.pointerId) return; move(ev); finish(true); };
		const cancel = (ev)=>{ if (ev.pointerId === e.pointerId) finish(false); };
		const key = (ev)=>{ if (ev.key === 'Escape'){ ev.preventDefault(); ev.stopPropagation(); finish(false); } };
		const finish = (commit)=>{
			if (!this._taskDrag) return;
			this._taskDrag = null;
			cancelAnimationFrame(frame);
			handle.removeEventListener('pointermove', move);
			handle.removeEventListener('pointerup', up);
			handle.removeEventListener('pointercancel', cancel);
			handle.removeEventListener('lostpointercapture', cancel);
			window.removeEventListener('keydown', key, true);
			tile.style.transform = '';
			tile.classList.remove('dragging');
			tiles.forEach(el=> el.classList.remove('drop-target'));
			if (commit && to !== from) this._saveTaskOrder(task, group, tasks, to, childId);
			this.requestUpdate();
		};
		this._taskDrag = { finish };
		tile.classList.add('dragging');
		handle.addEventListener('pointermove', move);
		handle.addEventListener('pointerup', up);
		handle.addEventListener('pointercancel', cancel);
		handle.addEventListener('lostpointercapture', cancel);
		window.addEventListener('keydown', key, true);
		handle.setPointerCapture(e.pointerId);
		frame = requestAnimationFrame(tick);
	}
	async _onTaskHandleKey(e, task, group, tasks, childId){
		const step = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
		if (!step || this._taskDrag) return;
		e.preventDefault();
		const to = tasks.findIndex(t=> t.id === task.id) + step;
		if (to < 0 || to >= tasks.length) return;
		this._saveTaskOrder(task, group, tasks, to, childId);
		await this.updateComplete;
		[...this.renderRoot.querySelectorAll('.task-handle')].find(el=> el.dataset.taskId === task.id)?.focus();
	}
	async _saveTaskOrder(task, group, tasks, to, childId){
		const next = tasks.filter(t=> t.id !== task.id);
		next.splice(to, 0, task);
		// Show the new order until the updated sensor state arrives.
		const pending = { group, ids: next.map(t=> t.id) };
		this._taskOrderPending = pending;
		this.requestUpdate();
		const clear = ()=>{ if (this._taskOrderPending === pending){ this._taskOrderPending = null; this.requestUpdate(); } };
		try{
			// Copies of one chore share a saved place; the copy that was moved decides it.
			const order = next.filter(t=> t.id === task.id || !task.order_key || t.order_key !== task.order_key).map(t=> t.id);
			await this.hass.callService('chores4kids', 'reorder_child_tasks', { child_id: childId, order });
			setTimeout(clear, 1500);
		}catch(err){
			console.warn('Chores4Kids: could not save the chore order', err);
			clear();
		}
	}
	_renderChild(){
		const pointsEnabled = this._pointsEnabled();
		const s = this._findChildSensor();
		if (!s){ return html`<ha-card header="${this._t('card.child_title_fallback',{name: this._childName||this.config.child||''})}"><div class="card-content">${this._t('msg.child_not_found')}</div></ha-card>`; }

		// Fetch store once
		const store = this._store;
		const allTasksMap = new Map((store.allTasks||[]).map(t=>[t.id, t]));
		const templateCandidatesBySignature = new Map();
		for (const t of (store.allTasks||[]).filter(task=> !task?.assigned_to)){
			const sig = `${String(t?.title||'').trim().toLowerCase()}|${Number(t?.points||0)}`;
			const arr = templateCandidatesBySignature.get(sig) || [];
			arr.push(t);
			templateCandidatesBySignature.set(sig, arr);
		}

		const progress = s.attributes.shop_progress || {};
		const myChildId = s?.attributes?.child_id;

		// Enrich tasks with description from master list if missing
		const rawTasks = (s.attributes.tasks||[]).filter(t=> ['assigned','in_progress','awaiting_approval','approved'].includes(t.status));
		const tasks = rawTasks.map(t => {
			const full = allTasksMap.get(t.id) || null;
			const sig = `${String(t?.title||'').trim().toLowerCase()}|${Number(t?.points||0)}`;
			const tplCandidates = templateCandidatesBySignature.get(sig) || [];
			const tpl = tplCandidates.find(x=> !!x?.bonus_enabled || !!String(x?.bonus_title||'').trim() || Number(x?.bonus_points||0)>0)
				|| tplCandidates[0]
				|| null;
			const merged = { ...(full||{}), ...t };
			const description = String(merged?.description||'').trim() || String(full?.description||'').trim() || '';
			const bonusTitle = String(merged?.bonus_title||'').trim() || String(tpl?.bonus_title||'').trim();
			const bonusPointsRaw = (merged?.bonus_points != null) ? merged.bonus_points : tpl?.bonus_points;
			const bonusPoints = Number(bonusPointsRaw||0);
			const bonusEnabled = (merged?.bonus_enabled != null)
				? !!merged.bonus_enabled
				: (!!tpl?.bonus_enabled || !!bonusTitle || bonusPoints > 0);
			return {
				...merged,
				description,
				bonus_enabled: bonusEnabled,
				bonus_title: bonusTitle,
				bonus_points: bonusPoints,
			};
		});

		const dailyTasks = tasks.filter(t=> !t?.due);
		const weeklyTasks = tasks.filter(t=> !!t?.due);

		// shop items
		let shopSensor = this._idShop && this.hass.states[this._idShop];
		if (!shopSensor){ shopSensor = Object.values(this.hass.states).find(st=> st?.entity_id?.includes('chores4kids_shop')); if (shopSensor?.entity_id) this._idShop = shopSensor.entity_id; }
		const items = (pointsEnabled && this._shopOpen) ? (shopSensor?.attributes?.items||[]).filter(i=>i.active!==false && (!i.child_ids?.length || i.child_ids.includes(s.attributes.child_id))) : [];

		const deliveries = this._shopOpen ? (shopSensor?.attributes?.purchases || []).filter(p=>p.child_id===s.attributes.child_id && p.requires_delivery).reverse() : [];
		const canSort = this._canManage();
		const renderTaskGroups = (taskList, section)=>{
			if (taskList.length===0) return html`<i>${this._t('msg.no_tasks')}</i>`;
			const taskStatusOrder = (task)=>{
				const st = String(task?.status||'');
				const hasBonus = this._hasBonusTask(task);
				const bonusDoneOrApproved = !!task?.bonus_approved || this._getBonusVisualState(task)==='done';
				if ((st === 'awaiting_approval' || st === 'approved') && hasBonus && !bonusDoneOrApproved) return 0;
				if (st === 'assigned' || st === 'in_progress') return 0;
				if (st === 'awaiting_approval') return 1;
				if (st === 'approved') return 2;
				return 3;
			};
			const NONE='__none__';
			const order = this._catOrderResolved();
			const cats = store.categories||[]; // Use captured store
			const catFor=(id)=> (id && id!==NONE) ? (cats.find(c=> c.id===id) || null) : null;
			const nameFor=(id)=> id===NONE? this._t('sort.none') : (catFor(id)?.name || id);
			const colorFor=(id)=>{ try{ return id===NONE? '' : this._normalizeHexColor(catFor(id)?.color); }catch{ return ''; } };
			// group tasks by primary category (based on order)
			const groups = new Map();
			for (const t of taskList){
				const ids = Array.isArray(t.categories)? t.categories:[];
				let pid = NONE;
				for (const cid of order){ if (cid!==NONE && ids.includes(cid)){ pid=cid; break; } }
				if (!groups.has(pid)) groups.set(pid, []);
				groups.get(pid).push(t);
			}
			const catIdsToShow = order.filter(id=> groups.has(id));
			return catIdsToShow.map(cid=> {
				const group = `${myChildId}|${section}|${cid}`;
				const pending = this._taskOrderPending?.group === group ? this._taskOrderPending.ids : [];
				const rank = (t)=>{ const i = pending.indexOf(t.id); return i < 0 ? pending.length : i; };
				const shown = [...groups.get(cid)].sort((a,b)=> (taskStatusOrder(a) - taskStatusOrder(b)) || (rank(a) - rank(b)));
				const sortable = canSort ? shown.filter(t=> taskStatusOrder(t) === 0) : [];
				return html`
				<div class="cat-section chore-layout" data-columns=${c4kSettings(this.hass).chore_columns || 'auto'}>
					<div class="cat-title">${nameFor(cid)}</div>
					<div class="chore-grid">
					${shown.map(t=>{
						const showHandle = sortable.length > 1 && sortable.includes(t);
						const groupColor = colorFor(cid);
						const bonusInfo = this._bonusByDateInfo(t);
						const bonusBy = bonusInfo?.dateStr;
						const bonusClass = bonusInfo?.expired ? 'chip chip-bonus chip-bonus-expired' : 'chip chip-bonus';
						const bonusTitle = String(t?.bonus_title||'').trim();
						const bonusPoints = Number(t?.bonus_points||0);
						const hasBonusTask = !!t?.bonus_enabled || !!bonusTitle || bonusPoints > 0;
						const bonusTaskLabel = bonusTitle ? `${this._t('lbl.bonus')}: ${bonusTitle}` : this._t('lbl.bonus');
						const bonusApproved = !!t?.bonus_approved;
						const bonusCompleted = !!t?.bonus_completed_ts;
						const bonusVisual = this._getBonusVisualState(t);
						const bonusMainDone = (t?.status === 'awaiting_approval' || t?.status === 'approved');
						const claimedById = t?.fastest_wins_claimed_by_child_id;
						const claimedByName = t?.fastest_wins_claimed_by_child_name || claimedById;
						const isTakenByOther = !!t?.fastest_wins && !!claimedById && !!myChildId && claimedById !== myChildId;
						const isOverdue = this._isTaskOverdue(t);
						const rowStyle = (!isOverdue && groupColor)
							? `background: color-mix(in srgb, ${groupColor} 10%, var(--card-background-color)); box-shadow: inset 6px 0 0 ${groupColor};`
							: '';
						const hasTaskIcon = !!t?.icon;
						return html`<div class="chore-occurrence ${showHandle?'can-sort':''}">
							<div class="task ${isOverdue?'task-overdue':''} ${hasTaskIcon?'has-icon':'no-icon'}" style="${rowStyle} cursor:${t.description?'pointer':'default'};" @click=${(e)=>this._openTaskDescription(t,e)}>
								${showHandle ? html`<button class="task-handle" data-task-id=${t.id} title=${this._t('task.reorder')} aria-label="${this._t('task.reorder')}: ${t.title}"
									@pointerdown=${(e)=>this._startTaskDrag(e, t, group, sortable, myChildId)}
									@keydown=${(e)=>this._onTaskHandleKey(e, t, group, sortable, myChildId)}
									@contextmenu=${(e)=>e.preventDefault()}><ha-icon icon="mdi:drag"></ha-icon></button>` : ''}
								<div class="task-icon">${c4kTaskIcon(t.icon)}</div>
								<div>
									<div class="title ${t.status==='approved' ? 'completed' : ''}">${t.title}</div>
									<div class="meta">
										${pointsEnabled ? html`<span class="chip chip-points">${t.points} ${this._t('lbl.points')}</span>`:''}
										${pointsEnabled && t.penalty_deadline && ['assigned','in_progress'].includes(this._effectiveStatus(t)) ? html`<span class="chip">${this._t('ph.due')} · ${new Intl.DateTimeFormat(c4kCardLocale(this.config?.language, this.hass), {dateStyle:'short',timeStyle:'short',timeZone:this.hass.config?.time_zone}).format(t.penalty_deadline)} · −${t.penalty_points} ${this._t('lbl.points')}</span>` : ''}
										${this._renderDeadline(t)}
										${(pointsEnabled && bonusBy) ? html`<span class="${bonusClass}">${this._t('lbl.early_bonus_by',{ points: Number(t.early_bonus_points||0), date: bonusBy })}</span>` : ''}
										${(pointsEnabled && !!t?.time_bonus_enabled	&& String(t?.time_bonus_before||'').trim() && Number(t?.time_bonus_points||0) > 0 && !t?.carried_over) ? html`<span class="chip chip-bonus">+${Number(t.time_bonus_points)} ${this._t('lbl.points')} if before ${String(t.time_bonus_before).trim()}</span>` : ''}
										${this._isTaskOverdue(t)? html` <span class="chip status-overdue">${this._t('status.overdue')}</span>`:''}
									</div>
								</div>
								<div class="actions" style="display:flex; flex-direction:column; gap:6px;">
									${isTakenByOther ? html`<span class="chip status-taken">${this._t('lbl.taken_by',{name: claimedByName||'—'})}</span>`
										: t.status==="assigned" ? (t.quick_complete ? html`<button class="btn-primary task-done" ?disabled=${this._isTaskBusy(t.id)} @click=${()=>this._completeNow(t)}>${this._t('btn.task_done')}</button>` : html`<button class="btn-primary start-task" ?disabled=${this._isTaskBusy(t.id)} @click=${()=>this._advance(t)}>${this._t('btn.start_task')}</button>`)
										: t.status==="in_progress" ? html`<button class="btn-primary complete-task" ?disabled=${this._isTaskBusy(t.id)} @click=${()=>this._advance(t)}>${this._t('btn.complete_task')}</button>`
										: t.status==="awaiting_approval" ? html`<span class="chip status-awaiting_approval">${this._t('lbl.awaiting')}</span>`
										: html`<span class="chip status-approved">✓ ${this._t('btn.done')}</span>`}
									${this.config?.debug_mode && !this._isTaskOverdue(t) && t.status!=="approved" ? html`
										<button class="btn-ghost" style="font-size:0.75rem; padding:4px 8px;" @click=${()=>this._debugMarkOverdue(t)}>${this._t('debug.mark_overdue')}</button>
									` : ''}
								</div>
							</div>
							${(pointsEnabled && hasBonusTask) ? html`
								<div class="bonus-wrap">
									<div class="bonus-link" aria-hidden="true"></div>
									<div class="bonus-subtask">
										<div class="bonus-subtask-title">${bonusTaskLabel}</div>
										<div class="bonus-subtask-meta">
											${bonusPoints>0 ? html`<span class="chip chip-points">+${bonusPoints} ${this._t('lbl.points')}</span>` : ''}
										</div>
										<div class="bonus-subtask-actions">
											${bonusApproved ? html`<span class="chip status-approved">✓ ${this._t('btn.done')}</span>` : (bonusVisual==='done') ? html`<span class="chip status-awaiting_approval">${this._t('lbl.awaiting')}</span>` : bonusVisual==='in_progress' ? html`<button class="btn-primary complete-task" ?disabled=${!bonusMainDone} @click=${()=>this._onChildBonusVisualClick(t)}>${this._t('btn.complete_bonus')}</button>` : html`<button class="btn-primary start-task" ?disabled=${!bonusMainDone} @click=${()=>this._onChildBonusVisualClick(t)}>${this._t('btn.start_task')}</button>`}
										</div>
									</div>
								</div>
							` : ''}
						</div>`;
					})}
					</div>
				</div>
			`; });
		};
		return html`
			<ha-card header="${s.attributes.name}">
				<div class="card-content">
					<div class="header-row">
						${pointsEnabled ? html`<span class="header-points">${s.state} ${this._t('lbl.points')}</span>`:''}
						${c4kSettings(this.hass).show_task_counts ? html`
							<span class="chip tasks-left">${this._t('status.tasks_left')} · ${progress.tasks_left ?? 0}</span>
							${progress.overdue_count ? html`<span class="chip overdue-count">${this._t('status.overdue_count')} · ${progress.overdue_count}</span>` : ''}
						` : ''}
						${pointsEnabled && progress.locked ? html`<span class="chip shop-locked" role="status"><ha-icon icon="mdi:lock"></ha-icon>
							${this._t('status.shop_locked')} · ${progress.required_left ? this._t('status.tasks_left') : this._t('lbl.awaiting')} · ${progress.required_left || progress.required_approvals}
						</span>` : ''}
						${pointsEnabled && !progress.locked ? html`<button class="btn-primary" @click=${()=>{ this._shopOpen = true; this.requestUpdate(); }}>${this._t('shop.title')}</button>`:''}
					</div>
					<div class="tasks child-tasks-scroll">
						${dailyTasks.length ? html`<div class="section"><h3 style="margin:0 0 8px;">${this._t('section.daily_tasks')}</h3>${renderTaskGroups(dailyTasks, 'daily')}</div>` : ''}
						${weeklyTasks.length ? html`<div class="section"><h3 style="margin:0 0 8px;">${this._t('section.weekly_tasks')}</h3>${renderTaskGroups(weeklyTasks, 'weekly')}</div>` : (dailyTasks.length? '' : html`<i>${this._t('msg.no_tasks')}</i>`)}
					</div>
					${pointsEnabled && !progress.locked ? html`<div class="overlay shop-child-overlay ${this._shopOpen?'open':''}" @click=${e=>{ if(e.target.classList.contains('overlay')) this._shopOpen=false; }}>
						<div class="modal shop-child-modal" @click=${e=>e.stopPropagation()}>
							<h3 style="margin:0 0 8px;">${this._t('shop.title')}</h3>
							<div class="shop-grid">
								${items.map(i=> html`
									<div class="shop-item ${this._buyingItemId===i.id ? 'is-buying' : ''} ${this._buySuccessItemId===i.id ? 'is-bought' : ''}">
										${i.image ? html`<div class="img-wrap"><img src="${this._resolveUrl(i.image)}" alt="${i.title}" loading="lazy" decoding="async"></div>` : html`<div class="img-wrap" style="display:grid;place-items:center;opacity:.7;">${i.icon? html`<ha-icon icon="${i.icon}" style="--mdc-icon-size:48px"></ha-icon>`:'?'}</div>`}
										<div class="body">
											<div class="title">${i.title}</div>
											<div class="meta"><span class="chip chip-points">${i.price} ${this._t('lbl.points')}</span></div>
											<button class="btn-primary" ?disabled=${Number(s.state)<Number(i.price) || this._buyingItemId===i.id} @click=${()=>this._buy(i, s.attributes.child_id)}>${this._buySuccessItemId===i.id ? this._t('shop.bought') : this._t('shop.buy')}</button>
										</div>
									</div>
								`)}
							</div>
							${deliveries.length ? html`<h3>${this._t('shop.history')}</h3>${deliveries.map(p=>html`<p><b>${p.title}</b> · ${this._deliveryStatus(p)}</p>`)}` : ''}
							<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
								<button class="btn-ghost" @click=${()=>this._shopOpen=false}>${this._t('form.cancel')}</button>
							</div>
						</div>
					</div>` : ''}
				</div>
			</ha-card>
			${this._renderDescriptionModal()}
			${this._renderConfirmDone(tasks, myChildId)}
		`;
	}

	// ===== Actions (admin + child) =====
	async _addChild(){ if(!this._name) return; await this.hass.callService('chores4kids','add_child',{ name: this._name }); this._name=''; }
	async _removeChild(c){ if(!confirm(this._t('confirm.delete_child',{name:c.name}))) return; await this.hass.callService('chores4kids','remove_child',{ child_id: c.id }); }
	_openPoints(c){ if(!this._pointsEnabled()) return; this._pointsChild=c; this._pointsValue=5; this.requestUpdate(); }
	_closePoints=()=>{ this._pointsChild=null; this.requestUpdate(); }
	async _addPointsQuick(n){ if(!this._pointsEnabled()) return; if(!this._pointsChild) return; const pts=Number(n||0); if(!Number.isFinite(pts)||pts===0) return; await this.hass.callService('chores4kids','add_points',{ child_id: this._pointsChild.id, points: pts }); this._closePoints(); }
	async _resetPoints(c){ if(!this._pointsEnabled()) return; if(!confirm(this._t('btn.reset_points')+'?')) return; await this.hass.callService('chores4kids','reset_points',{ child_id: c.id }); }
	async _promptRename(c){ const nn=prompt(this._t('btn.rename'), c.name); if(!nn || nn===c.name) return; await this.hass.callService('chores4kids','rename_child',{ child_id:c.id, new_name: nn }); }
	get _showTitleError(){ return (this._touchedTitle && !(String(this._taskTitle||'').trim().length>0)); }
	get _pointsErrorKey(){ if(!this._pointsEnabled()) return null; if(!this._touchedPoints) return null; const raw=String(this._taskPoints??'').trim(); if(raw==='') return 'err.points_required'; const n=Number(raw); if(!Number.isFinite(n)) return 'err.points_number'; if(n<0) return 'err.points_positive'; return null; }
	get _showPointsError(){ return !!this._pointsErrorKey; }
	get _hasFormErrors(){ return this._showTitleError || (this._pointsEnabled() && (this._showPointsError || (this._penaltyEnabled && !(Number.isInteger(Number(this._penaltyAmount ?? 1)) && Number(this._penaltyAmount ?? 1)>0)))); }
	_pickIcon(id){ this._taskIcon=id; try{ const arr=Array.isArray(this._iconRecents)? [...this._iconRecents]:[]; const next=[id,...arr.filter(x=>x!==id)].slice(0,12); this._iconRecents=next; localStorage.setItem('c4k_icn_recent', JSON.stringify(next)); }catch{} this._iconModalOpen=false; this.requestUpdate(); }
	_openCustomIconModal(){ this._customIconModalOpen = true; this._customIconSearch = ''; this._customIconPreview = ''; this._customIconLabel = ''; this._customIconEditing = ''; this._iconDisplayLimit = 200; this._iconModalOpen = false; if(!this._availableIcons || !this._availableIcons.length) this._availableIcons = __C4K_MDI_ICON_NAMES__.split(' ').map(name => 'mdi:' + name); this.requestUpdate(); }
	_closeCustomIconModal(){ this._customIconModalOpen = false; this._customIconSearch = ''; this._customIconPreview = ''; this._customIconLabel = ''; this._customIconEditing = ''; this._iconDisplayLimit = 200; this.requestUpdate(); }
	_uploadedIcons(){ return Object.entries(this._getBackendUiColors().task_icons || {}).map(([id, label])=> ({id, label})); }
	_storeCustomIcons(icons){
		try{ localStorage.setItem('c4k_custom_icons', JSON.stringify(icons)); }catch{}
		this._customIcons = icons;
		this.requestUpdate();
	}
	_previewCustomIcon(icon){
		// A saved built-in icon keeps its name when another picture is chosen for it.
		if (!this._customIconEditing || this._customIconEditing.startsWith('/')){
			this._customIconEditing = '';
			this._customIconLabel = icon.replace('mdi:','').split('-').map(w=> w.charAt(0).toUpperCase()+w.slice(1)).join(' ');
		}
		this._customIconPreview = icon;
		this.requestUpdate();
	}
	async _editCustomIcon({id, label}){
		this._customIconEditing = this._customIconPreview = id;
		this._customIconLabel = label;
		this.requestUpdate();
		await this.updateComplete;
		this.renderRoot?.querySelector('#c4k-custom-icon-name')?.focus();
	}
	_uploadCustomIcon = async (event)=>{
		const icon = await c4kUploadTaskIcon(this.hass, event.target, ()=> alert(this._t('icon.upload_failed')));
		if (!icon?.id || !this._customIconModalOpen) return;
		// Offer the new image for naming, ready to be used by the task.
		await this._editCustomIcon(icon);
		this._customIconEditing = '';
		this.requestUpdate();
	}
	async _saveCustomIcon(){
		const icon = String(this._customIconPreview||'').trim();
		const label = String(this._customIconLabel||'').trim();
		const editing = this._customIconEditing;
		if (!icon || !label) return;
		if (icon.startsWith('/')){
			if (this._uploadedIcons().find(i=> i.id === icon)?.label !== label){
				try{
					await this.hass.callService('chores4kids', 'rename_task_icon', { icon_id: icon, label });
				}catch{
					alert(this._t('icon.save_failed'));
					return;
				}
			}
		}else{
			const icons = [...(this._customIcons || [])];
			if (icon !== editing && icons.some(c => c.id === icon)){
				alert(this._t('icon.duplicate'));
				return;
			}
			const at = icons.findIndex(c=> c.id === editing);
			icons.splice(at < 0 ? icons.length : at, at < 0 ? 0 : 1, { id: icon, label });
			this._storeCustomIcons(icons);
		}
		if (!editing){
			this._pickIcon(icon);
			this._closeCustomIconModal();
			return;
		}
		if (this._taskIcon === editing) this._taskIcon = icon;
		this._customIconEditing = this._customIconPreview = this._customIconLabel = '';
		this.requestUpdate();
	}
	async _deleteCustomIcon({id, label, uploaded}){
		if (uploaded){
			if (!confirm(`${this._t('btn.delete')} “${label}”?`)) return;
			try{
				await this.hass.callService('chores4kids', 'delete_task_icon', { icon_id: id });
			}catch{
				alert(this._t('icon.save_failed'));
				return;
			}
		}else{
			this._storeCustomIcons((this._customIcons||[]).filter(c=> c.id !== id));
		}
		this._iconRecents = (this._iconRecents || []).filter(recent => recent !== id);
		try{ localStorage.setItem('c4k_icn_recent', JSON.stringify(this._iconRecents)); }catch{}
		if (this._customIconEditing === id || this._customIconPreview === id){
			this._customIconEditing = this._customIconPreview = this._customIconLabel = '';
		}
		this.requestUpdate();
	}
	async _waitForNewTemplateTask(beforeUnassignedIds, sig, timeoutMs=6000){
		const start = Date.now();
		const sleep = (ms)=> new Promise(r=> setTimeout(r, ms));
		const wantTitle = String(sig?.title||'').trim();
		const wantPoints = Number(sig?.points||0);
		while ((Date.now() - start) < (Number(timeoutMs)||6000)){
			try{
				const candidates = (this._store.allTasks||[])
					.filter(t=> !t.assigned_to && !(beforeUnassignedIds?.has?.(t.id)))
					.filter(t=> String(t.title||'').trim()===wantTitle && Number(t.points||0)===wantPoints);
				if (candidates.length){
					// Prefer the most recently created
					candidates.sort((a,b)=>{ try{ return new Date(b.created).getTime() - new Date(a.created).getTime(); }catch{ return 0; } });
					return candidates[0];
				}
			}catch{ /* ignore */ }
			await sleep(150);
		}
		return null;
	}
	async _createTask(){
		const pointsEnabled = this._pointsEnabled();
		this._touchedTitle=true;
		this._touchedPoints = pointsEnabled;
		if(this._hasFormErrors) return;
		const beforeUnassignedIds = new Set((this._store.allTasks||[]).filter(t=>!t.assigned_to).map(t=>t.id));
		const scheduleMode = this._weeklyEnabled ? 'weekly' : (this._monthlyEnabled ? 'monthly' : (this._repeatEnabled ? 'repeat' : ''));
		const repeatOn = (scheduleMode === 'repeat');
		const bonusOn = pointsEnabled ? !!this._taskEarlyBonusEnabled : false;
		const dueVal = (bonusOn && (scheduleMode==='repeat' || scheduleMode==='weekly' || scheduleMode==='monthly')) ? undefined : (String(this._taskDue||'').trim() || undefined);
		const _days = scheduleMode==='weekly' ? [this._weeklyDay] : repeatOn ? Array.from(this._repeatDays||[]) : [];
		const _ids = repeatOn ? Array.from(this._repeatAssign||[]) : [];
		const _cats = Array.from(this._taskCategories||[]);
		const _persist = (scheduleMode==='weekly' || scheduleMode==='monthly') ? false : !!this._persistUntilDone;
		const _quick = !!this._quickComplete;
		const _skip = !!this._skipApproval;
		const _fastest = !!this._fastestWins;
		const _bonusEnabled = pointsEnabled ? !!this._taskBonusEnabled : false;
		const _bonusTitle = _bonusEnabled ? String(this._taskBonusTitle||'').trim() : '';
		const _bonusPoints = _bonusEnabled ? Number(this._taskBonusPoints||0) : 0;
		const _autoAssignIds = (scheduleMode ? Array.from(this._repeatAssign||[]) : []);
		
		// Check if today matches schedule - if so, auto-assign immediately
		const now = new Date();
		const jsDay = now.getDay(); // 0=Sun
		const weekdayMap = [6, 0, 1, 2, 3, 4, 5]; // Convert JS day (0=Sun) to backend format (0=Mon)
		const todayBackend = weekdayMap[jsDay];
		const assignToday = (
			scheduleMode==='weekly' ? (todayBackend===this._weeklyDay) :
			scheduleMode==='monthly' ? this._isMonthlyDay(now, this._monthlyDay) :
			repeatOn ? (_days.includes(todayBackend) || _days.includes(['mon','tue','wed','thu','fri','sat','sun'][todayBackend])) :
			false
		);
		
		// Always create a reusable unassigned template task.
		// If today is included in repeat_days, we then assign today's copies from the template
		// so the task stays editable under "Tasks" and assigned tasks remain linked.
		const taskData = {
			title:this._taskTitle,
			points: pointsEnabled ? Number(this._taskPoints) : 0,
			description:this._taskDesc||'',
			due: dueVal,
			monthly_day: scheduleMode === 'monthly' ? this._monthlyDay : undefined,
			schedule_mode: scheduleMode,
			time_bonus_enabled: (pointsEnabled ? !!this._taskTimeBonusEnabled : false),
			time_bonus_before: (pointsEnabled && this._taskTimeBonusEnabled) ? String(this._taskTimeBonusBefore||'').trim() : '',
			time_bonus_points: (pointsEnabled && this._taskTimeBonusEnabled) ? Number(this._taskTimeBonusPoints||0) : 0,
			early_bonus_enabled: bonusOn,
			early_bonus_days: (bonusOn && this._taskEarlyBonusDays!=='' && this._taskEarlyBonusDays!=null) ? Number(this._taskEarlyBonusDays) : undefined,
			early_bonus_points: (bonusOn && this._taskEarlyBonusPoints!=='' && this._taskEarlyBonusPoints!=null) ? Number(this._taskEarlyBonusPoints) : undefined,
			bonus_enabled: _bonusEnabled,
			icon:this._taskIcon||undefined,
			multiple_per_day: !!this._multiplePerDay,
			quick_complete: _quick,
			skip_approval: _skip,
			confirm_done: !!this._confirmDone,
			fastest_wins: _fastest,
			bonus_title: _bonusTitle,
			bonus_points: Number.isFinite(_bonusPoints) ? _bonusPoints : 0,
			repeat_days:_days,
			repeat_child_id: scheduleMode ? (((_autoAssignIds[0]||'') || undefined)) : undefined,
			repeat_child_ids: scheduleMode ? (_autoAssignIds.length ? _autoAssignIds : undefined) : undefined,
			persist_until_completed: _persist,
			penalty_points: pointsEnabled && this._penaltyEnabled ? Number(this._penaltyAmount ?? 1) : 0,
			due_time: this._taskDueTime || '',
			penalty_time: this._penaltyTime || '',
			mark_overdue: _persist ? !!this._markOverdue : true,
			categories: _cats
		};
		await this.hass.callService('chores4kids','add_task', taskData);

		if (assignToday && _autoAssignIds.length){
			const tpl = await this._waitForNewTemplateTask(beforeUnassignedIds, { title: this._taskTitle, points: pointsEnabled ? Number(this._taskPoints) : 0 });
			if (tpl?.id){
				for (const cid of _autoAssignIds){
					if(!cid) continue;
					await this.hass.callService('chores4kids','assign_task', { task_id: tpl.id, child_id: cid });
				}
			}
		}

		// Ensure Tasks section is visible after creating a task
		try{
			if (this._collapsed?.tasks){
				const next = { ...(this._collapsed||{}) };
				next.tasks = false;
				this._collapsed = next;
				localStorage.setItem('c4k_admin_collapsed', JSON.stringify(next));
			}
		}catch{}
		// Clear form and reset validation state so inputs don't show errors
		this._taskTitle=this._taskPoints=this._taskDesc=this._taskIcon='';
		this._taskDue=''; this._taskDueTime=''; this._penaltyEnabled=false; this._penaltyAmount=1; this._penaltyTime='';
		this._taskTimeBonusEnabled = false;
		this._taskTimeBonusBefore = '';
		this._taskTimeBonusPoints = '';
		this._taskEarlyBonusDays='';
		this._taskEarlyBonusPoints='';
		this._taskEarlyBonusEnabled=false;
		this._taskBonusEnabled=false;
		this._taskBonusTitle='';
		this._taskBonusPoints='';
		this._repeatDays=new Set();
		this._repeatAssign=new Set();
		this._repeatEnabled=false;
		this._weeklyEnabled=false; this._weeklyDay=0;
		this._monthlyEnabled=false; this._monthlyDay=1;
		this._taskCategories=new Set();
		this._markOverdue=true;
		this._persistUntilDone=false;
		this._multiplePerDay = false;
		this._quickComplete = false;
		this._skipApproval=false; this._confirmDone=false;
		this._fastestWins=false;
		this._touchedTitle=false; this._touchedPoints=false;
	}
	async _setStatus(taskId,status){
		try{
			await this.hass.callService('chores4kids','set_task_status',{ task_id: taskId, status });
		} finally {
			if (status!=='awaiting_approval'){
				this._clearCompleted(taskId);
			}
			if (status==='assigned'){
				this._setBonusVisualState(taskId, 'assigned');
			}
		}
	}
	_canManualReassign(task){
		try{
			// Only show when it matches the same scenario as the approval popup:
			// the (carry-over) task repeats today, but today's copy is missing.
			if(!(!!task?.skip_approval && !!task?.persist_until_completed && task?.status === 'approved')) return false;
			const isCarry = this._isTaskOverdue(task) || this._isFromBeforeToday(task);
			if(!isCarry) return false;
			if(!this._autoAssignActive(task)) return false;
			if(!this._isScheduledToday(task)) return false;
			const targetIds = Array.isArray(task.repeat_child_ids) && task.repeat_child_ids.length
				? task.repeat_child_ids
				: (task.repeat_child_id ? [task.repeat_child_id] : [task.assigned_to]);
			// Show button if at least one target child is missing today's copy
			for (const childId of targetIds) {
				if(!childId) continue;
				const alreadyHasTodays = (this._store.allTasks||[]).some(t =>
					!!t.assigned_to &&
					t.assigned_to === childId &&
					t.title === task.title &&
					Number(t.points) === Number(task.points) &&
					!t.carried_over &&
					['assigned','in_progress','awaiting_approval'].includes(t.status)
				);
				if(!alreadyHasTodays) return true;
			}
			return false;
		}catch{ return false; }
	}
	async _manualReassign(task){
		try{
			if(!task) return;
			// Only applicable when the task is a carry-over situation AND repeats today.
			// Note: backend clears carried_over when approving, so also infer carry-over by created < today.
			const isCarry = this._isTaskOverdue(task) || this._isFromBeforeToday(task);
			if(!isCarry || !this._autoAssignActive(task)) return;
			if(!this._isScheduledToday(task)) return;

			// Assign today's version to same child(ren)
			const targetIds = Array.isArray(task.repeat_child_ids) && task.repeat_child_ids.length
				? task.repeat_child_ids
				: (task.repeat_child_id ? [task.repeat_child_id] : [task.assigned_to]);

			// Find the unassigned template task once (preferred)
			const template = (this._store.allTasks||[]).find(t =>
				!t.assigned_to &&
				t.title === task.title &&
				Number(t.points) === Number(task.points)
			);

			for (const childId of targetIds) {
				try{
					if(!childId) continue;
					// Avoid creating duplicates if today's copy already exists
					const alreadyHasTodays = (this._store.allTasks||[]).some(t =>
						!!t.assigned_to &&
						t.assigned_to === childId &&
						t.title === task.title &&
						Number(t.points) === Number(task.points) &&
						!t.carried_over &&
						['assigned','in_progress','awaiting_approval'].includes(t.status)
					);
					if(alreadyHasTodays) continue;

					if(template?.id){
						await this.hass.callService('chores4kids','assign_task',{
							task_id: template.id,
							child_id: childId
						});
						this._setBonusVisualState(template.id, 'assigned');
					}else{
						// Fallback: if there's no template (e.g. task was created as assigned), create an assigned copy.
						const mode = String(task?.schedule_mode||'').toLowerCase();
						await this.hass.callService('chores4kids','add_task',{
							title: task.title,
							points: Number(task.points),
							description: task.description || '',
							icon: task.icon || undefined,
							multiple_per_day: !!task.multiple_per_day,
							quick_complete: !!task.quick_complete,
							skip_approval: !!task.skip_approval,
							confirm_done: !!task.confirm_done,
							persist_until_completed: !!task.persist_until_completed,
							categories: Array.isArray(task.categories) ? task.categories : [],
							monthly_day: mode==='monthly' ? (task.monthly_day || 1) : undefined,
							schedule_mode: (mode==='weekly' || mode==='monthly' || mode==='repeat') ? mode : undefined,
							repeat_days: (mode==='repeat' || mode==='weekly' || !mode) ? (Array.isArray(task.repeat_days) ? task.repeat_days : []) : [],
							repeat_child_id: task.repeat_child_id || undefined,
							child_id: childId,
						});
					}
				}catch(e){
					console.error('Failed to manually reassign task:', e);
				}
			}
			// Best-effort: ensure assigned copies inherit categories
			try{ if(template?.id) this._ensureAssignedHasCategories(template, targetIds); }catch{}
			this.requestUpdate();
		}catch(e){
			console.error('Failed to manually reassign task:', e);
		}
	}
	async _approve(task, busyAlreadyHeld=false){
		if (!task?.id) return false;
		if (!busyAlreadyHeld && this._isTaskBusy(task.id)) return false;
		if (!busyAlreadyHeld) this._setTaskBusy(task.id, true);
		try{
		// Check if task is overdue and has auto-assign for today
		if (this._isTaskOverdue(task) && this._autoAssignActive(task)) {
			if (this._isScheduledToday(task)) {
				// Show re-assign prompt
				this._reassignTask = task;
				this.requestUpdate();
				return false;
			}
		}
		
		// Normal approve (timestamp remains in backend for historical view)
		await this.hass.callService('chores4kids','approve_task',{ task_id: task.id });
		return true;
		}catch(err){
			console.error('Failed to approve task:', err);
			const msg = String(err?.message || err || 'Unknown error');
			alert(this._t('alert.approve_failed',{error:msg}));
			return false;
		} finally {
			if (!busyAlreadyHeld) this._setTaskBusy(task.id, false);
		}
	}
	async _assignTask(task, childId){ if(!childId){ alert(this._t('alert.choose_child_first')); return; } await this.hass.callService('chores4kids','assign_task',{ task_id: task.id, child_id: childId }); this._setBonusVisualState(task.id, 'assigned'); task._assignTo=''; this.requestUpdate(); }
	async _assignTaskMulti(task, childIds){
		const ids = Array.isArray(childIds) ? childIds.filter(Boolean) : [];
		if (!ids.length){ alert(this._t('alert.choose_child_first')); return; }
		for (const id of ids){
			try{ await this.hass.callService('chores4kids','assign_task',{ task_id: task.id, child_id: id }); this._setBonusVisualState(task.id, 'assigned'); }
			catch(e){ /* continue to next */ }
		}
		// Best-effort: ensure new assigned copies inherit categories from template
		try{ this._ensureAssignedHasCategories(task, ids); }catch{}
		// clear selections
		try{
			const row = this.shadowRoot.querySelector(`tr[data-task="${task.id}"]`);
			row?.querySelectorAll('.c4k-assign')?.forEach(i=> i.checked = false);
			const val = row?.querySelector('.multi-dd-value'); if (val) val.textContent = this._t('select.assign_child'); val?.classList.add('placeholder');
		}catch{}
		this._openAssignMenuFor = null;
		this.requestUpdate();
	}

	_ensureAssignedHasCategories(templateTask, childIds){
		const cats = Array.isArray(templateTask?.categories)? templateTask.categories : [];
		if (!cats.length) return;
		// defer to allow state to update
		setTimeout(()=>{
			try{
				const all = (this._store.allTasks||[]).filter(t=> !!t.assigned_to && t.title===templateTask.title && Number(t.points)===Number(templateTask.points));
				const now = Date.now();
				for (const cid of childIds){
					const candidates = all.filter(t=> t.assigned_to===cid);
					// pick latest created
					let chosen = null; let best = -Infinity;
					for (const t of candidates){
						let ts = 0; try{ ts = new Date(t.created).getTime(); }catch{}
						if (ts>best) { best=ts; chosen=t; }
					}
					if (chosen && (!Array.isArray(chosen.categories) || chosen.categories.length===0)){
						this.hass.callService('chores4kids','update_task',{ task_id: chosen.id, categories: cats });
					}
				}
			}catch{}
		}, 500);
	}

	// Category management
	async _addCategory(){
		const n=String(this._newCategoryName||'').trim();
		if(!n) return;
		const color=this._normalizeHexColor(this._newCategoryColor);
		const payload = color ? { name:n, color } : { name:n };
		await this.hass.callService('chores4kids','add_category', payload);
		this._newCategoryName='';
		this._newCategoryColor='';
	}
	async _setCategoryColor(cat, e){
		try{
			if (!cat?.id) return;
			const color = String(e?.target?.value || '').trim();
			await this.hass.callService('chores4kids','set_category_color',{ category_id: cat.id, color });
		}catch(err){
			console.error('Failed to set category color:', err);
		}
	}
	async _promptRenameCategory(cat){ const nn=prompt(this._t('btn.rename'), cat.name); if(!nn || nn===cat.name) return; await this.hass.callService('chores4kids','rename_category',{ category_id: cat.id, new_name: nn }); }
	async _deleteCategory(cat){ if(!confirm(this._t('btn.delete')+'?')) return; await this.hass.callService('chores4kids','delete_category',{ category_id: cat.id }); }

	_updateAssignSummary(taskId, taskRef){
		try{
			const row = this.shadowRoot.querySelector(`tr[data-task="${taskId}"]`);
			const boxes = Array.from(row?.querySelectorAll('.c4k-assign:checked')||[]);
			const ids = boxes.map(i=> i.value);
			const names = boxes.map(i=> i.parentElement?.querySelector('span')?.textContent?.trim()).filter(Boolean);
			if (taskRef) taskRef._assignToMulti = ids;
			const val = row?.querySelector('.multi-dd-value');
			if (val){
				if (names.length===0){ val.textContent = this._t('select.assign_child'); val.classList.add('placeholder'); }
				else {
					val.textContent = names.slice(0,2).join(', ') + (names.length>2? ` +${names.length-2}` : '');
					val.classList.remove('placeholder');
				}
			}
		}catch{}
	}
	_editTask(t){ this._editingTask=t; this._taskDueTime=t.due_time || ''; this._taskTitle=t.title; this._taskPoints=String(t.points); this._penaltyEnabled=Number(t.penalty_points)>0; this._penaltyAmount=t.penalty_points||1; this._penaltyTime=t.penalty_time||''; this._taskDesc=t.description||''; this._taskIcon=t.icon||''; this._taskDue = (()=>{ const d=this._parseDueToDate(t?.due); return d? this._formatDateISO(d) : ''; })(); this._taskEarlyBonusDays = (t?.early_bonus_days!=null && Number(t.early_bonus_days)>0)? String(t.early_bonus_days) : ''; this._taskEarlyBonusPoints = (t?.early_bonus_points!=null && Number(t.early_bonus_points)>0)? String(t.early_bonus_points) : ''; this._taskEarlyBonusEnabled = (()=>{ const v=t?.early_bonus_enabled; if (v===true) return true; if (v===false) return false; return (Number(t?.early_bonus_days||0)>0 && Number(t?.early_bonus_points||0)>0); })(); this._taskBonusTitle = String(t?.bonus_title||''); this._taskBonusPoints = (t?.bonus_points!=null && Number(t.bonus_points)>0)? String(t.bonus_points) : ''; this._taskBonusEnabled = !!(String(t?.bonus_title||'').trim() || Number(t?.bonus_points||0)>0); const mode = String(t?.schedule_mode||'').toLowerCase(); this._weeklyEnabled = (mode==='weekly'); this._monthlyEnabled = (mode==='monthly'); this._weeklyDay = this._weeklyEnabled ? (t.repeat_days?.[0] ?? 0) : 0; this._monthlyDay = t.monthly_day || 1; const map=["mon","tue","wed","thu","fri","sat","sun"]; const fromAttr=Array.isArray(t.repeat_days)? t.repeat_days.map(d=> typeof d==='number'? map[d] : String(d).slice(0,3)) : []; this._repeatDays=new Set(fromAttr); const kids = Array.isArray(t.repeat_child_ids)? t.repeat_child_ids : (t.repeat_child_id? [t.repeat_child_id]:[]); this._repeatAssign=new Set(kids); this._repeatEnabled = (!this._weeklyEnabled && !this._monthlyEnabled) && !!(fromAttr.length || kids.length || mode==='repeat'); this._persistUntilDone = !!t.persist_until_completed; this._markOverdue = t.mark_overdue !== false; this._multiplePerDay = !!t.multiple_per_day; this._quickComplete = !!t.quick_complete; this._skipApproval = !!t.skip_approval; this._confirmDone=!!t.confirm_done; this._fastestWins = !!t.fastest_wins; const cats = Array.isArray(t.categories)? t.categories : []; this._taskCategories = new Set(cats); if (this._weeklyEnabled || this._monthlyEnabled){ this._persistUntilDone = false; this._markOverdue = true; } this._taskTimeBonusEnabled = !!(t?.time_bonus_enabled || (String(t?.time_bonus_before||'').trim() && Number(t?.time_bonus_points||0) > 0)); this._taskTimeBonusBefore = String(t?.time_bonus_before || ''); this._taskTimeBonusPoints = (t?.time_bonus_points != null && Number(t.time_bonus_points) > 0) ? String(t.time_bonus_points) : '';}
	async _saveEditedTask(){
		if(!this._editingTask) return;
		// validate like create
		const pointsEnabled = this._pointsEnabled();
		this._touchedTitle = true; this._touchedPoints = pointsEnabled; this.requestUpdate();
		if (this._hasFormErrors) return;
		try{
			const bonusOn = pointsEnabled ? !!this._taskEarlyBonusEnabled : false;
			const scheduleMode = this._weeklyEnabled ? 'weekly' : (this._monthlyEnabled ? 'monthly' : (this._repeatEnabled ? 'repeat' : ''));
			const repeatOn = (scheduleMode === 'repeat');
			const dueVal = (bonusOn && (scheduleMode==='repeat' || scheduleMode==='weekly' || scheduleMode==='monthly')) ? undefined : (String(this._taskDue||'').trim() || undefined);
			// Try to set multi-children (backend may ignore list if unsupported). Fallback: set first only.
			const _ids = scheduleMode ? Array.from(this._repeatAssign||[]) : [];
			const _days = scheduleMode==='weekly' ? [this._weeklyDay] : repeatOn ? Array.from(this._repeatDays||[]) : [];
			await this.hass.callService('chores4kids','set_task_repeat',{
				task_id: this._editingTask.id,
				repeat_days: _days,
				repeat_child_id: _ids[0]||undefined,
				repeat_child_ids: _ids,
				monthly_day: scheduleMode === 'monthly' ? this._monthlyDay : undefined,
				schedule_mode: scheduleMode,
			});
			await this.hass.callService('chores4kids','update_task',{
				task_id: this._editingTask.id,
				title: this._taskTitle,
				points: pointsEnabled ? Number(this._taskPoints) : 0,
				description: this._taskDesc||'',
				due: dueVal ?? (this._editingTask?.due ? '' : undefined),
				time_bonus_enabled: (pointsEnabled ? !!this._taskTimeBonusEnabled : false),
				time_bonus_before: (pointsEnabled && this._taskTimeBonusEnabled) ? String(this._taskTimeBonusBefore||'').trim() : '',
				time_bonus_points: (pointsEnabled && this._taskTimeBonusEnabled) ? Number(this._taskTimeBonusPoints||0) : 0,
				early_bonus_enabled: bonusOn,
				early_bonus_days: (bonusOn && this._taskEarlyBonusDays!=='' && this._taskEarlyBonusDays!=null) ? Number(this._taskEarlyBonusDays) : undefined,
				early_bonus_points: (bonusOn && this._taskEarlyBonusPoints!=='' && this._taskEarlyBonusPoints!=null) ? Number(this._taskEarlyBonusPoints) : undefined,
				bonus_enabled: (pointsEnabled && this._taskBonusEnabled),
				bonus_title: (pointsEnabled && this._taskBonusEnabled) ? String(this._taskBonusTitle||'').trim() : '',
				bonus_points: (pointsEnabled && this._taskBonusEnabled) ? Number(this._taskBonusPoints||0) : 0,
				icon: this._taskIcon||'',
				persist_until_completed: (scheduleMode==='weekly' || scheduleMode==='monthly') ? false : !!this._persistUntilDone,
				penalty_points: pointsEnabled && this._penaltyEnabled ? Number(this._penaltyAmount ?? 1) : 0,
				due_time: this._taskDueTime || '',
				penalty_time: this._penaltyTime || '',
				mark_overdue: ((scheduleMode==='weekly' || scheduleMode==='monthly') ? false : !!this._persistUntilDone) ? !!this._markOverdue : true,
				multiple_per_day: !!this._multiplePerDay,
				quick_complete: !!this._quickComplete,
				skip_approval: !!this._skipApproval,
				confirm_done: !!this._confirmDone,
				fastest_wins: !!this._fastestWins,
				categories: Array.from(this._taskCategories||[])
			});

			
			// Check if today is in repeat days and task is unassigned template - if so, auto-assign now
			if (!this._editingTask.assigned_to && scheduleMode && _ids.length > 0) {
				const now = new Date();
				const jsDay = now.getDay();
				const weekdayMap = [6, 0, 1, 2, 3, 4, 5];
				const todayBackend = weekdayMap[jsDay];
				const assignToday = (
					scheduleMode==='weekly' ? (todayBackend===this._weeklyDay) :
					scheduleMode==='monthly' ? this._isMonthlyDay(now, this._monthlyDay) :
					repeatOn ? (_days.includes(todayBackend) || _days.includes(['mon','tue','wed','thu','fri','sat','sun'][todayBackend])) :
					false
				);
				
				if (assignToday) {
					// Assign only for children without a copy from today. Finished copies count too,
					// or editing the task would hand it out again.
					for (const cid of _ids) {
						try {
							if(!cid) continue;
							const alreadyHasTodays = (this._store.allTasks||[]).some(t =>
								!!t.assigned_to &&
								t.assigned_to === cid &&
								String(t.repeat_template_id||'') === String(this._editingTask.id||'') &&
								['assigned','in_progress','awaiting_approval','approved'].includes(String(t.status||'')) &&
								!this._isFromBeforeToday(t)
							);
							if (alreadyHasTodays) continue;
							await this.hass.callService('chores4kids','assign_task',{ 
								task_id: this._editingTask.id, 
								child_id: cid 
							});
							this._setBonusVisualState(this._editingTask.id, 'assigned');
						} catch(e) {
							// Best-effort: ignore assign errors (e.g. backend rejects invalid child)
						}
					}
				}
			}
		} finally {
			this._editingTask=null;
			this._taskTitle=this._taskPoints=this._taskDesc=this._taskIcon='';
			this._taskDue=''; this._taskDueTime=''; this._penaltyEnabled=false; this._penaltyAmount=1; this._penaltyTime='';
			this._taskTimeBonusEnabled = false;
			this._taskTimeBonusBefore = '';
			this._taskTimeBonusPoints = '';
			this._taskEarlyBonusDays='';
			this._taskEarlyBonusPoints='';
			this._taskEarlyBonusEnabled=false;
			this._taskBonusEnabled=false;
			this._taskBonusTitle='';
			this._taskBonusPoints='';
			this._repeatDays=new Set(); this._repeatAssign=new Set();
			this._repeatEnabled=false;
			this._weeklyEnabled=false; this._weeklyDay=0;
			this._monthlyEnabled=false; this._monthlyDay=1;
			this._taskCategories=new Set();
			this._markOverdue=true;
			this._multiplePerDay = false;
			this._quickComplete = false;
			this._skipApproval=false; this._confirmDone=false;
			this._touchedTitle=false; this._touchedPoints=false;
		}
	}
	async _deleteTask(taskId){
		if(!confirm(this._t('confirm.delete_task'))) return;
		await this.hass.callService('chores4kids','delete_task',{ task_id: taskId });
		this._clearCompleted(taskId);
		this._setBonusVisualState(taskId, 'assigned');
	}
	async _addShopItem(){ if(!this._pointsEnabled()) return; const title=String(this._shopTitle||'').trim(); const price=Number(this._shopPrice||0); if(!title || !Number.isFinite(price)) return; await this.hass.callService('chores4kids','add_shop_item',{ title, price, child_ids: this._shopAudienceDrafts?.new || [], requires_delivery: !!this._shopRequiresDelivery, image: this._shopImage||undefined }); this._clearShopAudience('new'); this._shopRequiresDelivery=false; this._shopTitle=this._shopPrice=this._shopImage=''; try{ const el=this.shadowRoot.getElementById('c4k-shop-file'); if(el) el.value=''; }catch{} }
	async _deleteShopItem(id){ if(!this._pointsEnabled()) return; if(!id) return; await this.hass.callService('chores4kids','delete_shop_item',{ item_id: id }); }
	async _clearShopHistory(){
		if(!this._pointsEnabled()) return;
		if(!confirm(this._t('confirm.clear_history'))) return;
		try{
			await this.hass.callService('chores4kids','clear_shop_history',{});
		}catch(err){
			try{
				await this.hass.callService('chores4kids','reset_shop_history',{});
			}catch(err2){
				alert('Service chores4kids.clear_shop_history not available');
			}
		}
	}
	async _onPickImage(e){ if(!this._pointsEnabled()) return; const f=e.target?.files?.[0]; if(!f) return; const reader=new FileReader(); reader.onload= async ()=>{ try{ const dataUrl=reader.result; const ext=(f.name.split('.').pop()||'jpg').toLowerCase(); const name=`c4k_${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`; await this.hass.callService('chores4kids','upload_shop_image',{ filename:name, data:String(dataUrl) }); this._shopImage=`/local/chores4kids/${name}`; } finally { this.requestUpdate(); } }; reader.readAsDataURL(f); }
	_startEditItem(i){ this._editItem={ id:i.id, title:i.title, price:i.price, image:i.image||'', active:i.active!==false }; this.requestUpdate(); }
	async _onPickEditImage(e){ if(!this._pointsEnabled()) return; const f=e.target?.files?.[0]; if(!f) return; const reader=new FileReader(); reader.onload= async ()=>{ const dataUrl=reader.result; const ext=(f.name.split('.').pop()||'jpg').toLowerCase(); const name=`c4k_${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`; await this.hass.callService('chores4kids','upload_shop_image',{ filename:name, data:String(dataUrl) }); this._editItem={ ...this._editItem, image:`/local/chores4kids/${name}` }; this.requestUpdate(); }; reader.readAsDataURL(f); }
	async _saveEditItem(){ if(!this._pointsEnabled()) return; const it=this._editItem; if(!it) return; await this.hass.callService('chores4kids','update_shop_item',{ item_id: it.id, title:String(it.title||'').trim(), price:Number(it.price||0), image: it.image||'', active: !!it.active }); this._editItem=null; this.requestUpdate(); }
	async _toggleItemActive(i,e){ if(!this._pointsEnabled()) return; const active=!!e.target.checked; await this.hass.callService('chores4kids','update_shop_item',{ item_id: i.id, active }); }
	_openAdvanced(i){ if(!this._pointsEnabled()) return; try{ const shop=Object.values(this.hass.states).find(s=> s?.entity_id?.includes('chores4kids_shop')); const latest=shop?.attributes?.items?.find?.((x)=> x.id===i.id); this._advItem=latest||i; }catch{ this._advItem=i; } const steps=Array.isArray(this._advItem.actions)? JSON.parse(JSON.stringify(this._advItem.actions)) : []; this._advSteps=steps.map(st=>{ const t=String(st?.type||'').toLowerCase(); if(t==='service'){ const ent=st.entity_id || st.data?.entity_id || ''; const op=st.service || st.op; return { type:'entity_service', entity_id: ent, op }; } if(t==='entity_service'){ return { type:'entity_service', entity_id: st.entity_id||'', op: st.op||st.service }; } if(t==='delay'){ return { type:'delay', seconds: Number(st.seconds||st.secs||0) }; } return st; }); this.requestUpdate(); }
	_defaultOpFor(entity_id){ const dom=(entity_id||'').split('.')[0]; const ops=this._opsForDomain(dom); return ops[0]||'turn_on'; }
	_opsForDomain(dom){ switch(dom){ case 'switch': case 'light': case 'fan': case 'input_boolean': return ['turn_on','turn_off','toggle']; case 'media_player': return ['turn_on','turn_off','media_play','media_pause','toggle']; case 'lock': return ['lock','unlock']; default: return ['turn_on','turn_off']; } }
	async _saveAdvanced(){ if(!this._pointsEnabled()) return; if(!this._advItem) return; const actions=(this._advSteps||[]).map(st=> st.type==='delay'? { type:'delay', seconds: Number(st.seconds||0) } : { type:'entity_service', entity_id: st.entity_id, op: st.op||'turn_on' }); await this.hass.callService('chores4kids','update_shop_item',{ item_id: this._advItem.id, actions }); this._advItem=null; this._advSteps=[]; this.requestUpdate(); }
	async _completeNow(task){
		return this._finishTask(task);
	}
	async _advance(task){
		if (task?.status === 'assigned') return this._changeChildTaskStatus(task, 'in_progress');
		return this._finishTask(task);
	}
	async _finishTask(task){
		if (task?.confirm_done) return this._askIfDone(task);
		return this._changeChildTaskStatus(task, 'awaiting_approval');
	}
	async _askIfDone(task, bonus=false){
		if (!task?.id || this._isTaskBusy(task.id)) return;
		this._confirmingDone = { task, bonus, openedAt: Date.now() };
		await this.updateComplete;
		this.renderRoot?.querySelector('.confirm-done .btn-ghost')?.focus();
	}
	_answerIfDone(done){
		const asked = this._confirmingDone;
		// Ignore the second half of a double tap on the chore's own button.
		if (!asked || (done && Date.now() - asked.openedAt < 500)) return;
		this._confirmingDone = null;
		if (!done) return;
		return asked.bonus ? this._completeBonus(asked.task) : this._changeChildTaskStatus(asked.task, 'awaiting_approval');
	}
	_renderConfirmDone(tasks, childId){
		const asked = this._confirmingDone;
		const task = asked && tasks.find(t=> t.id === asked.task.id);
		// The chore may have been finished, claimed or removed on another device.
		if (!task || (asked.bonus ? task.bonus_completed_ts : !['assigned','in_progress'].includes(task.status))) return '';
		const claimedBy = task.fastest_wins && task.fastest_wins_claimed_by_child_id;
		if (claimedBy && claimedBy !== childId) return '';
		const title = asked.bonus ? (String(task.bonus_title||'').trim() || this._t('lbl.bonus')) : task.title;
		return html`<div class="overlay open" @click=${()=>this._answerIfDone(false)} @keydown=${(e)=>{ if (e.key === 'Escape'){ e.stopPropagation(); this._answerIfDone(false); } }}>
			<div class="modal confirm-done" role="alertdialog" aria-modal="true" aria-labelledby="confirm-done-title" aria-describedby="confirm-done-question" @click=${(e)=>e.stopPropagation()}>
				<h3 id="confirm-done-title">${title}</h3>
				<p id="confirm-done-question">${this._t('complete.question')}</p>
				<div class="confirm-done-actions">
					<button class="btn-ghost" @click=${()=>this._answerIfDone(false)}>${this._t('complete.no')}</button>
					<button class="btn-primary task-done" @click=${()=>this._answerIfDone(true)}>${this._t('complete.yes')}</button>
				</div>
			</div>
		</div>`;
	}
	async _changeChildTaskStatus(task, status){
		if (!task?.id || this._isTaskBusy(task.id)) return;
		this._setTaskBusy(task.id, true);
		try {
			const payload = {task_id: task.id, status};
			if (status === 'awaiting_approval') payload.completed_ts = Date.now();
			await this.hass.callService('chores4kids', 'set_task_status', payload);
			if (status === 'awaiting_approval') {
				this._recordCompleted(task.id, payload.completed_ts);
				this._playCompletionSound();
				if (this._confettiEnabled()) this._triggerConfetti();
				this.requestUpdate();
			}
		} finally {
			this._setTaskBusy(task.id, false);
		}
	}
	_triggerConfetti() {
		if (!this._confettiEnabled()) return;
		console.log('_triggerConfetti called!');
		const container = document.createElement('div');
		container.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 99999; overflow: hidden;';
		
		// Inject keyframes directly
		const style = document.createElement('style');
		style.textContent = `
			@keyframes confetti-fall {
				0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
				100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
			}
		`;
		document.head.appendChild(style);
		
		for(let i = 0; i < 1000; i++) {
			const confetti = document.createElement('div');
			const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ff8b94', '#ffd3b6', '#dcedc1', '#a8dadc', '#f1c0e8', '#cfbaf0'];
			const color = colors[Math.floor(Math.random() * colors.length)];
			const left = Math.random() * 100;
			const delay = Math.random() * 3;
			const duration = 2.5 + Math.random() * 1;
			
			confetti.style.cssText = `
				position: absolute;
				width: 10px;
				height: 10px;
				background: ${color};
				left: ${left}%;
				top: -10px;
				opacity: 1;
				animation: confetti-fall ${duration}s linear ${delay}s forwards;
			`;
			container.appendChild(confetti);
		}
		document.body.appendChild(container);
		console.log('Confetti container appended with', container.children.length, 'pieces');
		setTimeout(() => {
			container.remove();
			style.remove();
		}, 6000);
	}

	async _playCompletionSound(){
		try{
			const candidates = [];
			if (this.config?.completion_sound) candidates.push(this.config.completion_sound);
			candidates.push('/local/chores4kids/completion.mp3','/local/chores4kids/completion.wav','/local/chores4kids/completion.ogg');
			for (const url of candidates){
				try{
					// Cache-bust so deletions take effect immediately
					const sep = url.includes('?') ? '&' : '?';
					const resolvedUrl = this._resolveUrl(url);
					const audio = new Audio(`${resolvedUrl}${sep}_=${Date.now()}`);
					audio.volume = 0.7;
					await audio.play();
					return; // success
				}catch(err){ /* try next */ }
			}
			console.log('No playable completion sound found');
		}catch(e){ console.log('Sound playback error:', e); }
	}
	async _buy(item, childId){
		if(!this._pointsEnabled()) return;
		if(!item?.id || !childId) return;
		if(this._buyingItemId===item.id) return;
		const cooldownMs = 5000;
		this._buyingItemId = item.id;
		this._buySuccessItemId = null;
		this.requestUpdate();
		let purchaseOk = false;
		try{
			await this.hass.callService('chores4kids','buy_shop_item',{ child_id: childId, item_id: item.id });
			purchaseOk = true;
			this._buySuccessItemId = item.id;
			this.requestUpdate();
			setTimeout(()=>{
				if(this._buyingItemId===item.id){
					this._buyingItemId = null;
					this.requestUpdate();
				}
			}, cooldownMs);
			setTimeout(()=>{
				if(this._buySuccessItemId===item.id){
					this._buySuccessItemId = null;
					this.requestUpdate();
				}
			}, cooldownMs);
		}finally{
			if(!purchaseOk){
				this._buyingItemId = null;
				this._buySuccessItemId = null;
				this.requestUpdate();
			}
		}
	}
	
	// DEBUG: Mark task as overdue for testing
	async _debugMarkOverdue(task) {
		if(!task?.id) return;
		try {
			// Call backend service to mark as carried over
			await this.hass.callService('chores4kids','debug_mark_overdue',{ task_id: task.id });
		} catch(e) {
			console.error('Debug mark overdue failed:', e);
		}
	}
}

try{ customElements.define('chores4kids-card', Chores4KidsDevCard); }catch(e){ /* ignore */ }
// Simple GUI editor
class Chores4KidsDevCardEditor extends LitElement{
	static get properties(){ return { hass: {}, _config: {}, sharedOnly: {type: Boolean} }; }
	setConfig(config){
		this._config = { mode:'admin', ...config };
		this.requestUpdate();
	}
	updated(changedProps){
		try{
			if (changedProps.has('hass') || changedProps.has('_config')){
				this._ensureDetectedCompletionSound();
			}
		}catch{ /* ignore */ }
	}
	_setAdminSection(key, enabled){
		const keys = Object.keys(C4K_ADMIN_SECTIONS);
		const current = this._config.admin_sections;
		const sections = keys.filter(k => k === key ? enabled : !Array.isArray(current) || current.includes(k));
		const config = {...this._config, admin_sections: sections};
		if (sections.length === keys.length) delete config.admin_sections;
		this._config = config;
		this._emit();
	}
	_renderShopRules(){
		const settings = this._getUiSensorAttrs();
		const categories = Object.values(this.hass?.states || {}).find(s=>s.entity_id?.includes('chores4kids_tasks') && Array.isArray(s.attributes?.categories))?.attributes.categories || [];
		const save = payload => this.hass.callService('chores4kids','set_ui_colors',payload);
		const toggle = (key,label) => html`<label><input type="checkbox" .checked=${!!settings[key]}
			@change=${e=>save({[key]:e.target.checked})}> ${this._t(label)}</label>`;
		return html`<div class="form-field">
			${toggle('show_task_counts','editor.task_counts')}
			${this._getGlobalEnablePoints() ? html`
				${toggle('shop_lock_enabled','shop.lock_setting')}
				${settings.shop_lock_enabled ? html`
					${toggle('shop_require_approval','shop.approval_setting')}
					${categories.length ? html`<fieldset><legend>${this._t('shop.exempt')}</legend>
						${categories.map(c=>html`<label><input type="checkbox" value=${c.id}
							.checked=${(settings.shop_exempt_categories || []).includes(c.id)}
							@change=${e=>save({shop_exempt_categories:Array.from(e.target.closest('fieldset').querySelectorAll('input:checked'), input=>input.value)})}> ${c.name}</label>`)}
					</fieldset>` : ''}
				` : ''}
			` : ''}
		</div>`;
	}
	_getGlobalConfettiEnabled(){
		try{
			const a = this._getUiSensorAttrs?.() || {};
			if (typeof a.confetti_enabled === 'boolean') return a.confetti_enabled;
		}catch{ /* ignore */ }
		// Default ON
		return true;
	}
	async _saveGlobalConfettiEnabled(enabled){
		try{
			await this._saveGlobalUiSettings({ confetti_enabled: !!enabled });
		}catch(e){
			console.warn('Failed to save confetti_enabled', e);
		}
	}
	_getGlobalEnablePoints(){
		try{
			const states = this.hass?.states || {};
			let s = states['sensor.chores4kids_ui'];
			if (!s){
				s = Object.values(states).find(st=>{
					try{
						if (!st?.entity_id?.startsWith('sensor.')) return false;
						const a = st.attributes || {};
						return ('enable_points' in a) || ('start_task_bg' in a) || ('complete_task_bg' in a) || ('kid_points_bg' in a)
							|| ('task_done_bg' in a) || ('task_done_text' in a)
							|| ('start_task_text' in a) || ('complete_task_text' in a) || ('kid_points_text' in a)
							|| ('task_points_bg' in a) || ('task_points_text' in a);
					}catch{ return false; }
				});
			}
			const a = s?.attributes || {};
			if (typeof a.enable_points === 'boolean') return a.enable_points;
		}catch{ /* ignore */ }
		return true;
	}
	async _saveGlobalEnablePoints(enabled){
		try{
			if (!this.hass) return;
			await this.hass.callService('chores4kids','set_ui_colors',{ enable_points: !!enabled });
		}catch(e){
			console.warn('Failed to save enable_points', e);
		}
	}
	_saveGlobalColors(cfg){
		// Persist globally in HA backend so it syncs across users/devices.
		try{
			if (!this.hass) return;
			const payload = {
				start_task_bg: cfg?.start_task_bg || '',
				complete_task_bg: cfg?.complete_task_bg || '',
				kid_points_bg: cfg?.kid_points_bg || '',
				task_done_bg: cfg?.task_done_bg || '',
				start_task_text: cfg?.start_task_text || '',
				complete_task_text: cfg?.complete_task_text || '',
				kid_points_text: cfg?.kid_points_text || '',
				task_done_text: cfg?.task_done_text || '',
				task_points_bg: cfg?.task_points_bg || '',
				task_points_text: cfg?.task_points_text || '',
			};
			// debounce service calls while typing
			this._pendingUiColors = payload;
			if (this._uiColorSaveTimer) clearTimeout(this._uiColorSaveTimer);
			this._uiColorSaveTimer = setTimeout(async ()=>{
				try{
					await this.hass.callService('chores4kids','set_ui_colors', this._pendingUiColors || payload);
				}catch(e){
					console.warn('Failed to save UI colors', e);
				}
			}, 250);
		}catch{ /* ignore */ }
	}
	_t(key, vars){ return c4kLocalize(key, c4kCardLocale(this._config?.language, this.hass), vars, c4kSettings(this.hass).points_label); }
	_emit(){ if (this.sharedOnly) return; this.dispatchEvent(new CustomEvent('config-changed',{ detail:{ config: this._config }, bubbles:true, composed:true })); }
	async _uploadTaskIcon(event) {
		await c4kUploadTaskIcon(this.hass, event.target, ()=> alert(this._t('icon.upload_failed')));
	}


	async _onSoundUpload(e) {
		const file = e.target?.files?.[0];
		if(!file) return;
		const reader = new FileReader();
		reader.onload = async () => {
			try {
				const dataUrl = reader.result;
				const ext = (file.name.split('.').pop() || 'mp3').toLowerCase();
				// Use a stable filename so all dashboards share the same sound
				const name = `completion.${ext}`;
				// Upload to Home Assistant using existing shop image service
				await this.hass.callService('chores4kids','upload_shop_image',{ filename: name, data: String(dataUrl) });
				// Update config with the path
				this._config = {...this._config, completion_sound: `/local/chores4kids/${name}`};
				// allow selecting the same file again later
				try{ if (e?.target) e.target.value = ''; }catch{}
				this._emit();
			} catch(err) {
				console.error('Sound upload failed:', err);
				alert('Failed to upload sound file');
			}
		};
		reader.readAsDataURL(file);
	}
	_getCompletionSoundFilename(){
		try{
			const raw = String(this._config?.completion_sound || '').trim();
			if (!raw) return '';
			const m = raw.match(/\/local\/chores4kids\/([^/?#]+)$/);
			if (m && m[1]) return m[1];
			const last = raw.split('/').pop();
			return String(last || '').trim();
		}catch{ return ''; }
	}
	async _urlExists(url){
		try{
			const bust = (url.includes('?') ? '&' : '?') + `_=${Date.now()}`;
			let r = await fetch(url + bust, { method:'HEAD', cache:'no-store' });
			if (r.ok) return true;
			// Some servers block HEAD; try a tiny GET.
			if (r.status === 405 || r.status === 403){
				r = await fetch(url + bust, { method:'GET', cache:'no-store', headers: { 'Range': 'bytes=0-0' } });
				if (r.ok) return true;
			}
		}catch{ /* ignore */ }
		return false;
	}
	async _ensureDetectedCompletionSound(force=false){
		try{
			const cfg = this._config || {};
			if (cfg.mode === 'kid') return;
			// If explicitly configured, no need to detect.
			if (cfg.completion_sound){
				this._detectedCompletionSound = null;
				return;
			}
			if (!force && this._detectedCompletionSound) return;
			if (this._soundDetectInFlight) return;
			this._soundDetectInFlight = true;
			const exts = ['mp3','wav','ogg','m4a','aac'];
			let found = null;
			for (const ext of exts){
				const url = `/local/chores4kids/completion.${ext}`;
				// eslint-disable-next-line no-await-in-loop
				if (await this._urlExists(url)) { found = { url, filename: `completion.${ext}` }; break; }
			}
			this._detectedCompletionSound = found;
			this.requestUpdate();
		}catch{ /* ignore */ }
		finally{ this._soundDetectInFlight = false; }
	}
	async _deleteCompletionSound(){
		try{
			if (!this.hass) return;
			const fromCfg = this._getCompletionSoundFilename();
			const filename = fromCfg || this._detectedCompletionSound?.filename || '';
			if (!confirm(this._t('editor.delete_sound_confirm'))) return;
			// Try deleting the explicitly referenced filename (if any)
			if (filename){
				try{ await this.hass.callService('chores4kids','delete_uploaded_file',{ filename }); }catch(e){ /* fall through */ }
			}
			// Always also delete legacy completion files
			await this.hass.callService('chores4kids','delete_completion_sound',{});
			this._config = {...(this._config||{}), completion_sound: ''};
			this._detectedCompletionSound = null;
			this._emit();
			this._ensureDetectedCompletionSound(true);
		}catch(e){
			console.error('Sound delete failed:', e);
			alert(this._t('editor.delete_sound_failed'));
		}
	}
	_getChildren(){
		try{
			const states = this.hass?.states || {};
			const names = Object.values(states)
				.filter((s)=> s && s.entity_id?.startsWith('sensor.') && s.attributes?.child_id && s.attributes?.name)
				.map((s)=> s.attributes.name)
				.filter(Boolean);
			return Array.from(new Set(names)).sort((a,b)=> String(a).localeCompare(String(b)));
		}catch{ return []; }
	}
	_getNotifyServiceOptions(){
		try{
			const services = this.hass?.services?.notify || {};
			return Object.keys(services).sort((a,b)=> String(a).localeCompare(String(b)));
		}catch{ return []; }
	}
	_getGlobalNotifyServices(){
		try{
			const a = this._getUiSensorAttrs?.() || {};
			const fromCfg = Array.isArray(this._config?.notify_services) ? this._config.notify_services : [];
			const list = Array.isArray(a.notify_services) ? a.notify_services : [];
			const cleaned = [...list, ...fromCfg].map(s=> String(s||'').trim()).filter(Boolean)
				.filter((v,i,a)=> a.indexOf(v)===i);
			const single = String(a.notify_service || '').trim();
			if (single && !cleaned.includes(single)) cleaned.push(single);
			return cleaned;
		}catch{ return []; }
	}
	_getNotifyServiceSettings(){
		try{
			const a = this._getUiSensorAttrs?.() || {};
			const fromCfg = (this._config?.notify_service_settings && typeof this._config.notify_service_settings === 'object') ? this._config.notify_service_settings : {};
			const fromStore = (a.notify_service_settings && typeof a.notify_service_settings === 'object') ? a.notify_service_settings : {};
			const merged = { ...fromStore };
			for (const [svc, opts] of Object.entries(fromCfg || {})){
				if (!opts || typeof opts !== 'object') continue;
				merged[svc] = { ...(merged[svc] || {}), ...opts };
			}
			return merged;
		}catch{ return {}; }
	}
	_setNotifyServiceSetting(service, key, value){
		try{
			const map = this._getNotifyServiceSettings();
			const next = { ...map, [service]: { ...(map?.[service] || {}), [key]: !!value } };
			this._config = { ...(this._config||{}), notify_service_settings: next };
			this._saveGlobalUiSettings({ notify_service_settings: next });
			this._emit();
		}catch{ /* ignore */ }
	}
	_getUiSensorAttrs(){
		try{
			const states = this.hass?.states;
			if (!states) return {};
			let s = states['sensor.chores4kids_ui'];
			if (!s){
				s = Object.values(states).find(st=>{
					try{
						if (!st?.entity_id?.startsWith('sensor.')) return false;
						const a = st.attributes || {};
						return (
							('enable_points' in a) || ('start_task_bg' in a) || ('complete_task_bg' in a) || ('kid_points_bg' in a)
							|| ('task_done_bg' in a) || ('task_done_text' in a)
							|| ('start_task_text' in a) || ('complete_task_text' in a) || ('kid_points_text' in a)
							|| ('task_points_bg' in a) || ('task_points_text' in a)
							|| ('kid_task_title_size' in a) || ('kid_task_points_size' in a) || ('kid_task_button_size' in a)
							|| ('confetti_enabled' in a)
							|| ('notify_service' in a) || ('notify_services' in a) || ('notify_service_settings' in a)
						);
					}catch{ return false; }
				});
			}
			return (s?.attributes && typeof s.attributes === 'object') ? s.attributes : {};
		}catch{ return {}; }
	}
	_getGlobalKidFontSizes(){
		const a = this._getUiSensorAttrs();
		return {
			title: a?.kid_task_title_size || '',
			points: a?.kid_task_points_size || '',
			button: a?.kid_task_button_size || '',
		};
	}
	_saveGlobalUiSettings(payload){
		// Persist globally in HA backend so it syncs across users/devices.
		try{
			if (!this.hass) return;
			const next = { ...(this._pendingUiColors || {}), ...(payload || {}) };
			this._pendingUiColors = next;
			const hasNotifySettings = payload && Object.prototype.hasOwnProperty.call(payload, 'notify_service_settings');
			if (hasNotifySettings){
				try{ this.hass.callService('chores4kids','set_ui_colors', this._pendingUiColors || next); }catch(e){
					console.warn('Failed to save UI settings (notify)', e);
				}
				return;
			}
			if (this._uiColorSaveTimer) clearTimeout(this._uiColorSaveTimer);
			this._uiColorSaveTimer = setTimeout(async ()=>{
				try{
					await this.hass.callService('chores4kids','set_ui_colors', this._pendingUiColors || next);
				}catch(e){
					console.warn('Failed to save UI settings', e);
				}
			}, 250);
		}catch{ /* ignore */ }
	}
		render(){
		const cfg=this.sharedOnly ? {...c4kSettings(this.hass),...this._config,mode:'admin'} : this._config||{};
		const kids=this._getChildren();
		const notifyOptions = this._getNotifyServiceOptions();
		const globalNotify = this._getGlobalNotifyServices();
		const notifyAvailable = (notifyOptions||[]).filter(s=> !globalNotify.includes(s));
		const notifySettings = this._getNotifyServiceSettings();
		const globalFs = this._getGlobalKidFontSizes();
		const fsTitle = (this._fsTaskTitle != null) ? this._fsTaskTitle : globalFs.title;
		const fsPoints = (this._fsTaskPoints != null) ? this._fsTaskPoints : globalFs.points;
		const fsButton = (this._fsTaskButton != null) ? this._fsTaskButton : globalFs.button;
		return html`
		<div class="card-config">
			<div class="section-box">
				${this.sharedOnly ? '' : html`<div class="form-field">
					<label>${this._t('editor.developer_mode')}</label>
					<label style="display:flex;align-items:center;gap:8px;">
						<span>${this._t('ui.toggle_off_on')}</span>
						<ha-switch .checked=${cfg.debug_mode === true} @change=${e=>{ this._config={...cfg, debug_mode: !!e.target.checked}; this._emit(); }}></ha-switch>
					</label>
					<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.developer_mode_help')}</small>
				</div>
				<div class="form-field">
					<label for="card-language">${this._t('editor.language')}</label>
					<select id="card-language" @change=${e=>{ this._config={...cfg, language:e.target.value}; this._emit(); }}>
						<option value="auto" ?selected=${!Object.hasOwn(C4K_I18N, cfg.language)}>${this._t('editor.language_auto')}</option>
						${Object.entries(C4K_I18N).map(([code, labels])=>html`<option value=${code} ?selected=${cfg.language === code}>${labels['editor.language_name']}</option>`)}
					</select>
				</div>
				<div class="form-field"><label>${this._t('editor.mode')}</label>
					<select .value=${cfg.mode||'admin'} @change=${e=>{ this._config={...cfg, mode:e.target.value}; this._emit(); }}>
						<option value="admin">${this._t('editor.mode_admin')}</option>
						<option value="kid">${this._t('editor.mode_kid')}</option>
						<option value="overview">${this._t('editor.mode_overview')}</option>
					</select>
				</div>
				`}
				${(cfg.mode||'admin')==='admin' ? html`
					${this.sharedOnly ? '' : html`<fieldset class="admin-sections">
						<legend>${this._t('editor.sections')}</legend>
						${Object.entries(C4K_ADMIN_SECTIONS).map(([key, label]) => html`
							<label><input type="checkbox" value=${key}
								.checked=${!Array.isArray(cfg.admin_sections) || cfg.admin_sections.includes(key)}
								@change=${e => this._setAdminSection(key, e.target.checked)}>
								${this._t(label)}</label>
						`)}
					</fieldset>`}
					<div class="form-field">
						<label for="c4k-task-icon">${this._t('icon.library')} · ${this._t('shop.upload')}</label>
						<input id="c4k-task-icon" type="file" accept=".svg,.png,.jpg,.jpeg,.webp" @change=${this._uploadTaskIcon}>
						<div>${Object.entries(this._getUiSensorAttrs().task_icons || {}).map(([id, label])=>html`<span>${c4kTaskIcon(id)} ${label} </span>`)}</div>
					</div>
					<div class="form-field">
						<label>${this._t('editor.confetti')}</label>
						<label style="display:flex;align-items:center;gap:8px;">
							<span>${this._t('ui.toggle_off_on')}</span>
							<ha-switch .checked=${this._getGlobalConfettiEnabled()} @change=${async e=>{ const enabled=!!e.target.checked; await this._saveGlobalConfettiEnabled(enabled); this._config={...cfg, confetti: enabled}; this._emit(); }}></ha-switch>
						</label>
						<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.confetti_help')}</small>
					</div>
				` : ''}
				${cfg.mode !== 'kid' ? html`
					<div class="form-field">
						<label>${this._t('editor.completion_sound')}</label>
						<input type="file" accept="audio/*" @change=${e=> this._onSoundUpload(e)} style="width:100%; max-width:100%; box-sizing:border-box; margin-bottom:4px;" />
						${(cfg.completion_sound || this._detectedCompletionSound) ? html`
							<div style="display:flex;align-items:center;gap:8px;margin-top:4px; flex-wrap:wrap;">
								<small style="opacity:.8;flex:1;word-break:break-all;">${cfg.completion_sound || this._detectedCompletionSound?.url}</small>
								${cfg.completion_sound ? html`
									<button @click=${()=>{ this._config={...cfg, completion_sound: ''}; this._emit(); }} style="padding:4px 8px;font-size:0.8rem;">${this._t('form.clear')}</button>
								` : ''}
								<button @click=${()=> this._deleteCompletionSound()} ?disabled=${!(cfg.completion_sound || this._detectedCompletionSound?.filename)} style="padding:4px 8px;font-size:0.8rem;">${this._t('editor.delete_sound')}</button>
							</div>
						` : ''}

						${(!(cfg.completion_sound || this._detectedCompletionSound)) ? html`
							<div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
								<button @click=${()=> this._deleteCompletionSound()} style="padding:4px 8px;font-size:0.8rem;">${this._t('editor.delete_sound')}</button>
							</div>
						` : ''}
						<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.completion_sound_help')}</small>
					</div>
				` : ''}
			</div>

			${(cfg.mode||'admin')==='admin' ? html`
				<div class="section-box">
					<div class="form-field">
						<label>${this._t('section.notifications')}</label>
						<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.notify_target_help')}</small>
						<div class="notify-chips">
							${(globalNotify||[]).length ? (globalNotify||[]).map(s=> html`
								<span class="notify-chip">
									${s}
									<button class="chip-x" title="${this._t('form.clear')}" @click=${()=>{
										const next = (globalNotify||[]).filter(x=> x!==s);
										this._saveGlobalUiSettings({ notify_services: next, notify_service: next[0] || '' });
										this._config={...cfg, notify_service: next[0] || '', notify_services: next};
										this._emit();
									}}>&times;</button>
								</span>
							`) : html`<span class="notify-empty">${this._t('editor.notify_target_none')}</span>`}
						</div>
						<select .value=${''} @change=${e=>{ const v=String(e.target.value||''); if(!v){ this._saveGlobalUiSettings({ notify_services: [], notify_service: '' }); this._config={...cfg, notify_service: '', notify_services: []}; this._emit(); return; } const next=[...(globalNotify||[]), v].filter((x,i,a)=>a.indexOf(x)===i); this._saveGlobalUiSettings({ notify_services: next, notify_service: next[0] || '' }); this._config={...cfg, notify_service: next[0] || '', notify_services: next}; this._emit(); try{ e.target.value=''; }catch{} }}>
							<option value="">${this._t('editor.notify_target_none')}</option>
							${(notifyAvailable||[]).map(s=> html`<option value="${s}">${s}</option>`)}
						</select>
						${(globalNotify||[]).length ? html`
							<div style="margin-top:10px; display:grid; gap:10px;">
								${(globalNotify||[]).map(service=>{
									const s = notifySettings?.[service] || {};
									const taskCompleteEnabled = (s.task_complete !== undefined) ? !!s.task_complete : true;
									const shopPurchaseEnabled = (s.shop_purchase !== undefined) ? !!s.shop_purchase : true;
									const shopImageEnabled = (s.shop_image !== undefined) ? !!s.shop_image : true;
									return html`
										<ha-expansion-panel .header=${service} style="border:1px solid var(--divider-color); border-radius:8px; overflow:hidden;">
											<div style="padding:10px; display:grid; gap:10px;">
												<label style="display:flex;align-items:center;gap:8px;">
													<ha-switch .checked=${taskCompleteEnabled} @change=${e=> this._setNotifyServiceSetting(service, 'task_complete', e.target.checked)}></ha-switch>
													<span>${this._t('editor.notify_toggle_complete')}</span>
												</label>
												<label style="display:flex;align-items:center;gap:8px;">
													<ha-switch .checked=${shopPurchaseEnabled} @change=${e=> this._setNotifyServiceSetting(service, 'shop_purchase', e.target.checked)}></ha-switch>
													<span>${this._t('editor.notify_toggle_shop')}</span>
												</label>
												<label style="display:flex;align-items:center;gap:8px; margin-left:26px; opacity:${shopPurchaseEnabled ? '1' : '.5'};">
													<ha-switch .checked=${shopImageEnabled} ?disabled=${!shopPurchaseEnabled} @change=${e=> this._setNotifyServiceSetting(service, 'shop_image', e.target.checked)}></ha-switch>
													<span>${this._t('editor.notify_toggle_shop_image')}</span>
												</label>
											</div>
										</ha-expansion-panel>
									`;
								})}
							</div>
						` : ''}
					</div>
				</div>
			` : ''}

			${cfg.mode==='admin' ? html`
				<div class="section-box">
					<div class="form-field">
						<label for="c4k-unit-name">${this._t('editor.unit_name')}</label>
						<input id="c4k-unit-name" maxlength="48" .value=${c4kSettings(this.hass).points_label || ''}
							placeholder=${c4kLocalize('lbl.points', c4kCardLocale(cfg.language, this.hass))}
							@change=${e=>this.hass.callService('chores4kids','set_ui_colors',{points_label:e.target.value.trim()})}>
					</div>
					<div class="form-field">
						<label for="c4k-chore-columns">${this._t('editor.task_columns')}</label>
						<select id="c4k-chore-columns" @change=${e=>this.hass.callService('chores4kids','set_ui_colors',{chore_columns:e.target.value})}>
							${['auto','1','2','3'].map(value=>html`<option value=${value} ?selected=${value === (c4kSettings(this.hass).chore_columns || 'auto')}>${value==='auto' ? this._t('editor.columns_auto') : value}</option>`)}
						</select>
					</div>
					<div class="form-field">
						<label>${this._t('editor.enable_points')}</label>
						<label style="display:flex;align-items:center;gap:8px;">
							<span>${this._t('ui.toggle_off_on')}</span>
							<ha-switch .checked=${this._getGlobalEnablePoints()} @change=${async e=>{ const enabled=!!e.target.checked; await this._saveGlobalEnablePoints(enabled); this._config={...cfg, enable_points: enabled}; this._emit(); }}></ha-switch>
						</label>
						<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.enable_points_help')}</small>
					</div>
					${this._renderShopRules()}
					<div class="form-field" ?hidden=${this.sharedOnly}>
						<label>${this._t('section.scoreboard')}</label>
						<label style="display:flex;align-items:center;gap:8px;">
							<span>${this._t('ui.toggle_off_on')}</span>
							<ha-switch .checked=${(cfg.enable_points !== false) && (cfg.show_scoreboard !== false)} ?disabled=${cfg.enable_points === false} @change=${e=>{ this._config={...cfg, show_scoreboard: !!e.target.checked}; this._emit(); }}></ha-switch>
						</label>
					</div>
				</div>

				<div class="section-box">
					<div class="form-field">
						<label>${this._t('editor.colors')}</label>
						<div style="display:grid; gap:12px; margin-top:8px;">
						${C4K_COLOR_STATES.map(state => html`<ha-expansion-panel .header=${this._t('status.' + state)}>
								${['bg','text'].map(part => {
									const key = state + '_' + part;
									const value = this._getUiSensorAttrs()[key] ?? cfg[key] ?? '';
									const save = color => {
										this._config = {...this._config, [key]: color};
										this._saveGlobalUiSettings({[key]: color});
										this._emit();
									};
									return html`<label>${this._t('editor.color_field_' + part)}
										<input type="color" .value=${value || '#000000'} @change=${e=>save(e.target.value)}>
										<button type="button" @click=${()=>save('')}>${this._t('form.clear')}</button>
									</label>`;
								})}
							</ha-expansion-panel>`)}
							<ha-expansion-panel .header=${this._t('editor.color_group_start')} style="border:1px solid var(--divider-color); border-radius:8px; overflow:hidden;">
							<div style="padding:10px;">
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_bg')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.start_task_bg||''} @input=${e=>{ this._config={...cfg, start_task_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.start_task_bg||'') ? cfg.start_task_bg : '#000000')} @change=${e=>{ this._config={...cfg, start_task_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, start_task_bg: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_text')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.start_task_text||''} @input=${e=>{ this._config={...cfg, start_task_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.start_task_text||'') ? cfg.start_task_text : '#000000')} @change=${e=>{ this._config={...cfg, start_task_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, start_task_text: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.color_empty_default')}</small>
							</div>
						</ha-expansion-panel>

						<ha-expansion-panel .header=${this._t('editor.color_group_complete')} style="border:1px solid var(--divider-color); border-radius:8px; overflow:hidden;">
							<div style="padding:10px;">
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_bg')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.complete_task_bg||''} @input=${e=>{ this._config={...cfg, complete_task_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.complete_task_bg||'') ? cfg.complete_task_bg : '#000000')} @change=${e=>{ this._config={...cfg, complete_task_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, complete_task_bg: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_text')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.complete_task_text||''} @input=${e=>{ this._config={...cfg, complete_task_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.complete_task_text||'') ? cfg.complete_task_text : '#000000')} @change=${e=>{ this._config={...cfg, complete_task_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, complete_task_text: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.color_empty_default')}</small>
							</div>
						</ha-expansion-panel>

						<ha-expansion-panel .header=${this._t('btn.task_done')} style="border:1px solid var(--divider-color); border-radius:8px; overflow:hidden;">
							<div style="padding:10px;">
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_bg')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.task_done_bg||''} @input=${e=>{ this._config={...cfg, task_done_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.task_done_bg||'') ? cfg.task_done_bg : '#000000')} @change=${e=>{ this._config={...cfg, task_done_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, task_done_bg: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_text')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.task_done_text||''} @input=${e=>{ this._config={...cfg, task_done_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.task_done_text||'') ? cfg.task_done_text : '#000000')} @change=${e=>{ this._config={...cfg, task_done_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, task_done_text: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.color_empty_default')}</small>
							</div>
						</ha-expansion-panel>

						${cfg.enable_points === false ? '' : html`<ha-expansion-panel .header=${this._t('editor.color_group_kid_points')} style="border:1px solid var(--divider-color); border-radius:8px; overflow:hidden;">
							<div style="padding:10px;">
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_bg')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.kid_points_bg||''} @input=${e=>{ this._config={...cfg, kid_points_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.kid_points_bg||'') ? cfg.kid_points_bg : '#000000')} @change=${e=>{ this._config={...cfg, kid_points_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, kid_points_bg: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_text')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.kid_points_text||''} @input=${e=>{ this._config={...cfg, kid_points_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.kid_points_text||'') ? cfg.kid_points_text : '#000000')} @change=${e=>{ this._config={...cfg, kid_points_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, kid_points_text: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.color_empty_default')}</small>
							</div>
						</ha-expansion-panel>`}

						${cfg.enable_points === false ? '' : html`<ha-expansion-panel .header=${this._t('editor.color_group_task_points')} style="border:1px solid var(--divider-color); border-radius:8px; overflow:hidden;">
							<div style="padding:10px;">
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_bg')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.task_points_bg||''} @input=${e=>{ this._config={...cfg, task_points_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.task_points_bg||'') ? cfg.task_points_bg : '#000000')} @change=${e=>{ this._config={...cfg, task_points_bg: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, task_points_bg: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<div class="form-field" style="margin-top:6px;">
									<label style="font-weight:600;">${this._t('editor.color_field_text')}</label>
									<div style="display:flex; gap:8px; align-items:center;">
										<input .value=${cfg.task_points_text||''} @input=${e=>{ this._config={...cfg, task_points_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} placeholder="#RRGGBB" style="flex:1;" />
										<input type="color" .value=${(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cfg.task_points_text||'') ? cfg.task_points_text : '#000000')} @change=${e=>{ this._config={...cfg, task_points_text: e.target.value}; this._saveGlobalColors(this._config); this._emit(); }} style="width:44px; height:36px; padding:0; border:0; background:transparent;" />
											<button @click=${()=>{ this._config={...cfg, task_points_text: ''}; this._saveGlobalColors(this._config); this._emit(); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
									</div>
								</div>
								<small style="opacity:.8; margin-top:4px; display:block;">${this._t('editor.color_empty_default')}</small>
							</div>
						</ha-expansion-panel>`}
					</div>
					</div>
				</div>

				<div class="section-box">
					<div class="form-field">
						<label>Font Sizes</label>
						<div style="display:grid; gap:12px; margin-top:8px;">
							<div class="form-field">
								<label style="font-weight:600;">Task title</label>
								<div style="display:flex; gap:8px; align-items:center;">
									<input type="number" min="10" max="40" step="1" .value=${(fsTitle||'').replace('px','')} @input=${e=>{ const raw=String(e.target.value||'').trim(); this._fsTaskTitle = raw; const v = raw==='' ? '' : `${Number(raw)}px`; this._saveGlobalUiSettings({ kid_task_title_size: v }); }} placeholder="16" style="flex:1;" />
									<span style="opacity:.8; white-space:nowrap;">px</span>
									<button @click=${()=>{ this._fsTaskTitle=''; this._saveGlobalUiSettings({ kid_task_title_size: '' }); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
								</div>
							</div>
							<div class="form-field">
								<label style="font-weight:600;">${this._t('editor.color_group_task_points')}</label>
								<div style="display:flex; gap:8px; align-items:center;">
									<input type="number" min="10" max="30" step="1" .value=${(fsPoints||'').replace('px','')} @input=${e=>{ const raw=String(e.target.value||'').trim(); this._fsTaskPoints = raw; const v = raw==='' ? '' : `${Number(raw)}px`; this._saveGlobalUiSettings({ kid_task_points_size: v }); }} placeholder="12" style="flex:1;" />
									<span style="opacity:.8; white-space:nowrap;">px</span>
									<button @click=${()=>{ this._fsTaskPoints=''; this._saveGlobalUiSettings({ kid_task_points_size: '' }); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
								</div>
							</div>
							<div class="form-field">
								<label style="font-weight:600;">Task button text</label>
								<div style="display:flex; gap:8px; align-items:center;">
									<input type="number" min="10" max="30" step="1" .value=${(fsButton||'').replace('px','')} @input=${e=>{ const raw=String(e.target.value||'').trim(); this._fsTaskButton = raw; const v = raw==='' ? '' : `${Number(raw)}px`; this._saveGlobalUiSettings({ kid_task_button_size: v }); }} placeholder="14" style="flex:1;" />
									<span style="opacity:.8; white-space:nowrap;">px</span>
									<button @click=${()=>{ this._fsTaskButton=''; this._saveGlobalUiSettings({ kid_task_button_size: '' }); }} style="padding:6px 10px;">${this._t('form.clear')}</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			` : ''}

			${cfg.mode==='kid' ? html`
				<div class="section-box">
					<div class="form-field">
						<label>${this._t('editor.child_label')}</label>
						${kids.length ? html`
							<select @change=${e=>{ this._config={...cfg, child: e.target.value}; this._emit(); }}>
								<option value="" ?selected=${!cfg.child}>${this._t('editor.child_select_prompt')}</option>
								${cfg.child && !kids.includes(cfg.child) ? html`<option value=${cfg.child} ?selected=${true}>(custom) ${cfg.child}</option>`: ''}
								${kids.map(n=> html`<option value=${n} ?selected=${n===cfg.child}>${n}</option>`) }
							</select>
						`: html`
							<input .value=${cfg.child||''} @input=${e=>{ this._config={...cfg, child: e.target.value}; this._emit(); }} placeholder="${this._t('editor.child_placeholder')}" />
							<small style="opacity:.8;">${this._t('editor.child_hint')}</small>
						`}
					</div>
				</div>
			`:''}
		</div>`;
	}
	static get styles(){
		return css`
		.admin-sections{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;border:1px solid var(--divider-color);border-radius:8px;padding:10px}
		.admin-sections label{display:flex;align-items:center;gap:6px;min-height:32px}
		.admin-sections input[type=checkbox]{width:auto}

			.card-config{ display:grid; gap:12px; }
			.section-box{ border:1px solid var(--divider-color); border-radius: var(--ha-card-border-radius, 12px); padding: 12px; display:grid; gap:10px; }
			label{ display:block; font-weight:600; margin-bottom:4px; }
			input,select{ width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }
			ha-expansion-panel{ background: var(--ha-card-background, var(--card-background-color)); }
		`;
	}
}
try{ customElements.define('chores4kids-card-editor', Chores4KidsDevCardEditor); }catch(e){ /* ignore */ }

// Lovelace card registry
window.customCards = window.customCards || [];
window.customCards.push({ type: 'chores4kids-card', name: 'Chores4Kids (Parent/Child/Latest)', preview: true, description: 'Combined card – choose Parent, Child, or Latest tasks in the editor' });


