---
title: "Product support: tickets, AI answers, hours"
sidebar_label: "Product support"
description: "A setup recipe for product or shop support on Discord: ticket topics, order forms, opening hours, AI first answers, escalation and a test run."
---

# Product support on Discord

For servers that answer customers about a product, a shop or an app. At the end, customers open a private ticket by topic, get an AI answer to common questions first, see your opening hours, and your team can hand hard cases to a second level.

## What you need {#requirements}

- The [Support Bot](/docs/support-bot). It is a second Discord application next to your Custom-Bot, and it needs our Unlimited plan or higher.
- Running SCNX for a commercial purpose, such as support for a paid product, needs our Professional plan. See [What counts as commercial usage](/docs/scnx/guilds/faq#commercial-usage).
- [AI credits](/docs/support-bot/ai-faq/credits-and-pricing) if you use AI answers. AI FAQ is in beta.
- A category for tickets, a private log channel and a staff role.

## Set it up {#setup}

### 1. Create the Support Bot and the ticket button {#bot}

Follow [Set up your Support Bot](/docs/support-bot) and choose the **Ticket System**. Set your staff role, the ticket category, the log channel and the channel for the open message, for example `#support`.

The Ticket System opens a private channel per case. If your customers should write to the bot by direct message instead, choose [Modmail](/docs/support-bot/modmail/intro). The [feature comparison](/docs/support-bot/feature-comparison) shows the differences.

### 2. Add ticket topics {#topics}

Open [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics), turn on **Enable Ticket-Topics** and restart your Support Bot. An example for a shop:

| Topic             | Members can open it | Form             | Purpose                        |
| ----------------- | ------------------- | ---------------- | ------------------------------ |
| Order question    | Yes                 | Order number     | Shipping, invoices, returns    |
| Technical problem | Yes                 | Version, steps   | The product does not work      |
| Before you buy    | Yes                 | none             | Questions from new customers   |
| Second level      | No                  | none             | Target for escalated tickets   |

For **Second level**, turn off **Users can open tickets with this topic**. Give it its own staff roles with **Overwrite Staff Roles** if other people handle it.

### 3. Ask for the order number up front {#forms}

Create a [form](/docs/support-bot/general/forms) on the [Forms page](https://scnx.app/glink?page=support-system/forms), for example "Order number" as a required short field. In the topic, turn on **Require form-submission before open** and select the form. Do not ask for passwords or payment details.

![The form editor with the question settings on the left and a preview of the bug report form on the right](@site/docs/assets/support-bot/form-editor-en.png)

### 4. Set your opening hours {#hours}

On the [Opening Hours page](https://scnx.app/glink?page=support-system/opening-hours), turn on **Enable Opening-Hours?**, fill the weekly schedule and write the **Currently closed message**. Say when you answer again, for example "We answer on weekdays from 09:00 to 17:00." Plan holidays in the [calendar](/docs/support-bot/general/calendar).

### 5. Answer common questions with AI {#ai}

1. In [AI FAQ settings](https://scnx.app/glink?page=support-system/ai-faq/settings), turn on **Enable AI FAQ on this server**.
2. Write 5 to 10 [FAQ entries](/docs/support-bot/ai-faq/faq-entries) about the questions you get daily, such as delivery times and returns.
3. Turn on **Try AI before opening a ticket-system ticket**. See [Pre-ticket gatekeeper](/docs/support-bot/ai-faq/pre-ticket-gatekeeper).
4. Check the answers in **Test chat**.

The gatekeeper only runs on tickets with a topic. A customer can always click **I still need help**.

![The FAQ entries page with four entries that are ready, plus the buttons Bulk import and Add entry](@site/docs/assets/support-bot/ai-faq-entries-en.png)

### 6. Set up escalation {#escalation}

In the [Ticket System configuration](https://scnx.app/glink?page=support-system/ticket-system/configuration), turn on **Enable /escalate command?** and set **Default escalation target** to **Second level**. Then reload your bot. Your team runs `/ticket escalate reason:Refund needs approval`, and the ticket moves to that topic. `/ticket assistance` only pings a role and leaves the ticket where it is. Details: [Escalation](/docs/support-bot/general/escalation).

## Test it with a second account {#test}

Use an account without your staff role.

1. Click the button in `#support`. You should see your topics, but not **Second level**.
2. Pick **Order question**, type a question that one of your FAQ entries answers, and check the AI reply.
3. Click **I still need help**. The form appears, then the ticket channel opens.
4. With your staff account, reply and run `/ticket escalate`.
5. Run `/ticket close` and check the log channel.
6. Open one more ticket outside your opening hours and check the closed message.

## What usually goes wrong {#problems}

**The topics do not show up.** Restart your Support Bot after you turn topics on. Each topic needs a name and a description, and **Users can open tickets with this topic** must be on.

**No AI answer appears, the ticket opens directly.** The ticket has no topic, you have no FAQ entry that is ready yet, or your AI credits are used up.

**`/ticket escalate` is missing.** Topics must be on, the command must be enabled and a target must be set. Save and reload the bot.

**A second ticket is refused.** **Only allow one ticket per user in total** is on in the [main configuration](/docs/support-bot/ticket-system/configuration#main-configuration), or the topic has its own [limit](/docs/support-bot/ticket-system/ticket-topics).

More fixes: [Support Bot troubleshooting](/docs/support-bot/troubleshooting).

## What to add next {#next}

- Several people answering? Add [claiming and a queue](/docs/use-cases/support-team-workflow).
- To let your bot look up orders in a shop system, build a flow with Custom Commands, for example with the [Shopify actions](/docs/custom-commands/shopify).

## Related pages {#related}

- [Ticket System configuration](/docs/support-bot/ticket-system/configuration)
- [Starter guide for your team](/docs/support-bot/ticket-system/basics)
- [Analytics](/docs/support-bot/general/analytics)
