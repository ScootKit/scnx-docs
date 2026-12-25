---
sidebar_position: 3
title: "Ticket System configuration: all settings"
description: Configure your Discord ticket system  - categories, closing options, auto-close, reminders, hold, additional members, and advanced messaging.
sidebar_label: "Configuration"
---

# Configuration

## Main configuration {#main-configuration}

### Features {#main-configuration-features}

- Enable or disable the ticket system for your Discord server.
- Configure categories, channels, and roles to organize your tickets.
- Enable AI summaries to receive an automatically generated summary after a ticket is closed.
- Configure additional options to get full control over your ticket system.

### Setup {#main-configuration-setup}

- Create a category for new tickets and a private text channel for ticket logs on your Discord server.
- Create the relevant roles on your Discord server that should later get access to tickets.
- Visit the [Main configuration](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=main) section in your dashboard.
- [Configure](#main-configuration-configuration) the available options.

### Commands {#main-configuration-commands}

<SlashCommandExplanation />

| Command              | Description                                                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/ticket admin-open` | Allows team members to create new tickets with specific users.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Allow team members to open tickets on behalf of a user?" is [enabled](#main-configuration-configuration)._</blockquote></details></small> |
| `/ticket close`      | Allows team members and users to close tickets.<br/><small><details><summary>Note</summary><blockquote>_Users can only close tickets if "Allow users to close their own tickets?" is [enabled](#ticket-closing-configuration)._</blockquote></details></small>                             |
| `/ticket form`       | Sends a specific [form](/docs/support-bot/general/forms) into a ticket channel.                                                                                                                                                                                                            |
| `/ticket open`       | Opens a new ticket (with a specific ticket topic).<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Allow users to open tickets via command?" is [enabled](#main-configuration-configuration)._</blockquote></details></small>                            |

### Configuration {#main-configuration-configuration}

| Field                                                   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enable Ticket System features?                          | Enables or disables the ticket system.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Maintenance mode?                                       | If enabled, no actions related to tickets can be performed.<br/><small><details><summary>Note</summary><blockquote>_Actions can still be performed and messages can still be sent in already opened tickets._</blockquote></details></small>                                                                                                                                                                                                                                             |
| Maintenance mode                                        | This message is shown when ticket actions are performed during maintenance mode.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable maintenance mode?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                                                 |
| Allow users to open tickets with commands?              | If enabled, users can create a new ticket using the command [`/ticket open`](#main-configuration-commands).                                                                                                                                                                                                                                                                                                                                                                              |
| Allow staff members to open tickets in the name of a user? | If enabled, team members can create a ticket with a user using the command [`/ticket admin-open`](#main-configuration-commands).<br/><small><details><summary>Note</summary><blockquote>_Restrictions like multiple open tickets or opening hours are ignored._</blockquote></details></small>                                                                                                                                                                                           |
| Category for new tickets                                | New tickets are created in this category by default.<br/><small><details><summary>Note</summary><blockquote>_You can configure other categories for different ticket topics on the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard. More info [here](/docs/support-bot/ticket-system/ticket-topics)._</blockquote></details></small>                                                                                      |
| Staff roles                                             | These roles get access to tickets by default and are mentioned when a new ticket is created.<br/><small><details><summary>Note</summary><blockquote>_You can configure other roles for different ticket topics on the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard. More info [here](/docs/support-bot/ticket-system/ticket-topics)._</blockquote></details></small>                                                   |
| Log-Channel                                             | All support-relevant messages are sent to this channel.<br/><small><details><summary>Note</summary><blockquote>_You can configure other log channels for different ticket topics on the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard. More info [here](/docs/support-bot/ticket-system/ticket-topics)._</blockquote></details></small>                                                                                 |
| Ticket message                                          | This message is sent into the ticket channel when a new ticket is created. Supports the `%ticketID%` placeholder (the ticket's display ID).<br/><small><details><summary>Note</summary><blockquote>_You can configure other messages for different ticket topics on the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard. More info [here](/docs/support-bot/ticket-system/ticket-topics)._</blockquote></details></small> |
| Pin the ticket message?                                 | If enabled (default), the first message in a new ticket channel is pinned. Disable to skip pinning entirely. The bot needs the **Pin Messages** permission to pin.                                                                                                                                                                                                                                                                                                                                                                             |
| Only allow one ticket per user in total                 | If enabled, a user can have at most one ticket open at a time.<br/><small><details><summary>Note</summary><blockquote>_You can configure other ticket limits for different ticket topics on the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard. More info [here](/docs/support-bot/ticket-system/ticket-topics)._</blockquote></details></small>                                                                         |
| Summarize ticket transcripts using AI                   | If enabled, an AI-generated summary of the ticket transcript is generated after a ticket is closed.<br/><small><details><summary>Note</summary><blockquote>_This feature uses your server's [AI credit](https://faq.scnx.app/ki-auf-scnx/) and certain data is shared with "modmail.net" (an SCNX product). You can find our privacy policy [here](https://scootk.it/scnx-privacy)._</blockquote></details></small>                                                                      |
| Allow staff members to rename tickets?                  | If enabled, team members can rename tickets using the `/ticket rename` command.<br/><small><details><summary>Note</summary><blockquote>_After manually changing the ticket name, it will no longer be changed automatically when transferring the ticket to another topic ([if enabled](/docs/support-bot/ticket-system/ticket-topics))._</blockquote></details></small>                                                                                                                 |
| Display rename button in ticket?                        | If enabled, a button to edit the ticket name is added under the ticket message.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Allow team members to rename tickets?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                                     |
| Rename button content                                   | This text is shown on the rename button.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Show rename button under the ticket message?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                                                                     |
| Ticket renamed message                                  | This message is sent into the ticket channel when a ticket is renamed.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Allow team members to rename tickets?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                                              |

## Ticket opening message {#ticket-open-messages}

### Features {#ticket-open-messages-features}

- Let your users create new tickets easily via buttons or dropdown menus.
- Send multiple ticket opening messages with different [ticket topics](/docs/support-bot/ticket-system/ticket-topics) into different channels to spread ticket creation across multiple channels.
- Choose between buttons or dropdown menus for each message to provide the best user experience.

### Setup {#ticket-open-messages-setup}

- Visit the [Ticket opening message](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=ticket-opening-messages) section in your dashboard.
- Click the blue "Add ticket opening message" button to create a new ticket opening message.
- [Configure](#ticket-open-messages-configuration) the available options.

### Configuration {#ticket-open-messages-configuration}

| Field                             | Description                                                                                                                                                                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel to send message into      | The ticket opening message is sent to this channel.                                                                                                                                                                                                                   |
| Message                           | This message is sent to the configured channel. Use the [message editor](/docs/scnx/guilds/message-editor) to compose your message.                                                                                                                                   |
| Only show specific tickets topics? | If enabled, only specific [ticket topics](/docs/support-bot/ticket-system/ticket-topics) are shown.<br/><small><details><summary>Note</summary><blockquote>_If you want to use buttons, you can select at most one ticket topic here._</blockquote></details></small> |
| Use buttons?                      | If enabled, buttons are used instead of a dropdown menu.                                                                                                                                                                                                              |

## Ticket closing {#ticket-closing}

### Features {#ticket-closing-features}

- Add a close button to the ticket message so tickets can be closed with one click.
- Allow tickets to be closed by the creator (instead of only by team members).
- Enable close requests to prevent team members from closing tickets immediately.

### Setup {#ticket-closing-setup}

- Visit the [Ticket closing](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=ticket-close) section in your dashboard.
- [Configure](#ticket-closing-configuration) the available options.

### Commands {#ticket-closing-commands}

<SlashCommandExplanation />

| Command                           | Description                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/ticket close [force:<Boolean>]` | Allows team members to bypass close requests by setting the `force` option to `True`.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Allow team members to close tickets without confirmation?" is [enabled](#ticket-closing-configuration)._</blockquote></details></small> |
| `/ticket schedule-close`          | Allows team members to schedule ticket closing.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Can team members manually schedule when tickets should be closed?" is [enabled](#ticket-closing-configuration)._</blockquote></details></small>                               |

### Configuration {#ticket-closing-configuration}

| Field                                                             | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Show close button in ticket message?                              | If enabled, a button to close the ticket is added to the ticket message.                                                                                                                                                                                                                                                                                                                                                                                       |
| Close button content                                              | This text is shown on the button under the ticket message.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Show ticket close button in the ticket message?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                      |
| Allow users to close their own tickets?                           | If enabled, users can close tickets in addition to team members.                                                                                                                                                                                                                                                                                                                                                                                               |
| Require staff member confirmation before closing the ticket?      | If enabled, users must create a close request before the ticket can be closed.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Allow users to close their own tickets?" is enabled._</blockquote></details></small>                                                                                                                                                                                                          |
| User close request confirmation message                           | This message is sent into the ticket channel when a user creates a close request.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Require team member confirmation before closing the ticket?" is enabled._</blockquote></details></small>                                                                                                                                                                                   |
| Send DM confirmation when a ticket gets closed?                   | If enabled, a DM is sent to the user after the ticket is closed.                                                                                                                                                                                                                                                                                                                                                                                               |
| DM Closing confirmation                                           | This message is sent to the user after the ticket is closed.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send a DM confirmation when a ticket is closed?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                    |
| Attach Logs to close confirmation DM?                             | If enabled, a transcript is attached to the ticket close DM.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send a DM confirmation when a ticket is closed?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                    |
| Require ticket user confirmation before closing the ticket?       | If enabled, a close request is sent to the user before a team member can close the ticket.                                                                                                                                                                                                                                                                                                                                                                     |
| Staff close request confirmation message                          | This message is sent into the ticket channel when a team member creates a close request.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Require user confirmation before the ticket is closed?" is enabled._</blockquote></details></small>                                                                                                                                                                                 |
| Close request timeout                                             | Within this period, the user must respond to the close request before the ticket is closed automatically.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Require user confirmation before the ticket is closed?" is enabled._</blockquote></details><details><summary>Note</summary><blockquote>_Learn how to set durations in SCNX [here](/docs/custom-bot/additional-features#durations)._</blockquote></details></small> |
| Allow staff members to close tickets without confirmation?        | If enabled, team members can bypass the close request using the command [`/ticket close [force]`](#ticket-closing-commands).<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Require user confirmation before the ticket is closed?" is enabled._</blockquote></details></small>                                                                                                                                             |
| Allow staff members to manually schedule when tickets should be closed? | If enabled, team members can schedule closing tickets using the command [`/ticket schedule-close`](#ticket-closing-commands).                                                                                                                                                                                                                                                                                                                                  |
| Close scheduled message                                           | This message is sent into the ticket channel when a ticket close is scheduled.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Can team members manually schedule when tickets should be closed?" is enabled._</blockquote></details></small>                                                                                                                                                                                |
| Allow a reason when closing a ticket?                             | Lets staff give a reason with `/ticket close`. It is stored with the ticket and shown in the close log.                                                                                                                                                                                                                                                                                                                                                        |
| Require a close reason?                                           | _Only with close reasons._ A reason is mandatory. The close button asks staff to pick a suggested reason.                                                                                                                                                                                                                                                                                                                                                      |
| Allow custom close reasons?                                       | _Only with close reasons._ Staff can type their own reason besides the suggestions.                                                                                                                                                                                                                                                                                                                                                                            |
| Suggested close reasons                                           | _Only with close reasons._ Reasons suggested when closing a ticket.                                                                                                                                                                                                                                                                                                                                                                                            |

## Additional ticket members {#additional-ticket-members}

### Features {#additional-ticket-members-features}

- Add additional (team) members to a ticket (or remove them) to resolve issues more easily.
- Configure whether the ticket creator can add new members themselves.
- Notify the user with a message about adding and removing users.
- Add a button to the ticket message to add members with one click.

### Setup {#additional-ticket-members-setup}

- Visit the [Additional ticket members](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=additional-users) section in your dashboard.
- [Configure](#additional-ticket-members-configuration) the available options.

### Commands {#additional-ticket-members-commands}

<SlashCommandExplanation />

| Command                                                       | Description                                      |
| ------------------------------------------------------------- | ------------------------------------------------ |
| `/ticket users add`                                           | Adds a new user to the ticket.                   |
| `/ticket users remove existing-additional-ticket-user:<User>` | Removes a previously added user from the ticket. |

### Configuration {#additional-ticket-members-configuration}

| Field                                                    | Description                                                                                                                                                                                                                                        |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Allow additional ticket members?                         | Enables or disables the feature for the ticket system.                                                                                                                                                                                             |
| Show add user button in ticket message                   | If enabled, a button to add ticket members is added to the ticket message.                                                                                                                                                                         |
| Add User Button Content                                  | This text is shown on the button under the ticket message.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Show "add additional users" button in the ticket message" is enabled._</blockquote></details></small> |
| Ticket owner can add other users?                        | If enabled, users can add additional members to their tickets.                                                                                                                                                                                     |
| Additional user selection message                        | This message is shown when selecting a user to add.                                                                                                                                                                                                |
| Message when a user gets removed                         | This message is sent into the ticket channel when a user is removed.                                                                                                                                                                               |
| Message when a user gets added                           | This message is sent into the ticket channel when a user is added.                                                                                                                                                                                 |

## Auto close tickets {#auto-close-tickets}

### Features {#auto-close-tickets-features}

- Automatically close tickets after user inactivity to keep your ticket list tidy.
- Send a warning before automatic closing to remind the user about their ticket.
- Automatically mark tickets as resolved when the user leaves the server.

### Setup {#auto-close-tickets-setup}

- Visit the [Auto close tickets](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=auto-close) section in your dashboard.
- [Configure](#auto-close-tickets-configuration) the available options.

### Configuration {#auto-close-tickets-configuration}

| Field                                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Automatically close a ticket if the ticket member leaves the server | If enabled, the ticket is automatically closed when the user leaves the server.                                                                                                                                                                                                                                                                                                                                                       |
| Send inactivity notification?                             | If enabled, an inactivity warning is sent into the ticket channel.                                                                                                                                                                                                                                                                                                                                                                    |
| Notification message                                      | This message is sent as the inactivity warning into the ticket channel. Supports the `%autoCloseRelative%` (e.g. "in 24 hours"), `%autoCloseTimestamp%`, `%autoCloseTime%` and `%autoCloseDate%` variables, which show when the ticket will be automatically closed.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send inactivity notification?" is enabled._</blockquote></details></small>     |
| Notification-Timeframe                                       | The user must be inactive for this period to receive the inactivity warning.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send inactivity notification?" is enabled._</blockquote></details><details><summary>Note</summary><blockquote>_Learn how to set durations in SCNX [here](https://docs.scnx.xyz/docs/custom-bot/additional-features/#durations)._</blockquote></details></small>        |
| Automatically close inactive tickets                      | If enabled, the ticket is automatically closed after inactivity.                                                                                                                                                                                                                                                                                                                                                                      |
| Timeframe for automatically closing tickets             | The user must be inactive for this period to automatically close the ticket.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Automatically close inactive tickets" is enabled._</blockquote></details><details><summary>Note</summary><blockquote>_Learn how to set durations in SCNX [here](https://docs.scnx.xyz/docs/custom-bot/additional-features/#durations)._</blockquote></details></small> |
| Allow staff to turn off auto-close for individual tickets | If enabled, staff can use `/ticket autoclose` to prevent a ticket from being closed due to inactivity, for example while they are working on a longer request.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Automatically close inactive tickets" is enabled._</blockquote></details></small>                                                                                                    |

## Ticket reminders {#ticket-reminders}

### Features {#ticket-reminders-features}

- Send an automatic reminder when a team member is inactive in their ticket.
- Mention tickets that haven't been handled yet in your reminder channel to draw attention to unanswered tickets.

### Setup {#ticket-reminders-setup}

- Create a private text channel for reminder notifications on your Discord server.
- Visit the [Ticket reminders](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=ticket-reminders) section in your dashboard.
- [Configure](#ticket-reminders-configuration) the available options.

### Configuration {#ticket-reminders-configuration}

| Field                                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reminder channel                                   | Ticket reminders are sent to this channel.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Remind last (or assigned) staff member?         | If enabled, a reminder message for the responsible team member is sent to the reminder channel.                                                                                                                                                                                                                                                                                                                                                                 |
| Last staff member reminder after                   | The team member must be inactive for this period to receive a reminder.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Remind last (or assigned) staff member?" is enabled._</blockquote></details><details><summary>Note</summary><blockquote>_Learn how to set durations in SCNX [here](https://docs.scnx.xyz/docs/custom-bot/additional-features/#durations)._</blockquote></details></small>                          |
| Last staff member reminder message          | This message is sent as a reminder message for inactive team members.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Remind last (or assigned) staff member?" is enabled._</blockquote></details></small>                                                                                                                                                                                                                 |
| Re-Ping if ticket has not received any staff reply yet  | If enabled, a reminder message is sent for unanswered tickets.                                                                                                                                                                                                                                                                                                                                                                                                  |
| Remind staff about unassigned tickets after | A ticket must be unanswered for this period before a reminder is sent.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Re-Ping if ticket has not received any staff reply yet" is enabled._</blockquote></details><details><summary>Note</summary><blockquote>_Learn how to set durations in SCNX [here](https://docs.scnx.xyz/docs/custom-bot/additional-features/#durations)._</blockquote></details></small> |
| Unassigned ticket notification message                 | This message is sent as a reminder message for unanswered tickets.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Re-Ping if ticket has not received any staff reply yet" is enabled._</blockquote></details></small>                                                                                                                                                                                          |
| Push reminders inside open hours?               | If enabled, reminders are delayed until your configured [opening hours](/docs/support-bot/general/opening-hours) start.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if [opening hours](/docs/support-bot/general/opening-hours) are enabled._</blockquote></details></small>                                                                                                                                                  |

## Ticket hold {#ticket-hold}

### Features {#ticket-hold-features}

- Put a ticket into hold mode to forward it to other team members or groups.
- Inform the user with a message about enabling/disabling hold in their ticket.
- Lock the channel so members can't write in the channel while the ticket is on hold.
- As soon as a ticket is on hold, [Auto close tickets](#auto-close-tickets) is disabled for that ticket.

### Setup {#ticket-hold-setup}

- Visit the [Ticket hold](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=ticket-hold) section in your dashboard.
- [Configure](#ticket-hold-configuration) the available options.

### Commands {#ticket-hold-commands}

<SlashCommandExplanation />

| Command        | Description                                      |
| -------------- | ------------------------------------------------ |
| `/ticket hold` | Enables or disables hold for the current ticket. |

### Configuration {#ticket-hold-configuration}

| Field                                                      | Description                                                                                                                             |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Enable ticket hold command?                                | Enables or disables the feature for the ticket system.                                                                                  |
| Lock ticket channel when on hold?                          | If enabled, the ticket channel is locked automatically as soon as the ticket is put on hold.                                            |
| Hold message                                               | This message is sent when hold is enabled.                                                                                              |
| Unhold message                                             | This message is sent when hold is disabled.                                                                                             |
| Require user confirmation before putting a ticket on hold? | `/ticket hold` then asks the user to confirm before the ticket goes on hold.                                                            |
| Hold request message                                       | _Only with the confirmation above._ Sent to ask the user to confirm.                                                                    |
| Allow staff to bypass hold confirmation?                   | Staff can use `/ticket hold force:true` to skip the confirmation.                                                                       |
| Allow users to request unhold?                             | Adds a button to the hold message with which the user can ask to resume. The ticket stays on hold until staff run `/ticket hold` again. |
| Resume request message                                     | _Only with the option above._ Sent when the user asks to resume.                                                                        |

## Advanced message configuration {#advanced-message-configuration}

### Features {#advanced-message-configuration-features}

- Define the formatting of ticket channel names so tickets can be clearly identified.
- Configure various messages to perfectly match your server.
- Change the ticket ID generation type to use a different variant for the ticket ID in the channel name.

### Setup {#advanced-message-configuration-setup}

- Visit the [Advanced message configuration](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=advanced-messaging) section in your dashboard.
- [Configure](#advanced-message-configuration-configuration) the available options.

### Configuration {#advanced-message-configuration-configuration}

| Field                                                    | Description                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ticket Channel Name Format                               | This format is used for ticket channel names.<br/><small><details><summary>Note</summary><blockquote>_You can configure other formats for different ticket topics on the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard. More info [here](/docs/support-bot/ticket-system/ticket-topics)._</blockquote></details></small> |
| Error: User already has a ticket open                    | This message is shown when a user tries to create another ticket while they already have one open.<br/><small><details><summary>Requirement</summary><blockquote>_Only shown if "Only allow one ticket per user in total" is [enabled](#main-configuration-configuration)._</blockquote></details></small>                                                                                |
| Error: Ticket not found                                  | This message is shown when trying to claim a ticket that has already been closed or deleted.                                                                                                                                                                                                                                                                                              |
| Error: Command is not being used in ticket channel       | This message is shown when ticket commands are used outside ticket channels.                                                                                                                                                                                                                                                                                                              |
| Ticket via Command Confirmation                          | This message is shown when opening a new ticket using the command [`/ticket open`](#main-configuration-commands).<br/><small><details><summary>Requirement</summary><blockquote>_Only shown if "Allow users to open tickets via command?" is [enabled](#main-configuration-configuration)._</blockquote></details></small>                                                                |
| Error: Not enough permissions to add user to ticket      | This message is shown when trying to add or remove ticket members without the required permissions.<br/><small><details><summary>Requirement</summary><blockquote>_Only shown if "Allow additional ticket members?" is [enabled](#additional-ticket-members-configuration)._</blockquote></details></small>                                                                               |
| Error: User already added to ticket                      | This message is shown when trying to add a ticket member that has already been added.<br/><small><details><summary>Requirement</summary><blockquote>_Only shown if "Allow additional ticket members?" is [enabled](#additional-ticket-members-configuration)._</blockquote></details></small>                                                                                             |
| Ticket ID generator                                      | This ID is used for the ticket channel name.                                                                                                                                                                                                                                                                                                                                              |

## Statistics channels {#statistics-channels}

### Features {#statistics-channels-features}

- Display different statistics in different channels and provide information about your ticket system.
- Add the statistics you want and adjust the channel name accordingly.

### Setup {#statistics-channels-setup}

- Create at least one voice channel for statistics on your Discord server.
- Visit the [Statistics channels](https://scnx.app/glink?page=support-system/ticket-system/configuration?show=stats-channel) section in your dashboard.
- Click the blue "Add statistics channel" button to create a new item.
- [Configure](#statistics-channels-configuration) the available options.

### Configuration {#statistics-channels-configuration}

| Field                                            | Description                                                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Channel                                          | This voice channel is used for the statistics item.                                                                      |
| Only include tickets from specific ticket-topics | If enabled, only selected [ticket topics](/docs/support-bot/ticket-system/ticket-topics) are included in the statistics. |
| Name of the channel                              | This text is used as the channel name.                                                                                   |
