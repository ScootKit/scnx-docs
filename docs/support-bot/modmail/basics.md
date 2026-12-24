---
sidebar_position: 2
title: "Modmail commands for staff: reply and close"
description: "Every SCNX Modmail command for your team: reply to DMs, send anonymous answers and snippets, claim, pause and close tickets, read ticket logs."
sidebar_label: "Starter Guide"
---

# Starter Guide (Modmail 101)

:::tip Feel free to share me!
Feel free to forward this guide to your team members so they can find their way around Modmail faster and discover the full feature set!
:::

Welcome to the Starter Guide for the Modmail system of the SCNX Support-Bot!

We know Modmail can feel overwhelming at first, and you might not fully understand every feature yet - that's completely normal.
That's exactly why this page is written from a team member's perspective, so you'll quickly find your way around Modmail and use all features without problems.
In general, every server can enable different features for their Modmail system, so some features may not be available in your server's setup.

But now we'll leave the reading to you and wish you the best of luck!

These are the commands of the SCNX Support-Bot's Modmail. Other modmail bots have their own commands. Looking for a way to contact a server's team as a member? See [how to contact a server's Modmail](/docs/support-bot/modmail/intro#contact-modmail).

## Create tickets {#create-tickets}

Users can create tickets either by sending a direct message to the bot or via a ticket opening message (button/dropdown) on your server.
If ticket topics are set up, users must select a topic before opening a ticket.

As soon as a ticket is created, your bot creates a new channel in the configured category.
Messages sent by the user via DM will automatically appear in the ticket channel, and messages sent by team members in the ticket channel will be relayed to the user via DM.

## Claim tickets {#claim-tickets}

:::note Note:
If your server does not use ticket claiming, you can skip directly to the next step.
:::

To keep tickets better organized across team members, you first need to assign a ticket to yourself (also called "claiming").

To claim a ticket, use the `/modmail claim` command or the claim button (if enabled). After the ticket is assigned to you, other team members will be notified.
If you want to remove your assignment, use `/modmail remove-claim`. To assign a specific team member, use `/modmail assign`.

## Send messages {#send-messages}

As soon as you have access to the ticket channel, you can send messages to the user by simply typing in the channel. Your message will be relayed to the user via DM.

To send internal messages that are **not** relayed to the user, prefix your message with `!` (for example, `!This is an internal note`).

:::note Reply-prefix mode
Your server can optionally flip this around: when **reply-prefix mode** is enabled, everything you type stays an internal note **unless** you start it with a configured reply prefix (for example `!r Your reply` or `+Your reply`). Snippets (`!!`) and anonymous replies (`!ar`) are still sent as normal. This is configured by an admin under the modmail settings.
:::

## Anonymous messages {#anonymous-messages}

Sometimes, staff members prefer not to share their name with the user. To send an anonymous message (credited to your highest role instead of your name), prefix your message with `!ar ` (for example, `!ar Your request has been processed.`).

While the identity of staff members won't be displayed to users when using anonymous messages, their identity will still be visible in the log and the ticket channel.

[Snippets](#snippets) can also be sent anonymously by using `!!!<SnippetKey>` or the `/as` command.

<a id="use-commands"></a>

## Use commands {#use-commands}

Modmail includes a set of commands that allow different actions depending on your configuration.
If a command is not shown in the ticket channel, you either don't have permission for that command or the feature hasn't been configured.

| Command                       | Description                                                                                        |
| ----------------------------- | -------------------------------------------------------------------------------------------------- |
| `/blocklist add`              | Adds a user to the blocklist.                                                                      |
| `/blocklist list`             | Shows all currently blocked users.                                                                 |
| `/blocklist remove`           | Removes a user from the blocklist.                                                                 |
| `/blocklist status`           | Shows the block status of the selected user.                                                       |
| `/modmail new-thread`         | Opens a new ticket with the selected user.                                                         |
| `/modmail claim`              | Claims the current ticket.                                                                         |
| `/modmail remove-claim`       | Removes your assignment from the current ticket.                                                   |
| `/modmail assign`             | Assigns a specific team member to the current ticket.                                              |
| `/modmail queue next`         | Claims the next ticket from the [ticket queue](/docs/support-bot/general/ticket-queue).            |
| `/modmail queue view`         | Shows the waiting tickets you can claim.                                                           |
| `/modmail autoclose`          | Turns automatic closing on or off for the current ticket.                                          |
| `/modmail close`              | Closes the current ticket.                                                                         |
| `/modmail transfer`           | Moves a ticket to another topic.                                                                   |
| `/modmail rename`             | Renames the current ticket channel.                                                                |
| `/modmail form`               | Sends a form into the current ticket.                                                              |
| `/modmail s`                  | Sends a snippet into the current ticket.                                                           |
| `/modmail as`                 | Sends a snippet anonymously into the current ticket.                                               |
| `/modmail edit`               | Edits a previously sent message by team message ID.                                                |
| `/modmail delete`             | Deletes a previously sent message by team message ID.                                              |
| `/modmail summary`            | Creates an AI summary of the current ticket (if enabled).                                          |
| `/modmail escalate`           | Hands the ticket to another topic or team. See [Escalation](/docs/support-bot/general/escalation). |
| `/modmail assistance`         | Calls another role to help with the ticket.                                                        |
| `/modmail snippets`           | Creates, edits, lists and previews [snippets](#snippets).                                          |
| `/ticket-history user:<User>` | Shows past Modmail tickets of a user. Needs the Administrator permission.                          |

### Blocklist {#blocklist}

Using the blocklist, you can have users blocked from the entire Support-Bot. This block applies to all support systems.

If you want to block a user, use the command [`/blocklist add`](#use-commands) and select the relevant user - optionally, you can provide the reason and the duration of the block.
If you want to remove a user from the blocklist, use the command [`/blocklist remove`](#use-commands).

If you don't see `/blocklist`, turn on **Enable Blocklist** in your Support Bot's settings and reload the bot. By default the command is visible to members with the "Manage Messages" permission.

## Snippets {#snippets}

Sometimes, similar or repetitive messages need to be sent to users. To avoid typing out the same message over and over,
snippets can be used. Snippets are text modules that staff members can create and use in tickets. Each snippet has its
own unique Snippet-Key that can be set when creating a snippet. Optionally, you can also attach
a [form](/docs/support-bot/general/forms) to a snippet to avoid sending a snippet and a form separately.
Snippets can also include buttons that allow users to close the ticket directly.

<SlashCommandExplanation />

To use snippets, staff members can:

- use `/modmail s snippet:<SnippetKey>` to send a snippet directly into a ticket. An auto-complete menu will help you select the correct snippet.
- write `!!<SnippetKey>` (replace `<SnippetKey>` with the key of the snippet) to directly send the content of a snippet into a ticket.
- include `{{<SnippetKey>}}` (replace `<SnippetKey>` with the key of the snippet) into any message. The placeholder will be replaced by the snippet content while leaving the rest of the message unchanged.

To manage snippets, the following commands are available to staff members:

- `/modmail snippets create key:<SnippetKey> [form:<Form>]` - Create a new snippet. Enter a new, unused snippet key as the `key` parameter. A dialog then opens where you enter the content, tick **Attach close buttons** to add a close button below the snippet message, and pick a form to attach from the **Attach a form** dropdown (or _None_). The optional `form` slash parameter is only used as a fallback if you have more than 24 forms (too many to fit the dropdown).
- `/modmail snippets edit key:<SnippetKey> [form:<Form>]` - Edit an existing snippet. Select an existing snippet key; the same dialog opens pre-filled with the current content, close-button setting, and attached form so you can change them.
- `/modmail snippets delete key:<SnippetKey>` - Delete a snippet permanently. This cannot be undone.
- `/modmail snippets preview key:<SnippetKey>` - Preview a snippet's content and details.
- `/modmail snippets list [page:<Number>]` - List all available snippets with their usage counts.

### Dynamic variables {#snippet-variables}

Snippet content can include `%variables%` that are automatically replaced with live data when the snippet is sent.
This lets a single snippet greet each user by name, reference the current topic, link the ticket channel, and more.
Variables work in both `!!<SnippetKey>` and inline `{{<SnippetKey>}}` snippets. Any variable that has no value (for
example a nickname that is not set) is replaced with an empty string. Text that is not a known variable is left
unchanged.

#### Ticket author

| Variable                      | Description                                                            |
| ----------------------------- | ---------------------------------------------------------------------- |
| `%userID%`                    | The ticket author's Discord user ID                                    |
| `%userTag%`                   | The ticket author's username                                           |
| `%userUsername%`              | The ticket author's raw username                                       |
| `%userName%`                  | The ticket author's display name (nickname if set, otherwise username) |
| `%userMention%`               | Mentions the ticket author                                             |
| `%userAvatar%`                | URL of the ticket author's avatar                                      |
| `%userNickname%`              | The ticket author's server nickname                                    |
| `%userCreatedAt%`             | When the author's account was created                                  |
| `%userCreatedAtRelative%`     | Account creation, relative (e.g. "2 years ago")                        |
| `%userJoinedAt%`              | When the author joined the server                                      |
| `%userJoinedAtRelative%`      | Server join, relative                                                  |
| `%userHighestRole%`           | Name of the author's highest role                                      |
| `%userHighestRoleID%`         | ID of the author's highest role                                        |
| `%userRoleColor%`             | Hex color of the author's highest role                                 |
| `%userBoostingSince%`         | When the author started boosting the server                            |
| `%userBoostingSinceRelative%` | Boosting since, relative                                               |

#### Responding staff member

| Variable                   | Description                                  |
| -------------------------- | -------------------------------------------- |
| `%staffID%`                | The responding staff member's user ID        |
| `%staffTag%`               | The staff member's username                  |
| `%staffUsername%`          | The staff member's raw username              |
| `%staffName%`              | The staff member's display name              |
| `%staffMention%`           | Mentions the staff member                    |
| `%staffAvatar%`            | URL of the staff member's avatar             |
| `%staffNickname%`          | The staff member's server nickname           |
| `%staffCreatedAt%`         | When the staff member's account was created  |
| `%staffCreatedAtRelative%` | Account creation, relative                   |
| `%staffJoinedAt%`          | When the staff member joined the server      |
| `%staffJoinedAtRelative%`  | Server join, relative                        |
| `%staffHighestRole%`       | Name of the staff member's highest role      |
| `%staffHighestRoleID%`     | ID of the staff member's highest role        |
| `%staffRoleColor%`         | Hex color of the staff member's highest role |

#### Ticket

| Variable                    | Description                                         |
| --------------------------- | --------------------------------------------------- |
| `%ticketID%`                | The ticket's display ID                             |
| `%ticketTopic%`             | The ticket's topic name                             |
| `%ticketTopicID%`           | The ticket's topic ID                               |
| `%ticketState%`             | The ticket's current state                          |
| `%ticketCreatedAt%`         | When the ticket was created                         |
| `%ticketCreatedAtRelative%` | Ticket creation, relative                           |
| `%ticketChannel%`           | Mentions the ticket channel                         |
| `%ticketChannelID%`         | The ticket channel's ID                             |
| `%ticketClaimedBy%`         | Mentions the staff member the ticket is assigned to |
| `%ticketClaimedByID%`       | ID of the assigned staff member                     |
| `%ticketCustomName%`        | The ticket's custom name                            |

#### Global

These general variables are also available in snippets:

| Variable                                                                                                                       | Description                                      |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| `%botName%`, `%botID%`, `%botAvatar%`, `%botTag%`, `%botMention%`                                                              | Details of the bot                               |
| `%guildName%`, `%guildID%`, `%guildIcon%`                                                                                      | Details of the server                            |
| `%timestamp%`, `%shortTime%`, `%longTime%`, `%shortDate%`, `%longDate%`, `%shortDateTime%`, `%longDateTime%`, `%relativeTime%` | The current time in various Discord time formats |
| `%openingHours%`                                                                                                               | The rendered opening hours                       |

### Send forms {#send-forms}

So you don't always have to collect information manually, you can simply have users fill out a configured form, which lets you receive necessary data quickly and securely.

To send a form into a ticket channel, use the command [`/modmail form`](#use-commands) and select the relevant form from the list.
If no form is in the list or a specific form isn't shown, it has either not been configured yet or there is an error in the configuration.

### Pause tickets {#hold-tickets}

Modmail has no hold command; that is a [Ticket System](/docs/support-bot/ticket-system/basics) feature. If a ticket has to wait, `/modmail autoclose` keeps it from being closed for inactivity (if your server allows it).

### Rename tickets {#rename-tickets}

If you want to rename a ticket, run the command [`/modmail rename`](#use-commands) and set the new ticket name in the dialog.
When moving to another ticket topic, the name is changed automatically if configured.

:::caution Important:
Once a ticket has been renamed, the bot can no longer automatically change the ticket name when moving it to another ticket topic!
:::

### Change ticket topic {#change-ticket-topic}

If a user selected the wrong topic for their ticket, you can move it to the correct topic using the command [`/modmail transfer`](#use-commands).
The name is updated automatically and the ticket is released for claiming again.

### Add and remove users {#add-and-remove-users}

A Modmail ticket belongs to one user, so you cannot add further users. Your team members with access to the ticket channel can all help.

### Edit and delete messages {#edit-delete-messages}

To edit a previously sent message, use the command [`/modmail edit`](#use-commands) and provide the team message ID.
To delete a message, use [`/modmail delete`](#use-commands). If configured, staff members can also edit or delete each other's messages.

## Close tickets {#close-tickets}

After a user's request has been resolved, close the ticket with [`/modmail close`](#use-commands). Depending on your server settings you can add a reason or close silently without notifying the user. Scheduled closing is a Ticket System feature.

## Support feedback {#support-feedback}

If support feedback is enabled in your server's Modmail system, users automatically receive a DM after the ticket is closed where they can leave feedback for that ticket.
This feedback is optional and, if submitted, is sent to the configured channel where you can view the feedback.

## Ticket logs {#ticket-logs}

All messages of a ticket are logged and shown in a ticket log after the ticket is closed.
If your server has AI summaries enabled, you'll also see a short summary of the ticket content in the log channel message.
Using the button under the message, you'll either be taken to a modmail.net website (if enabled) where the logs are shown in a formatted web layout, or to a text file
that you can download.

## Done {#done}

You've reached the end of the guide and hopefully now have a good overview of how the Modmail system of the SCNX Support-Bot works and how to use it.

If you still have questions or something is unclear, feel free to ask the person responsible for your server or create a ticket on our [Discord server](https://scootk.it/dc-de) - we'll be happy to help!
