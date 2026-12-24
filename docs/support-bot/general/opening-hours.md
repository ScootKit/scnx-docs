---
sidebar_position: 2
title: "Support Bot opening hours: days and holidays"
description: Create and manage opening hours for your support, and plan public holidays and closures in the calendar.
sidebar_label: "Opening hours"
---

# Opening hours

## Features {#features}

- Tell members when your team is away, and decide per support system what happens then.
- Set your own opening hours for each day - multiple time ranges per weekday are also possible.
- Plan public holidays, vacations and other closures in the [Calendar](/docs/support-bot/general/calendar).

## Setup {#setup}

- Open the [Opening Hours](https://scnx.app/glink?page=support-system/opening-hours) page in your dashboard.
- [Configure](#configuration) the available options, save and reload the bot.

## Configuration {#configuration}

| Field                        | Description                                                                                                                                                                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enable Opening-Hours?        | Switches opening hours on for your support bot.                                                                                                                                                                                                             |
| Weekly Schedule              | Your opening times for each weekday, in the **Global Opening Hours** section. A day can have several time ranges.                                                                                                                                           |
| Completely close on holidays | Treats public holidays as closed. Pick the **Holiday Country**, and the region where your country has one.                                                                                                                                                  |
| Currently closed message     | In the **When We're Closed** section. Members get this message when they contact support while you are closed.                                                                                                                                              |
| While support is closed      | _Modmail only._ **Keep accepting tickets** (default): members get the closed message, but their ticket is still opened. **Process nothing**: no new tickets, messages in open tickets are not passed on and your team cannot reply either.                  |
| Per-System Overrides         | Gives Modmail, the Ticket System, Voice Support or Forum Support its own weekly schedule. An enabled override replaces the global hours for that system. Only one override per system can be active. Overrides need global opening hours to be switched on. |

:::info
You can manage public holidays, vacations and other closures in the [Calendar](/docs/support-bot/general/calendar). If you added custom holidays before, they keep working and can be [converted to calendar entries](/docs/support-bot/general/calendar#migration).
:::

## What happens while support is closed? {#while-closed}

| Support system | While closed                                                                                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modmail        | Members get the closed message. The ticket is still opened, unless **While support is closed** is set to **Process nothing**.                                                             |
| Ticket System  | Members get the closed message and no ticket is opened.                                                                                                                                   |
| Voice Support  | Only follows opening hours if **Use opening hours instead of staff presence** is on, see [Voice Support](/docs/support-bot/voice-support/configuration#main-configuration-configuration). |
| Forum Support  | Members can still post. With **Send closed-hours notice** on, the bot tells the author in the new thread, see [Forum Support](/docs/support-bot/forum-support/configuration#main).        |

There is no "Modmail only" counterpart for the Ticket System: if it should accept tickets at night, give it its own schedule under **Per-System Overrides** with longer hours.

## Which time zone do opening hours use? {#timezone}

Opening hours use the bot's time zone, not yours in the browser and not the member's. Set it with **Timezone of your bot** in the [Bot Configuration](/docs/support-bot/general/bot-configuration). The `%openingHours%` placeholder shows the hours converted to each member's local time.

## Example: weekdays in the afternoon and evening {#example}

1. Turn on **Enable Opening-Hours?**.
2. In the **Weekly Schedule**, enter `14:00-22:00` for Monday to Friday and `12:00-18:00` for Saturday. Leave Sunday empty, so it counts as closed.
3. Turn on **Completely close on holidays** and pick your country.
4. In the closed message, tell members when you are back, for example with `%openingHours%`.
5. Save and reload your bot.

A time range cannot run past midnight. If you are open from 20:00 to 02:00, enter `20:00-23:59` on the first day and `00:00-02:00` on the next.

## Why does the bot say support is closed although we are open? {#wrongly-closed}

- The bot's [time zone](#timezone) is not the one you expect.
- Today is a public holiday and **Completely close on holidays** is on.
- A [Calendar](/docs/support-bot/general/calendar) entry closes support or replaces the hours.
- A system override with different hours is active for this support system.
- A time range runs past midnight, which never matches.
