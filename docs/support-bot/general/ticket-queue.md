---
sidebar_position: 2.6
title: "Ticket queue: hand out Discord tickets in order"
sidebar_label: "Ticket Queue"
description: Put new tickets in a queue, let your staff claim the next one with a single click and show members their position and wait time.
---

# Ticket Queue

With the ticket queue, your staff always claim the next ticket in line instead of choosing one themselves. This way, older tickets are answered first, and members can see how long they still have to wait.

The queue is available for [Modmail](/docs/support-bot/modmail/intro) and the [Ticket System](/docs/support-bot/ticket-system/intro). You enable it separately for each system.

## Features {#features}

- Show all waiting tickets in one channel for your staff.
- Claim the next ticket with one click.
- Show members their position in the queue and their estimated wait time.
- Prioritize certain roles or topics.
- Limit how many tickets a staff member can claim at the same time.

## Setup {#setup}

1. Create a text channel that only your staff can see.
2. Open the claiming page of your support system in the dashboard: [Modmail](https://scnx.app/glink?page=support-system/modmail/claiming) or [Ticket System](https://scnx.app/glink?page=support-system/ticket-system/claiming).
3. Turn on **Enable Ticket-Claiming?**. The queue only works with ticket claiming.
4. Turn on **Enable the ticket queue?** and choose your channel as the **Queue panel channel**.
5. Save your changes.

Tickets that are already open and have not been claimed are added to the queue automatically.

![Settings of the ticket queue in the dashboard](@site/docs/assets/support-bot/queue-settings-en.png)

## How the queue works {#how-it-works}

1. A member opens a ticket. The bot adds it to the queue, announces it in the panel channel and tells the member their position.
2. A staff member clicks **Claim next** in the panel. The bot assigns the first ticket in the queue whose topic this staff member has access to.
3. The bot tells the member who will help them, and the other tickets move up.

Staff can read waiting tickets, but they can only reply after claiming them. If you hide tickets that are not assigned to a staff member, they can only access waiting tickets through the panel.

### Order of tickets {#order}

- Tickets with priority come first. Among tickets with the same priority, the oldest one comes first.
- If a staff member releases a ticket, it returns to its original position. The bot doesn't offer it to the same staff member again for 10 minutes.
- Tickets on hold keep their position, but they can't be claimed until they are resumed.
- Reopened Modmail tickets are added to the end of the queue.

## Queue panel {#panel}

The panel lists the waiting tickets with their position, topic, member and waiting time. Priority tickets are marked with a star. The bot keeps the panel up to date.

| Button     | What it does                                 |
| ---------- | -------------------------------------------- |
| Claim next | Assigns the next available ticket to you.    |
| My tickets | Shows you the open tickets you have claimed. |

## Commands {#commands}

| Command                                     | Description                                  |
| ------------------------------------------- | -------------------------------------------- |
| `/ticket queue next`, `/modmail queue next` | Claims the next ticket, like **Claim next**. |
| `/ticket queue view`, `/modmail queue view` | Shows the waiting tickets you can claim.     |

The commands are only available while the queue is enabled for the support system.

## Settings {#settings}

| Setting                                  | Description                                                                                                                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Queue panel channel                      | The channel for the panel and the announcements of new tickets. Only your staff should have access to it.                                                                                         |
| Roles that can skip the queue            | Members with one of these roles can claim any ticket directly. Members with the **Administrator** permission can always do this. Everyone else has to use **Claim next**.                         |
| Priority roles                           | Tickets from members with one of these roles are placed ahead of other tickets.                                                                                                                   |
| Maximum claimed tickets per staff member | Staff members with this many open tickets can't use **Claim next** until they close or release one. Enter 0 for no limit.                                                                         |
| Tickets listed in the panel              | The number of tickets shown in the panel, from 1 to 25. If more tickets are waiting, the panel shows how many there are.                                                                          |
| Announce new tickets                     | The bot announces each new ticket in the panel channel and pings the staff roles of its topic.                                                                                                    |
| Show members their queue position        | Members receive a message with their position and estimated wait time. In the Ticket System it is sent in the ticket channel, in Modmail as a direct message. The bot updates it while they wait. |

To prioritize an entire topic, turn on **Priority in queue** in the settings of the topic.

:::note
The estimated wait time is only shown if [estimated wait times](/docs/support-bot/general/estimated-wait-time) are enabled.
:::

## Messages {#messages}

| Message                | When it is used                                                            |
| ---------------------- | -------------------------------------------------------------------------- |
| Queue position message | When a ticket is added to the queue. It is updated while the member waits. |
| Ticket claimed message | Replaces the position message when a staff member claims the ticket.       |
| Ticket on hold message | Replaces the position message while the ticket is on hold.                 |

You can use these placeholders in the queue position message:

| Placeholder                  | Description                                     |
| ---------------------------- | ----------------------------------------------- |
| `%position%`                 | The position of the ticket in the queue.        |
| `%estimatedWaitTime%`        | The estimated wait time, for example `~45 min`. |
| `%estimatedWaitTimeMinutes%` | The estimated wait time in minutes.             |

Put the estimated wait time on a separate line. The bot removes this line if no estimate is available.

## Statistics {#statistics}

On the [Analytics](/docs/support-bot/general/analytics) page, you can see how many tickets are waiting, how long tickets waited on average and how many were claimed through the queue or by skipping it.

## Use case {#use-cases}

- [Support team workflow with claiming, queue and feedback](/docs/use-cases/support-team-workflow)
