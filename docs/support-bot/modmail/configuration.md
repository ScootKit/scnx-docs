---
sidebar_position: 3
title: "Modmail configuration: tickets, closing and reminders"
description: "All Modmail settings: ticket channels, opening messages, closing and close reasons, auto close, reminders, message formats and statistics channels."
sidebar_label: "Configuration"
---

# Configuration

You find these settings in the dashboard under [Modmail configuration](https://scnx.app/glink?page=support-system/modmail/configuration). Save, then reload the bot so it picks up your changes.

## Main configuration {#main-configuration}

### Features {#main-configuration-features}

- Enable or disable Modmail for your Discord server.
- Choose the ticket category, log channel and who can see tickets.
- Decide which staff messages reach the user.
- Get an AI summary after a ticket is closed.

### Setup {#main-configuration-setup}

- Create a category for new tickets and a private text channel for ticket logs on your Discord server.
- Create the roles that should get access to tickets.
- Open the [Main configuration](https://scnx.app/glink?page=support-system/modmail/configuration?show=main) section in your dashboard.
- <a href="#main-configuration-configuration">Configure</a> the available options.

### Commands {#main-configuration-commands}

<SlashCommandExplanation />

The commands below start with `/modmail`. If you switch off "Add /modmail to command prefix?", they are `/new-thread`, `/close` and so on.

| Command                                          | Description                                                                                 |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `/modmail new-thread user:<User> [topic:<Text>]` | Opens a ticket for a member on their behalf.                                                |
| `/modmail close`                                 | Closes the ticket in the current channel. See <a href="#ticket-closing">Ticket closing</a>. |
| `/modmail form`                                  | Sends a [form](/docs/support-bot/general/forms) in the ticket.                              |

All commands your team uses in a ticket are listed in [Modmail 101](/docs/support-bot/modmail/basics).

### Configuration {#main-configuration-configuration}

| Field                                                 | Description                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Enable Modmail features?                              | Switches Modmail on or off for your server.                                                                                                                                                                                                                                                                                                                              |
| Category for new tickets                              | New ticket channels are created here. Can be set per [ticket topic](/docs/support-bot/modmail/ticket-topics).                                                                                                                                                                                                                                                            |
| Default ticket permissions                            | Who can see new tickets: **Sync permissions with category**, **Custom configured roles** or **Only users with ADMINISTRATOR permission**. Can be set per [ticket topic](/docs/support-bot/modmail/ticket-topics).                                                                                                                                                        |
| Default Roles with ticket access                      | _Only with "Custom configured roles"._ These roles get access to new tickets. Can be set per [ticket topic](/docs/support-bot/modmail/ticket-topics).                                                                                                                                                                                                                    |
| Log-Channel                                           | Closed tickets and other support messages are logged here. Can be set per [ticket topic](/docs/support-bot/modmail/ticket-topics).                                                                                                                                                                                                                                       |
| Ticket Welcome Message                                | Sent to the user when a new ticket is opened. Can be set per [ticket topic](/docs/support-bot/modmail/ticket-topics).                                                                                                                                                                                                                                                    |
| Staff-opened welcome message                          | Sent when your team opens a ticket with `/modmail new-thread`.                                                                                                                                                                                                                                                                                                           |
| Ticket Closed Message                                 | Sent to the user when your team closes their ticket.                                                                                                                                                                                                                                                                                                                     |
| New-Thread-Ping                                       | Who gets pinged for a new ticket: **No ping**, **@here**, **@everyone** or **Custom roles**.                                                                                                                                                                                                                                                                             |
| Roles to ping on ticket create                        | _Only with "Custom roles"._                                                                                                                                                                                                                                                                                                                                              |
| Allow staff members to edit each others messages      | Team members can edit or delete replies of other team members.                                                                                                                                                                                                                                                                                                           |
| Pin the ticket message?                               | Pins the first message of a new ticket channel (on by default). The bot needs the **Pin Messages** permission for this.                                                                                                                                                                                                                                                                                                          |
| Only send replies with a prefix (notes by default)    | Messages typed in a ticket stay internal notes unless they start with one of your reply prefixes. Snippets (`!!`) and anonymous replies (`!ar`) are still sent.                                                                                                                                                                                                          |
| Reply prefixes                                        | _Only with the option above._ For example `!r ` or `+`.                                                                                                                                                                                                                                                                                                                  |
| Save internal notes                                   | Saves staff messages that are not sent to the user as internal notes (on by default).                                                                                                                                                                                                                                                                                    |
| Include notes in transcripts                          | Shows notes in the team version of ticket logs. Users never see them.                                                                                                                                                                                                                                                                                                    |
| Disable Ticket-Processing (/ Maintenance mode)        | DMs are not processed and get your reject message. Neither users nor staff can create or answer tickets.                                                                                                                                                                                                                                                                 |
| Message-Rejected-Message                              | _Only with the option above._                                                                                                                                                                                                                                                                                                                                            |
| Allow messages from users that are not on your server | People who are not members can open tickets too.                                                                                                                                                                                                                                                                                                                         |
| Summarize ticket transcripts using AI                 | After a ticket is closed, an AI summary is sent to the log channel.<br/><small><details><summary>Note</summary><blockquote>_This uses your server's [AI credits](https://faq.scnx.app/ki-auf-scnx/) and shares certain data with "modmail.net" (a SCNX product). You can find our privacy policy [here](https://scootk.it/scnx-privacy)._</blockquote></details></small> |
| Allow staff members to rename tickets?                | Adds `/modmail rename`. After a manual rename the bot no longer renames the ticket when it is transferred, even if that is enabled in [ticket topics](/docs/support-bot/modmail/ticket-topics).                                                                                                                                                                          |
| Add /modmail to command prefix?                       | On by default: commands are `/modmail close` and so on. This keeps them apart from `/ticket` commands.                                                                                                                                                                                                                                                                   |

## Ticket opening messages {#ticket-open-messages}

### Features {#ticket-open-messages-features}

- Post a message with a button in a channel so members can start a Modmail ticket with one click.
- Post several of them in different channels, each with its own [ticket topics](/docs/support-bot/modmail/ticket-topics).

### Setup {#ticket-open-messages-setup}

- Open the [Open Messages](https://scnx.app/glink?page=support-system/modmail/configuration?show=modmail-info) section in your dashboard.
- Add a new message and <a href="#ticket-open-messages-configuration">configure</a> it.

### Configuration {#ticket-open-messages-configuration}

| Field                              | Description                                                                              |
| ---------------------------------- | ---------------------------------------------------------------------------------------- |
| Channel to send message into       | The bot posts your message here.                                                         |
| Message                            | Compose it in the [message editor](/docs/scnx/guilds/message-editor).                    |
| Only show specific tickets topics? | Limits the message to selected [ticket topics](/docs/support-bot/modmail/ticket-topics). |
| Button Label                       | Text of the button. Available when you show all topics or exactly one.                   |

## Ticket closing {#ticket-closing}

### Features {#ticket-closing-features}

- Let users close their own tickets.
- Require or allow close reasons, with your own predefined list.
- Close tickets silently without notifying the user.
- Delete the ticket channel after closing, or archive it and allow reopening or deleting later.
- Send the user the ticket log after closing.

### Setup {#ticket-closing-setup}

- Open the [Ticket Closing](https://scnx.app/glink?page=support-system/modmail/configuration?show=ticket-close) section in your dashboard.
- <a href="#ticket-closing-configuration">Configure</a> the available options.

### Commands {#ticket-closing-commands}

<SlashCommandExplanation />

| Command                                                   | Description                                                                                                                            |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `/modmail close [close-reason:<Text>] [silent:<Boolean>]` | Closes the current ticket. `close-reason` and `silent` appear only if you allow them <a href="#ticket-closing-configuration">here</a>. |

Scheduled closing and close requests are [Ticket System](/docs/support-bot/ticket-system/configuration#ticket-closing) features.

### Configuration {#ticket-closing-configuration}

| Field                                                     | Description                                                                                                                |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Allow user ticket close                                   | Users can close their ticket with `!close` or the button below their welcome message.                                      |
| Send Log to user after Ticket-Close                       | Attaches the ticket log to the closed message the user receives.                                                           |
| Allow Staff-Members to set a reason when closing a ticket | Adds the `close-reason` option.                                                                                            |
| Force a close-reason                                      | _Only with close reasons._ A reason is mandatory.                                                                          |
| Staff members can set custom close reasons                | _Only with close reasons._ Staff can type their own reason in addition to your list.                                       |
| Close Reasons                                             | _Only with close reasons._ Suggested reasons in the close command.                                                         |
| Allow Staff-Members to close tickets silently             | Adds the `silent` option: the user gets no closing message.                                                                |
| Delete Ticket-Channel after close                         | Deletes the channel after closing. Turn it off to keep or archive channels.                                                |
| Archived Ticket-Category                                  | _Only if "Delete Ticket-Channel after close" is off._ Closed channels are moved here.                                      |
| Archived Message                                          | _Only if "Delete Ticket-Channel after close" is off._ Posted in the channel after archiving.                               |
| Allow reopen?                                             | _Only if "Delete Ticket-Channel after close" is off._ Adds a button below the closed message to reopen the ticket.         |
| Allow delete?                                             | _Only if "Delete Ticket-Channel after close" is off._ Adds a button below the closed message to delete the ticket channel. |

## Additional ticket members {#additional-ticket-members}

<a id="additional-ticket-members-features"></a>
<a id="additional-ticket-members-setup"></a>
<a id="additional-ticket-members-commands"></a>
<a id="additional-ticket-members-configuration"></a>

Modmail tickets belong to one user. Adding more people to a ticket is a [Ticket System](/docs/support-bot/ticket-system/configuration#additional-ticket-members) feature.

## Auto close tickets {#auto-close-tickets}

### Features {#auto-close-tickets-features}

- Close tickets automatically after user inactivity.
- Warn the user before that happens.
- Close tickets when the user leaves your server.

### Setup {#auto-close-tickets-setup}

- Open the [Auto-Close tickets](https://scnx.app/glink?page=support-system/modmail/configuration?show=auto-close) section in your dashboard.
- <a href="#auto-close-tickets-configuration">Configure</a> the available options.

### Configuration {#auto-close-tickets-configuration}

| Field                                                               | Description                                                                                                          |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Automatically close a ticket if the ticket member leaves the server | Closes the ticket when the user leaves.                                                                              |
| Automatically close inactive tickets                                | Closes tickets after the user has been inactive.                                                                     |
| Allow staff to turn off auto-close for individual tickets           | Adds `/modmail autoclose`, for example for a longer request.                                                         |
| Auto-Close-Message                                                  | Sent when a ticket is closed for inactivity.                                                                         |
| Timeframe for automatically closing tickets                         | How long the user must be inactive. Uses the SCNX [duration format](/docs/custom-bot/additional-features#durations). |
| Notify user before automatically closing                            | Sends a warning first.                                                                                               |
| Notification message                                                | The warning. Supports `%autoCloseRelative%`, `%autoCloseTimestamp%`, `%autoCloseTime%` and `%autoCloseDate%`.        |
| Notification-Timeframe                                              | When the warning is sent. Uses the SCNX [duration format](/docs/custom-bot/additional-features#durations).           |

## Ticket reminders {#ticket-reminders}

### Features {#ticket-reminders-features}

- Remind the responsible team member about a ticket that waits for an answer.
- Ping again when a new ticket has not had any staff reply.
- Reminders are posted in the ticket channel.

### Setup {#ticket-reminders-setup}

- Open the [Ticket Reminders](https://scnx.app/glink?page=support-system/modmail/configuration?show=ticket-reminders) section in your dashboard.
- <a href="#ticket-reminders-configuration">Configure</a> the available options.

### Configuration {#ticket-reminders-configuration}

| Field                                                  | Description                                                                                                                    |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Remind last (or assigned) staff member?                | Reminds the assigned or last answering team member.                                                                            |
| Last staff member reminder after                       | How long before the reminder is sent.                                                                                          |
| Last staff member reminder message                     | Text of this reminder.                                                                                                         |
| Re-Ping if ticket has not received any staff reply yet | Reminds about tickets nobody has answered.                                                                                     |
| Remind staff about unassigned tickets after            | How long before this reminder is sent.                                                                                         |
| Unassigned ticket notification message                 | Text of this reminder.                                                                                                         |
| Push reminders inside open hours?                      | Delays reminders until your [opening hours](/docs/support-bot/general/opening-hours) start. Needs opening hours to be enabled. |

## Ticket hold {#ticket-hold}

<a id="ticket-hold-features"></a>
<a id="ticket-hold-setup"></a>
<a id="ticket-hold-commands"></a>
<a id="ticket-hold-configuration"></a>

Modmail has no hold command. Holding a ticket is a [Ticket System](/docs/support-bot/ticket-system/configuration#ticket-hold) feature. To keep a Modmail ticket open while you work on it, use `/modmail autoclose`.

## Advanced message configuration {#advanced-message-configuration}

### Features {#advanced-message-configuration-features}

- Define how ticket channel names and ticket IDs look.
- Change how relayed messages look in the channel and in DMs.
- Relay typing indicators and show past tickets.

### Setup {#advanced-message-configuration-setup}

- Open the [Advanced Messaging Configuration](https://scnx.app/glink?page=support-system/modmail/configuration?show=advanced-messaging) section in your dashboard.
- <a href="#advanced-message-configuration-configuration">Configure</a> the available options.

### Configuration {#advanced-message-configuration-configuration}

| Field                                                                  | Description                                                                                                                        |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Relay user's typing to team                                            | Shows in the ticket channel that the user is typing.                                                                               |
| Display past tickets & button in ticket opening message                | Shows the user's past tickets and a button to view them in new tickets.                                                            |
| Relay staff's typing to user                                           | Shows in the user's DMs that your team is typing.                                                                                  |
| Message-Received-Reaction                                              | Added to the user's message once it arrives.                                                                                       |
| Message from a staff-member to a user                                  | Format of a reply in the DM.                                                                                                       |
| Anonymous Message from a staff-member to a user                        | Same, for anonymous replies.                                                                                                       |
| Message from a staff-member, displayed in the Ticket-Channel           | How a reply appears in the channel.                                                                                                |
| Anonymous Message from a staff-member, displayed in the Ticket-Channel | Same, for anonymous replies.                                                                                                       |
| User-Answer to a Ticket                                                | How the user's messages appear in the channel.                                                                                     |
| User-Answer to a Ticket (edited)                                       | Used when the user edits a message.                                                                                                |
| User-Answer to a Ticket (deleted)                                      | Used when the user deletes a message.                                                                                              |
| Ticket Channel Name Format                                             | Name of new ticket channels. Can be set per [ticket topic](/docs/support-bot/modmail/ticket-topics).                               |
| Ticket ID generator                                                    | The ID used in channel names: sequential number, random number or UUID.                                                            |
| Summary message                                                        | _Only with the [summary command](/docs/support-bot/general/bot-configuration#staff-commands) enabled._ Look of `/modmail summary`. |

## Statistics channels {#statistics-channels}

### Features {#statistics-channels-features}

- Show Modmail statistics in channel names.
- Add one entry per statistic and adjust the channel name.

### Setup {#statistics-channels-setup}

- Create at least one voice channel for statistics on your Discord server.
- Open the [Statistics channels](https://scnx.app/glink?page=support-system/modmail/configuration?show=stats-channel) section in your dashboard.
- Add a statistics channel and <a href="#statistics-channels-configuration">configure</a> it.

### Configuration {#statistics-channels-configuration}

| Field                                            | Description                                                                        |
| ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Channel                                          | The voice channel that shows the statistic.                                        |
| Only include tickets from specific ticket-topics | Counts only the selected [ticket topics](/docs/support-bot/modmail/ticket-topics). |
| Name of the channel                              | The channel name, including the statistic placeholders.                            |

## Escalation and assistance {#escalation}

Here you also switch on `/modmail escalate` and `/modmail assistance` and set their default topic, default role and messages. See [Escalation](/docs/support-bot/general/escalation).
