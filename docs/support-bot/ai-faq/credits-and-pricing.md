---
sidebar_position: 7
title: Credits & Pricing
description: How AI FAQ credits work - monthly grants, per-answer costs, indexing costs, top-ups, and out-of-credits behavior.
---

# Credits and pricing

AI FAQ uses your server's **AI credits** every time the bot generates an answer or you save a new FAQ entry. This page covers what each thing costs, how your monthly grant works, and what to do when credits run out.

## Monthly free grant {#monthly-grant}

Every plan includes a monthly grant of AI credits, the free Starter plan too. On the **25th of each month** your balance is topped up to your plan's amount. If you already have that much or more, nothing is added, so grants do not pile up from month to month. Credits you have are never taken away by the refill.

| Plan                  | Balance after the refill |
| --------------------- | ------------------------ |
| Our Starter plan      | 25                       |
| Our Pro plan          | 250                      |
| Our Unlimited plan    | 300                      |
| Our Professional plan | 600                      |

If you regularly run out before the monthly refill, you can buy more on the [**Pricing**](https://scnx.app/glink?page=pricing) page in your dashboard.

## What each answer costs {#per-answer}

Every AI answer charges a small amount of credits. The exact cost depends on what the AI actually had to do:

- **A rejected message** costs **1 credit**. This happens when the AI refused to answer (e.g. abusive content) or the message was too short to be a question.
- **Small talk or off-topic chatter** costs **3 credits**. This happens when the AI handled a quick "thanks" or "hi" without needing to search your FAQ.
- **A real FAQ answer** costs **15 credits**. This is the most common case: the AI searched your FAQ entries, found the right one(s), and wrote an answer based on them.

### AI provider {#provider}

Choosing a different AI provider is paused for now. Every server uses the default provider and pays the rates above. The **Settings → Status** panel on the AI FAQ page shows how many answers your current balance will buy you.

## What FAQ entries cost to save {#indexing}

When you save a new or edited FAQ entry, the bot splits it into searchable chunks so the AI can find the right one later. Each chunk costs **1 credit** to index.

- For typical English prose, a chunk works out to roughly 2,000 characters - so a 4,000-character entry costs about 2 credits to save, and a 20,000-character entry around 10 credits. Code-heavy content tends to chunk smaller, so it can be a little higher per character.
- The entry editor shows the exact chunk count and credit cost live as you type, so you can see what it'll cost before you click save.
- **Editing just the title, or archiving/unarchiving an entry, is free.** Only changes to the answer text trigger the recharge.
- Re-saving without changing the answer is also free.
- Archived entries don't cost anything to keep around.

See [Writing FAQ entries](/docs/support-bot/ai-faq/faq-entries#indexing-cost) for the same thing in context of the editor.

## Realistic monthly spend {#scenarios}

Three rough sketches of what a month looks like at different volumes. Real numbers depend on the mix of question types (rejected vs. small talk vs. real search).

### Quiet help channel, mostly small talk

A small community where the AI sees around 30 questions a month, most of which are short chatter or "thanks" rather than real FAQ lookups.

- ~20 small-talk interactions × 3 credits = 60 credits
- ~10 real FAQ answers × 15 credits = 150 credits
- **Total: roughly 200 credits / month**

Covered by the monthly grant of our Pro or Unlimited plan.

### Active support server

A busy support server where the AI handles ~150 questions a month, mostly real FAQ lookups via the channel auto-answer.

- ~30 small-talk × 3 credits = 90 credits
- ~120 real FAQ answers × 15 credits = 1,800 credits
- **Total: roughly 1,900 credits / month**

Well above any plan's monthly grant - you'll be topping up regularly. If you're consistently here, you can ask us about a [custom Enterprise plan](/docs/support-bot/ai-faq/enterprise-and-docs-sync#when).

### High-traffic server

A larger server with ~500 questions a month, mostly real FAQ lookups.

- ~100 small-talk × 3 credits = 300 credits
- ~400 real FAQ answers × 15 credits = 6,000 credits
- **Total: roughly 6,300 credits / month**

Well beyond plan grants. Top up regularly, or ask us about a [custom Enterprise plan](/docs/support-bot/ai-faq/enterprise-and-docs-sync#when).

## Topping up credits {#top-ups}

Credit top-ups are available on the **Pricing** page in your SCNX dashboard. Bought credits are added to your balance and stay until you use them. As long as your balance is at or above your plan's amount, the monthly refill adds nothing.

## When credits run out {#out-of-credits-behavior}

When your server's balance hits zero, the AI can't answer anything until the balance is refilled. You control what members see in channels during that time under **Settings → Fallback behavior → When credits run out**:

- **Tell members the server is out of AI credits** (recommended, default) - the bot posts a short note that the server is out of AI credits and asks staff to top up.
- **Offer to open a ticket instead** - the bot posts a note that the server is out of AI credits and suggests opening a ticket. The note has no button, so make sure members know where your ticket panel is.
- **Stay silent (do nothing)** - the bot says nothing at all. Members might think the bot is broken. Only use this if you actively monitor your balance.

This setting does not affect the [pre-ticket gatekeeper](/docs/support-bot/ai-faq/pre-ticket-gatekeeper): without credits, the ticket simply opens.

## Cutting credit spend {#reducing-spend}

If you're going through credits faster than you'd like, the biggest knobs are on the channel auto-answer side - the AI runs much more often there than in the gatekeeper:

- **Raise the Cooldown** so one member can't trigger answer after answer in quick succession. See [channel auto-answer filters](/docs/support-bot/ai-faq/channel-mode#filters).
- **Raise the Minimum question length** so short chatter is skipped.
- **Add more prefixes to ignore** to skip command-style messages from other bots.
- **Disable channel auto-answer on noisy channels** - leaving the pre-ticket gatekeeper running on its own is usually much cheaper, because it only fires when someone is actually opening a ticket.
- **Archive outdated FAQ entries** so they don't take up space in the AI's search.

:::info Where to check your usage
The **Settings → Status** panel on the AI FAQ page shows your current balance and roughly how many answers it'll buy you. The [Insights](/docs/support-bot/ai-faq/insights) page shows how many answers have actually been generated and where they went.
:::
