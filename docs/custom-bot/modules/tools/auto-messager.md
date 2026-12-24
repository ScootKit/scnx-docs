---
title: "Automatic Messages: hourly, daily and cron"
sidebar_label: "Automatic Messages"
description: "Explains the hourly, daily and cron schedule types for automatic messages, the fields of each configuration file, required permissions and common fixes."
---

# Automatic Messages

Send automatic messages on a schedule - hourly, daily, or using custom cron expressions.

<ModuleOverview moduleName="auto-messager" />

How many automatic messages you can set up in each of the three types depends on your plan, see [plan restrictions](/docs/scnx/guilds/plans#features). These are separate from the [scheduled messages](/docs/custom-bot/login-as-bot#scheduling-limits) you create in Bot Log-In.

## When is it useful? {#use-case}

You want a reminder of your rules in chat every evening, or an event announcement every Friday, without anyone having to think of it.

## Features {#features}

- Send automatic messages on an [hourly](#hourly) basis, with optional hour filtering.
- Send automatic messages on a [daily](#daily) basis, with optional filtering by day of the week or day of the month.
- Schedule messages using [cron expressions](#cronjob) for full control over timing.
- Support for plain text messages and rich embeds.
- Configure multiple automatic messages, each sent to different channels and on different schedules.

## Setup {#setup}

1. [Enable the module](https://scnx.app/glink?page=bot/modules?query=auto-messager) on your server.
2. Depending on your scheduling needs, open the configuration for one of the three schedule types:
   - [Hourly](https://scnx.app/glink?page=bot/configuration?file=auto-messager%7Chourly) - for messages sent every hour or at specific hours.
   - [Daily](https://scnx.app/glink?page=bot/configuration?file=auto-messager%7Cdaily) - for messages sent every day or on specific days of the week/month.
   - [Cronjob](https://scnx.app/glink?page=bot/configuration?file=auto-messager%7Ccronjob) - for advanced scheduling using cron expressions.
3. Create a new configuration element and set the channel, message, and any desired time restrictions.
4. Make sure the bot has the **View Channel**, **Send Messages**, and **Embed Links** permissions in the target channel.

## Usage {#usage}

Once configured, the module runs automatically. Messages are sent based on the configured schedules without any user interaction required.

### Hourly messages {#hourly}

Hourly messages are sent once per hour. You can restrict which hours the message is sent by specifying the allowed hours (0-23). If no hours are specified, the message will be sent every hour. Hourly messages are sent at minute 1 of the hour (for example 14:01).

### Daily messages {#daily}

Daily messages are sent once per day. You can restrict which days the message is sent by specifying allowed week-days (1 = Sunday, 2 = Monday, ..., 7 = Saturday) and/or allowed days of the month (1-31). If no restrictions are set, the message will be sent every day. Daily messages are sent at 06:01.

### Cron messages {#cronjob}

For advanced scheduling, you can use cron expressions. This gives you full control over when messages are sent. The cron expression format follows the standard five-field format: `minute hour day-of-month month day-of-week`. The default expression is `1 6 1-31 * *` (every day at 06:01).

Messages can go out a little later than the scheduled minute (up to about a minute). Times follow the time zone set in your
bot's settings. If the bot is offline at the scheduled time, that message is skipped. How many messages you can create per
schedule type depends on your plan.

## Configuration {#configuration}

### Hourly {#configuration-hourly}

Open this configuration in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-messager%7Chourly).

| Field          | Description                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Channel        | The channel in which the message should be sent.                                                                       |
| Message        | The message content to send. Supports embeds.                                                                          |
| Limit hours to | If one or more hours (0-23) are set, the message will only be sent during those hours. Leave empty to send every hour. |

### Daily {#configuration-daily}

Open this configuration in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-messager%7Cdaily).

| Field              | Description                                                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Channel            | The channel in which the message should be sent.                                                                                         |
| Message            | The message content to send. Supports embeds.                                                                                            |
| Limit Week-Days to | If one or more values are set (1 = Sunday, 7 = Saturday), the message will only be sent on those days of the week.                       |
| Limit days to      | If one or more values are set (1-31), the message is only sent on those days of the month. If week days are set too, both have to match. |

### Cronjob (advanced) {#configuration-cronjob}

Open this configuration in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-messager%7Ccronjob).

| Field      | Description                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------------- |
| Channel    | The channel in which the message should be sent.                                                                  |
| Message    | The message content to send. Supports embeds.                                                                     |
| Expression | A cron expression defining when the message should be sent. Format: `minute hour day-of-month month day-of-week`. |

## Example setup {#example}

A message every Friday at 18:00 in your bot's time zone, set up under Cronjob:

| Setting    | Value                            |
| ---------- | -------------------------------- |
| Channel    | `#announcements`                 |
| Message    | "Game night starts in one hour!" |
| Expression | `0 18 * * 5`                     |

## What can it not do? {#limits}

- The message is fixed text or an embed. It has no placeholders such as member counts.
- It cannot send one-time messages at a date. Use [scheduled messages](/docs/custom-bot/login-as-bot) for that.
- It does not remove the previous message. For a message that stays at the bottom use [Sticky messages](/docs/custom-bot/modules/community/sticky-messages).

## Troubleshooting {#troubleshooting}

- **Messages are not being sent**: Make sure the bot has "View Channel", "Send Messages", and "Embed Links" permissions in the target channel. Also verify that the channel ID in the configuration is correct.
- **Messages are sent at unexpected times**: The bot uses the time zone set in your bot's settings. Double-check your hour, day, or cron expression values. For hourly messages, hours are in 24-hour format (0-23).
- **Cron expression is not working**: Ensure the cron expression follows the standard five-field format. For example, `0 9 * * 1-5` sends a message at 9:00 AM on weekdays.
