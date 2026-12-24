---
sidebar_position: 5
title: "Ticket System claiming: settings and messages"
description: Assign Discord support tickets to team members, send claim notifications, hide unclaimed tickets, and rename channels on claim.
sidebar_label: "Ticket Claiming"
---

# Ticket Claiming

## Features {#features}

- Enable claiming of tickets to prevent tickets from being worked on twice.
- Hide tickets that aren't assigned to a team member.
- Lock the channel before a ticket is claimed.
- Send assignment notifications to a channel to inform team members about new tickets.

:::tip
Do you want your staff to work through tickets in order? Use the [ticket queue](/docs/support-bot/general/ticket-queue).
:::

## Setup {#setup}

You need a set up [Ticket System](/docs/support-bot/ticket-system/intro#getting-started). For notifications about new tickets, also create a private text channel that only your team can see.

1. Open the [Ticket Claiming](https://scnx.app/glink?page=support-system/ticket-system/claiming) page in your dashboard.
2. Turn on "Enable Ticket-Claiming?".
3. Select your notification channel under "Claiming Notification Channel".
4. Save and let the dashboard reload your bot.
5. Open a test ticket and click "Claim ticket".

## How your team claims a ticket {#claim}

- Click "Claim ticket" under the notification in your notification channel. The notification is deleted afterwards.
- Or click "Claim ticket" below the pending message in the ticket, if "Show claiming button in ticket" is on.
- With "Allow staff members to remove assigned staff members or assign other staff members?" on, `/ticket assign` with a member assigns that team member. `/ticket assign` without a member removes the assignment.

Only team members of the ticket can claim it.

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                                                                               | Description                                                                                                                                                                |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enable Ticket-Claiming?                                                             | Turns claiming on for the Ticket System.                                                                                                                                   |
| Claiming Notification Channel                                                       | New tickets are announced here with a claim button. Leave empty to disable notifications. Not used while the [ticket queue](/docs/support-bot/general/ticket-queue) is on. |
| Lock ticket channel before it gets claimed?                                         | The member can't write until a team member claims the ticket.                                                                                                              |
| Hide tickets that staff member is not assigned to                                   | Team members only see tickets assigned to them. Without the queue, set a notification channel so they can still claim new tickets.                                         |
| Allow staff members to remove assigned staff members or assign other staff members? | Adds the `/ticket assign` command.                                                                                                                                         |
| Rename tickets when they get claimed?                                               | Renames the ticket channel after a claim.                                                                                                                                  |
| Name to rename on claim                                                             | The new channel name. Only shown if renaming is on.                                                                                                                        |

### Advanced message configuration {#advanced-message-configuration}

| Field                             | Description                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| Assignment Pending Message        | Sent in the ticket while the member waits for a team member.                              |
| Show claiming button in ticket    | Adds the "Claim ticket" button below the pending message. Not used while the queue is on. |
| Assignment Message                | Sent in the ticket after it was claimed.                                                  |
| Staff Ticket Notification Message | Sent to the notification channel. Only shown if a notification channel is selected.       |

## Common problems {#common-problems}

- **No notification for new tickets:** Check that a notification channel is selected and that the bot can see it and send messages there. With the [ticket queue](/docs/support-bot/general/ticket-queue) on, tickets are handed out through the queue instead.
- **`/ticket assign` is missing:** Turn on the assign setting above, save and reload your bot.
- **Team members don't see new tickets:** This is expected with "Hide tickets that staff member is not assigned to". They claim from the notification channel.
- **Channel is not renamed:** Discord limits how often a channel can be renamed, so the new name can appear later.

## Related pages {#related}

- [Ticket queue](/docs/support-bot/general/ticket-queue)
- [Ticket topics](/docs/support-bot/ticket-system/ticket-topics)
- [Starter Guide for your team](/docs/support-bot/ticket-system/basics)
