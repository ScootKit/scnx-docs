---
title: "Support team workflow: claim, queue, feedback"
sidebar_label: "Support team workflow"
description: "A setup recipe for teams that answer many tickets: claiming, the ticket queue, estimated wait times, reminders, automatic closing and ratings."
---

# Support team workflow

For servers where several people answer tickets and some cases get lost or answered twice. At the end, each ticket has one owner, members see their place in line, forgotten tickets come back to your team, and you get ratings.

## What you need {#requirements}

- A working [Support Bot](/docs/support-bot) with the [Ticket System](/docs/support-bot/ticket-system/intro) or [Modmail](/docs/support-bot/modmail/intro). The Support Bot needs our Unlimited plan or higher.
- One private text channel for your team, for example `#queue`.

This recipe uses the Ticket System. Modmail has the same settings on its own pages, and its commands start with `/modmail`.

## Set it up {#setup}

### 1. Turn on claiming and the queue {#claiming}

Open [Ticket Claiming](https://scnx.app/glink?page=support-system/ticket-system/claiming):

1. Turn on **Enable Ticket-Claiming?**.
2. Turn on **Enable the ticket queue?** and select `#queue` as the **Queue panel channel**.
3. Save and reload your bot.

An example for a team of five:

| Setting                                  | Value        | Effect                                        |
| ---------------------------------------- | ------------ | --------------------------------------------- |
| Maximum claimed tickets per staff member | 3            | Nobody collects more than they can handle     |
| Show members their queue position        | On           | Members see their position                    |
| Announce new tickets                     | On           | The topic's staff roles are pinged in `#queue` |
| Roles that can skip the queue            | Team lead    | Can pick a specific ticket                    |

Staff can only reply after they claim a ticket. Read [Ticket queue](/docs/support-bot/general/ticket-queue) before you switch, so your team is not surprised.

If you prefer that people pick tickets freely, leave the queue off and set a **Claiming Notification Channel** instead. See [Ticket claiming](/docs/support-bot/ticket-system/claiming).

### 2. Show a wait time {#wait-time}

On the [Estimated Wait Time page](https://scnx.app/glink?page=support-system/estimated-wait-time), turn on **Enable Estimated Wait Time?**. The estimate comes from your closed tickets, so a new server shows none until enough tickets are closed. If you use [opening hours](/docs/support-bot/general/opening-hours), the time until you open again is added.

### 3. Catch forgotten tickets {#reminders}

In the [Ticket System configuration](https://scnx.app/glink?page=support-system/ticket-system/configuration), set up [ticket reminders](/docs/support-bot/ticket-system/configuration#ticket-reminders) and [automatic closing](/docs/support-bot/ticket-system/configuration#auto-close-tickets). Example values:

| Field                                                   | Value    |
| -------------------------------------- | -------- |
| Last staff member reminder after                        | 12 hours |
| Remind staff about unassigned tickets after             | 4 hours  |
| Notification-Timeframe                                  | 48 hours |
| Timeframe for automatically closing tickets             | 72 hours |

Choose a **Reminder channel** and turn on **Remind last (or assigned) staff member?**, **Re-Ping if ticket has not received any staff reply yet**, **Send inactivity notification?** and **Automatically close inactive tickets**. With opening hours enabled, turn on **Push reminders inside open hours?** so reminders wait until you are open. For long cases, your team uses `/ticket hold`, which pauses automatic closing.

### 4. Ask for a rating {#feedback}

On [Support Feedback](https://scnx.app/glink?page=support-system/ticket-system/support-feedback), turn on **Enable Support-Feedback**. Members get a direct message with 1 to 5 stars after the ticket closes. Add at most two questions, such as "What could we do better?". With **Anonymize Feedback**, responses reach your channel only in packs of ten.

### 5. Brief your team {#brief}

Send your team the [starter guide](/docs/support-bot/ticket-system/basics) and agree on these rules:

- Click **Claim next** or run `/ticket queue next`.
- Handing a case to another team: `/ticket transfer`. Need a second opinion: `/ticket assistance`.
- A case that waits for a third party: `/ticket hold`.
- Close with a reason, if you turned on **Allow a reason when closing a ticket?**.

## Common questions {#questions}

**Can I switch the queue off again later?** Yes, with the same toggle on the Ticket Claiming page. The `/ticket queue` commands only exist while the queue is on.

**Who can pick a specific ticket?** Roles that can skip the queue, and members with **Administrator**.

## Test it with a second account {#test}

1. Open two tickets with accounts that are not staff. Each member should see a position.
2. With a staff account that has no skip role, click **Claim next**. You should get the older ticket first.
3. Claim until you reach your limit. The next claim is refused.
4. Close a ticket and check that the other member moves up.
5. Check that the rating request arrives by direct message.

## What usually goes wrong {#problems}

**Staff cannot write in a new ticket.** With the queue, they have to claim it first. Members of a role that can skip the queue can claim it directly.

**Nothing is posted in `#queue`.** The bot needs access to that channel. Check the channel you selected, save and reload.

**No wait time is shown.** There are not enough closed tickets in the lookback period, or the topic has estimates turned off.

**A member got no rating request.** Their direct messages from server members are closed, or the ticket was closed silently.

## What to add next {#next}

- A second level for hard cases: [escalation](/docs/use-cases/product-support#escalation).
- Watch response times on the [Analytics](/docs/support-bot/general/analytics) page.
- For talking instead of typing, add [Voice Support](/docs/support-bot/voice-support/intro) to the same Support Bot.

## Related pages {#related}

- [Ticket topics](/docs/support-bot/ticket-system/ticket-topics)
- [Feedback in the dashboard](/docs/support-bot/general/feedback)
- [Feature comparison](/docs/support-bot/feature-comparison)
