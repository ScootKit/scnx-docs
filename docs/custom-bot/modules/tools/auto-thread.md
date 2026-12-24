---
title: "Automatic Thread-Creation: channels and settings"
sidebar_label: "Automatic Thread-Creation"
description: "Covers the channels, thread name and archive duration settings for automatic threads below messages, the needed permissions and troubleshooting checks."
---

# Automatic Thread-Creation

Automatically creates a thread under each message that gets posted in a selected channel

<ModuleOverview moduleName="auto-thread" />

## When is it useful? {#use-case}

In a `#showcase` or `#clips` channel, comments bury the posts. With Auto-Thread every post gets its own comment thread.

## Features {#features}

- Automatically create a thread below message sent in configured channels.
- Customize the name of the thread and its default archive duration.

## Setup {#setup}

1. Make sure that your bot has the "View Channel" and "Create Public Threads" permissions in every channel you want to use
   for this feature.
2. [Configure](#configuration) in which channels threads should get created automatically.
3. Reload your configuration to apply changes.

## Usage {#usage}

After [setting up](#setup) the module, the bot will automatically create a thread below every message sent in the
configured channels - no additional action is required. This includes messages sent by other bots. System messages
(like pins or join notices) and replies to slash commands don't get a thread.

## Configuration {#configuration}

In this configuration file you can configure in which channels the module should automatically create threads in.
Open [this file in your Dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-thread|config).

| Field            | Description                                                                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Channels         | If a message is sent in a channel configured here, the bot creates a thread below this message.                                                        |
| Thread Name      | The name every new thread gets (default: `Comments`). Placeholders are not replaced. Discord allows up to 100 characters.                              |
| Archive Duration | Inactivity after which Discord archives the thread: 60, 1440, 4320 or 10080 minutes (1 hour, 1 day, 3 days, 1 week). `MAX` (the default) means 1 week. |

## Example setup {#example}

A tidy showcase channel:

| Setting          | Value           |
| ---------------- | --------------- |
| Channels         | `#showcase`     |
| Thread Name      | `Comments`      |
| Archive Duration | `4320` (3 days) |

Combine it with slowmode or channel permissions in Discord if you want members to chat only inside the threads.

## What can it not do? {#limits}

- The thread name is the same for every message. It cannot contain the author's name or the message text.
- It does not filter by content, so text-only messages get a thread too.
- Messages that were posted before you set up the channel get no thread.

## Troubleshooting {#troubleshooting}

If the bot isn't creating threads automatically, please make sure that

- the channel you are sending messages in is added to the [configuration](#configuration).
- the [configured](#configuration) thread name is less than 100 characters long.
- the bot has the "View Channel" and "Create Public Threads" permissions in the channel.
- no thread was previously created below the message.
