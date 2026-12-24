---
sidebar_position: 2.5
title: "Support calendar: closures, holidays and notices"
sidebar_label: "Calendar"
description: Plan closures, special opening hours and notices for your Discord support, and let your bot inform your members automatically.
---

# Calendar

Use the calendar to plan when your support is closed, slower than usual or open at different times. Your bot informs your members automatically and applies each entry at the right time.

![Support calendar with active and upcoming entries](@site/docs/assets/support-bot/calendar-overview-en.png)

## Features {#features}

- Plan vacations, closures, special opening hours and notices for [Modmail](/docs/support-bot/modmail/intro), the Ticket System, Voice Support and Forum Support in one place.
- Close an entire support system or only selected topics. For example, you can close the "Billing" topic while all other topics stay open.
- Create entries for a single period, or repeat them every year or every week.
- Show your members when you are back and how much longer replies will take.
- Announce entries in a channel or in open tickets.
- Close support on public holidays in your country or region.

## Setup {#setup}

1. Open the [Calendar](https://scnx.app/glink?page=support-system/calendar) page in your dashboard.
2. Click a day in the month view, or drag across several days. You can also click **Add entry**.
3. Enter a name, choose [what should happen](#modes) and select the support systems the entry applies to.
4. Click **Add to calendar**, then save your changes on the calendar page.

:::info
If the page asks you to update your bot, update and restart it first. Your existing holidays keep working until then.
:::

## Entry types {#modes}

| Type                 | What happens                                                                                                                                                                  |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Closed               | Members can't open tickets and are told when support reopens. You can close an entire system or only selected topics.                                                         |
| Reduced availability | Support stays open, but members are told that replies take longer. The extra reply time is added to the [estimated wait time](/docs/support-bot/general/estimated-wait-time). |
| Custom hours         | Support has different [opening hours](/docs/support-bot/general/opening-hours) during this period. Custom hours always apply to entire days and entire systems.               |
| Notice               | Members see a message. Support stays open as usual.                                                                                                                           |

You can also mark an entry as **Important**. If several entries apply at the same time, important ones are shown first.

:::note
Custom hours only work while [opening hours](/docs/support-bot/general/opening-hours) are enabled. All other types work without them.
:::

## Example {#example}

Your billing team is on vacation from August 1 to August 14. During this time, replies to all other topics take longer. You need two entries:

1. **Billing team on vacation:** Choose **Closed** and set the first day to August 1 and the last day to August 14. Under **Applies to**, select your support system, choose **Specific topics** and select "Billing". Enter "Our billing team is on vacation" as the reason.
2. **Slower replies:** Choose **Reduced availability**, use the same dates and enter an extra reply time of one day. Under **Applies to**, choose **Entire system**.

Until August 14, the "Billing" topic is marked as closed. Members who select it are told when it reopens. When they open a ticket in another topic, they see your message about reduced availability and a longer estimated wait time.

## Edit entries {#calendar-page}

The month view shows all entries and public holidays. Next to it, you can find a list of active and upcoming entries. You can turn each entry on or off, edit it, duplicate it or delete it there.

Your bot only uses your changes after you save them on the calendar page.

## Entry settings {#editor}

| Section       | Settings                                                                                                         |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Basics        | The name, an optional reason, the [type](#modes) and the priority. Your members can see the name and the reason. |
| When          | The dates and times of the entry, and whether it [repeats](#recurrence).                                         |
| Applies to    | The [support systems and topics](#scope) the entry applies to.                                                   |
| Settings      | For reduced availability, the extra reply time. For custom hours, the opening hours during this period.          |
| Message       | The [default message](#messages) or a custom message for this entry.                                             |
| Announcements | [Where and when](#announcements) the bot posts the message.                                                      |

![Editor for a calendar entry](@site/docs/assets/support-bot/calendar-editor-en.png)

## Dates and repetition {#recurrence}

All times are in your bot's timezone. Daylight saving time is taken into account automatically.

| Repeats    | How it works                                                                                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Once       | Choose the first and last day. Both days are included. Turn off **All day** to choose a start and end time instead. With **No end date**, the entry stays active until you change or disable it. |
| Every year | Choose the first and last day. The period can continue into the next year, for example from December 24 to January 2. You can limit the entry to certain years.                                  |
| Every week | Choose the weekdays, and optionally a start and end time. An entry can't continue past midnight. You can limit the entry to a certain period.                                                    |

:::note
Custom hours can't be repeated every week. To change your weekly schedule, edit your [opening hours](/docs/support-bot/general/opening-hours) instead.
:::

## Support systems and topics {#scope}

Under **Applies to**, select the support systems for the entry. Only systems you have set up are shown. For each system, you can choose between:

- **Entire system:** The entry applies to all topics.
- **Specific topics:** The entry only applies to the topics you select. This option is not available for Voice Support, because it has no topics, or for custom hours.

If several closures apply at the same time, important ones are shown first, followed by the one that ends last. If several reduced availability entries apply, only the longest extra reply time is used.

## Messages {#messages}

All entries use the default message for their type, unless you choose **Use a custom message**. You can edit the default messages in the calendar settings:

| Message                      | When it is used                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Notice message               | For **Notice** entries.                                                                                           |
| Reduced availability message | For **Reduced availability** entries.                                                                             |
| Closure message              | For **Closed** entries that close an entire system. It replaces your regular message outside opening hours.       |
| Closed topic message         | When a member selects a closed topic.                                                                             |
| Open ticket message          | When a closure starts, in tickets that are already open.                                                          |
| Custom hours message         | When a **Custom hours** entry is announced. New tickets only receive a message if the entry has a custom message. |
| End message                  | In the announcement channel when an entry ends.                                                                   |

You can use these placeholders in all calendar messages:

| Placeholder                                                   | Description                                                                                          |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `%eventName%`                                                 | Name of the entry.                                                                                   |
| `%eventReason%`                                               | Reason for the entry. Empty if you didn't enter one.                                                 |
| `%eventStart%`                                                | Start of the current or next period.                                                                 |
| `%eventEnd%`                                                  | End of the period. For all-day entries, this is the last day. Empty if there is no end date.         |
| `%eventEndRelative%`                                          | End of the period as a relative time, for example "in 3 days". Empty if there is no end date.        |
| `%reopensAt%`                                                 | Date and time when support or the topic reopens, or "later" if there is no end date.                 |
| `%reopensAtPhrase%`                                           | Same as `%reopensAt%`, but with "on" before the date. For example: "We're back `%reopensAtPhrase%`." |
| `%extraDelay%`                                                | Extra reply time, for example "~2 h". Only available for reduced availability.                       |
| `%topic%`                                                     | Name of the topic, if the message is about a topic.                                                  |
| `%openingHours%`                                              | [Opening hours](/docs/support-bot/general/opening-hours) of the support system.                      |
| `%userID%`, `%tag%`, `%username%`, `%avatarUrl%`, `%mention%` | Information about the member who receives the message.                                               |

You can also use all [global placeholders](/docs/support-bot/general/global-placeholders).

## What your members see {#what-members-see}

- **Topic lists:** Closed topics stay in the list and are marked as closed, together with the reason. If a member selects one, they see the closed topic message and no ticket is opened. Your staff can still open tickets for members.
- **Closed support:** Members see the closure message instead of your regular message outside opening hours. Your other settings for closed support still apply. Modmail only sends the message once per ticket.
- **New tickets:** Notices and reduced availability messages are sent after the welcome message. A ticket receives up to three of these messages. You can turn this off for each entry.
- **Wait times:** The estimated wait time includes the extra reply time and the time until a closed topic reopens.
- **Opening hours:** `%openingHours%` shows closures and custom hours.
- **Panels:** Your panels are updated when an entry starts or ends.

## Announcements {#announcements}

You can choose where the bot posts the message of an entry. Only the first option is turned on by default.

| Option                                     | What happens                                                                |
| ------------------------------------------ | --------------------------------------------------------------------------- |
| Show when a member opens a ticket          | The message is sent after the welcome message in new tickets.               |
| Post in open tickets when the entry starts | The message is posted once in every ticket that is already open.            |
| Announce the start                         | The message is posted in your announcement channel when the entry starts.   |
| Announce the end                           | The end message is posted in your announcement channel when the entry ends. |

If your bot is offline when an entry starts or ends, it posts the message as soon as it is back online, as long as less than 24 hours have passed.

## Calendar settings {#settings}

In the calendar settings, you can choose the **Announcement channel** and edit the [default messages](#messages).

## Calendar placeholders {#placeholders}

You can show calendar entries in all customizable messages, for example in your ticket opening message.

| Placeholder                | Description                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `%currentEvents%`          | All entries that are currently active. Shows "No current events." if there are none.                                        |
| `%upcomingEvents%`         | The next 5 entries within 90 days. Shows "No upcoming events." if there are none. Weekly entries can appear more than once. |
| `%event-1%` to `%event-5%` | One entry each, starting with active entries. Empty if there are not enough entries.                                        |

Welcome messages, panels, Forum Support messages and Voice Support queue messages only show entries for their own support system. All other messages show the entries of all systems.

## Public holidays {#public-holidays}

1. Turn on **Close on public holidays** on the calendar page.
2. Choose your **Country** and, if available, your region.
3. If your support is open on a holiday, turn off that day in the list. You can also enter a custom name, which your members see instead of the official one.

With **Show in placeholders**, you decide whether holidays appear in the calendar placeholders and in `/calendar`. New holidays are added automatically. The data is mostly provided by [OpenHolidays](https://www.openholidaysapi.org/en/). For the USA, Canada, the United Kingdom, Australia, New Zealand, Japan, India, Brazil and Mexico, only nationwide holidays are available.

:::info
Your support only closes on public holidays while [opening hours](/docs/support-bot/general/opening-hours) are enabled.
:::

![List of public holidays with a switch and a custom name for each day](@site/docs/assets/support-bot/calendar-holidays-en.png)

## Existing holidays {#migration}

If you added custom holidays before the calendar was introduced, they keep working. When you save the calendar page for the first time, you can convert them to calendar entries. After that, support is closed on these days even if you turn off opening hours or public holidays.

Dates that could not be recognized stay in your old holiday list. The calendar page shows you which ones they are.

## The /calendar command {#calendar-command}

Staff members with the **Manage Messages** permission can use `/calendar` to see all active entries and the next 10 entries within 30 days. Use the `system` option to only show entries for one support system. Only the staff member who used the command can see the reply.

The command is available if opening hours are turned on or at least one calendar entry is enabled. You can turn it off with **Enable /calendar command** on the [Bot configuration](/docs/support-bot/general/bot-configuration) page.
