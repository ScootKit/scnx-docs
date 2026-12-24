---
title: "What is a ghost ping? Discord ghost ping detection"
sidebar_label: "Anti-Ghostping"
description: "A ghost ping is a mention in a Discord message that gets deleted: you get the notification but find no message. How the Anti-Ghostping module catches it."
---

# Anti-Ghostping

**A ghost ping is a mention in a Discord message that is deleted shortly after it was sent.** You get the notification or
see the red badge, but when you open the channel there is no message. The Anti-Ghostping module of your SCNX bot notices
this and posts who pinged whom and what the message said.

<ModuleOverview moduleName="anti-ghostping" />

## Features {#features}

- Posts a message in the same channel with the author, the pinged members and the deleted text.
- Can wait for replacement bots, so that a bot which reposts messages does not count as a ghost ping.
- Channels and categories can be [excluded](#configuration).

## What does the module catch, and what not? {#catches}

| Situation                                                             | Reported?                                         |
| --------------------------------------------------------------------- | ------------------------------------------------- |
| A member pings another member and deletes the message within a minute | Yes                                               |
| A reply that pings the other person is deleted within a minute        | Yes                                               |
| A staff member or another bot deletes such a message within a minute  | Yes, unless "Wait for Bot-Messages" suppresses it |
| The message is deleted more than a minute after it was sent           | No                                                |
| A role ping, `@everyone` or `@here` is deleted                        | No, only pings of individual members count        |
| The message is edited to remove the ping, but not deleted             | No                                                |
| Several messages are removed at once, for example by a purge          | No                                                |
| The bot was restarted between the message and its deletion            | No                                                |
| A bot sent the message, or the ping targets a bot or the author       | No                                                |
| Ghost pings in direct messages                                        | No, the module only works on your server          |

The module cannot tell who deleted a message, and it does not punish anyone. To act on repeat offenders, use the warns
and mutes of the [Moderation module](/docs/custom-bot/modules/moderation/). To protect certain members from being pinged
at all, use [Ping Protection](/docs/custom-bot/modules/moderation/ping-protection).

## Setup {#setup}

1. Make sure the bot has the "View Channel" and "Send Messages" permissions in all channels in which ghost pings should be
   detected.
2. Enable the module - your bot should now be able to detect ghost pings.
3. Optionally, you can [configure](#configuration) the detection message, disable detection for specific channels or
   toggle replacement bot delays.

## Usage {#usage}

When a module detects a ghost-ping in a channel, it will send a message in the channel informing the receiver about the
original author and content of the message.

If the "Wait for Bot-Messages" [configuration option](#configuration) is enabled, the bot will wait about two seconds
after a
ghost ping occurs. If a bot or webhook sends a message in this period of time, ghost ping detection will be disabled for
this message and no detection message will be sent. This is useful for other bots that replace original messages with
messages sent by webhooks.

## Configuration {#configuration}

You can configure a few aspects of this module, including customizing the detection message, in
the [configuration](https://scnx.app/glink?page=bot/configuration?query=anti%26file=anti-ghostping|config).

| Field                 | Description                                                                                                                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wait for Bot-Messages | If enabled (default), the bot waits about two seconds after such a deletion. If another bot or webhook sends a message in the channel in that time, no ghost ping is reported. See [usage](#usage). |
| Ignored Channels      | The bot will not try to detect any ghost pings sent in channels and categories configured here.                                                                                                     |
| Ghostping-Message     | The bot sends this message in the channel of the ghost ping. Placeholders: `%mentions%`, `%authorMention%`, `%msgContent%`.                                                                         |

## Example: a ghost ping notice for a community server {#example}

A member pings a moderator in your general chat, deletes the message a few seconds later and claims nothing happened.
With these settings, the channel shows what was written:

| Field                 | Value                                                                            |
| --------------------- | -------------------------------------------------------------------------------- |
| Wait for Bot-Messages | Disabled, if you use no bot that reposts messages                                |
| Ignored Channels      | Your counting and bot command channels                                           |
| Ghostping-Message     | `%mentions%: %authorMention% pinged you and deleted the message: "%msgContent%"` |

## Troubleshooting {#troubleshooting}

**Why was a ghost ping not reported?**

- Make sure the bot has the "View Channel" and "Send Messages" permissions in the channel.
- With "Wait for Bot-Messages" enabled, any bot message in the channel within two seconds after the deletion, for
  example from a welcome or level bot, suppresses the notice. Disable the option if you do not need it.
- Make sure the deleted message matches the requirements for ghost ping:
  - The message needs to contain pings of other server members. Please note that not all @mentions are pings (@silent
    messages, for example).
  - The message needs to be deleted within a minute after the message got sent.
  - The author must not be a bot, and pings of bots or of the author don't count.
  - Make sure the message was not sent in an [ignored channel](#configuration).
- Please note that deletions performed by staff members might also count as ghost pings, as the bot can't detect who
  deleted the message.

:::info Looking for something else?
If you want to log the content of all messages, please use the [advanced logging](/docs/custom-bot/modules/administration/logging) module.
:::
