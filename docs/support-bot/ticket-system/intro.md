---
sidebar_position: 1
title: About the Ticket System
description: A powerful channel-based Discord ticket system with claiming, auto-close, forms, feedback, analytics, and more  - powered by SCNX.
inline_guides: [discord-customer-support-bot]
---

# About the Ticket System

:::info Looking for a starter guide?
For a quick and easy introduction to the ticket system for you and your team members, we recommend our [Starter Guide (Ticket System 101)](/docs/support-bot/ticket-system/basics).
:::

:::tip Running customer support on Discord?
Our guide [How to run customer support on Discord with the Support Bot](https://scnx.xyz/guides/discord-customer-support-bot) walks you through the whole setup.
:::

## How does the ticket system work?

The Ticket System creates a private channel on your Discord server for each support request. Users open tickets via buttons, dropdown menus, or slash commands - and your team responds directly in the ticket channel. Each ticket is isolated, organized, and logged automatically.

## Key features {#key-features}

- **Buttons & dropdown menus**: Let users open tickets from a message in any channel - with buttons or dropdowns.
- **Ticket topics**: Route tickets to the right team, category, and channel based on the selected topic.
- **Ticket claiming**: Assign tickets to specific team members. Lock channels until claimed, hide unclaimed tickets, and more.
- **Forms**: Require users to fill out a form before creating a ticket. Lock the channel until the form is submitted.
- **Per-topic limits**: Set how many tickets a user can have open per topic. Applies while "Only allow one ticket per user in total" is off.
- **Auto-close & reminders**: Automatically close tickets after inactivity, send warnings, and remind team members about unanswered tickets.
- **Support feedback**: Collect star ratings and custom feedback from users after tickets are closed.
- **Opening hours & holidays**: Configure when your team is available. Automatically detect holidays.
- **Analytics**: Track response times, close times, active team members, and more - on the dashboard or with `/analytics`.
- **And much more**: Ticket hold, additional members, statistics channels, AI summaries, estimated wait times, and maintenance mode.

## Getting started {#getting-started}

You need an SCNX account, your server added to SCNX and a running [Support Bot](/docs/support-bot). On your Discord server, create:

- a category for new tickets,
- a role for your team,
- a private log channel,
- a channel where members open tickets.

Then:

1. Open the [configuration](/docs/support-bot/ticket-system/configuration#main-configuration) and turn on "Enable Ticket System features?".
2. Select your ticket category, staff roles and log channel.
3. Add a [ticket opening message](/docs/support-bot/ticket-system/configuration#ticket-open-messages) for your ticket channel. Members click it to open a ticket.
4. Optional: create [ticket topics](/docs/support-bot/ticket-system/ticket-topics) and turn on [claiming](/docs/support-bot/ticket-system/claiming).
5. Save and let the dashboard reload your bot.
6. Open a test ticket, answer it with an account that has the team role and close it with `/ticket close`.
7. Share the [Starter Guide](/docs/support-bot/ticket-system/basics) with your team.

## Common problems {#common-problems}

- **No opening message in the channel:** Check that the message has a channel selected, the bot can write there, and you reloaded the bot after saving.
- **Ticket can't be created:** Check that the ticket category exists, is not full and the bot can manage channels in it.
- **A member is told they already have a ticket:** "Only allow one ticket per user in total" or a topic limit is on. Close the old ticket first.
- **Your team can't see tickets:** Check the staff roles, the topic's role override and the [claiming](/docs/support-bot/ticket-system/claiming#common-problems) settings.

More help is on the [troubleshooting](/docs/support-bot/troubleshooting) page.

## Use case {#use-cases}

- [Product support with tickets, AI answers and opening hours](/docs/use-cases/product-support)
