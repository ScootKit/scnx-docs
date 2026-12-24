---
title: "Auto delete messages in Discord channels"
sidebar_label: "Auto-Delete"
description: "Let your bot delete messages in text channels and voice channel chats after a set time. Also: how to delete your own messages or a DM yourself."
---

# Auto-Delete

**Deleting your own message:** hover over it (on mobile: press and hold) and choose "Delete Message". In a DM you can
remove only your own messages, not the other person's, and closing the DM just hides it from your list.

The Auto-Delete module is for server channels: it deletes messages there after a time you set. It does not work in DMs.

<ModuleOverview moduleName="auto-delete" />

## Features {#features}

- Automatically delete messages in channels after a specified time
  - Optionally, always keep a certain number of messages in a channel
  - No deletion of pinned messages
- Automatically delete messages from a voice-channel after every member left
  - Optionally, add a delay before message deletion

## When is it useful? {#use-case}

Your `#looking-for-group` channel fills with requests that are stale after an hour, or the text chat of a voice channel
keeps links from last week. Auto-Delete removes them without anyone having to clean up.

## Setup {#setup}

1. Make sure that your bot has "Manage messages", "View channel", "View message history" permissions on the channel you
   want to enable this feature on.
2. To set up automatic deletion of messages, open
   the [Text channels](https://scnx.app/glink?page=bot/configuration?file=auto-delete%7Cchannels) configuration file and
   1. Click on "Add new Config-Element".
   2. Select the channel this configuration element should apply to.
   3. Configure the element as described [here](#config-channels).
   4. Reload your bot to apply changes.
3. To set up automatic deletion of messages in Voice channels after every user has left the channel, open
   the [Voice channels](https://scnx.app/glink?page=bot/configuration?file=auto-delete%7Cvoice-channels) configuration
   file and
   1. Click on "Add new Config-Element".
   2. Select the channel this configuration element should apply to.
   3. Configure the element as described [here](#config-voice-channels).
   4. Reload your bot to apply changes.

## Usage {#usage}

Once configured, the bot works in the background. To protect a message in a text channel from being deleted, pin it.

:::caution
The bot also cleans up when it starts and after every configuration reload. In configured text channels it then deletes
recent messages right away, without waiting for the timeout. Pinned messages and the number of messages you chose to
keep stay. In configured voice channels it deletes recent messages if nobody is connected, **including pinned ones**.
:::

## What are the limits of auto delete? {#limits}

- Messages older than 14 days cannot be deleted by this module, because Discord does not allow bulk deletion for them.
- Each cleanup looks at recent messages only (about the last 50 to 100). It is not a tool to empty an old channel. To
  clear a channel completely, recreate it in Discord, or use `/moderate clear` from the
  [Moderation module](/docs/custom-bot/modules/moderation/) for recent messages.
- You cannot limit deletion to certain members, roles, words or attachments. For rules about content, use the automod of
  the [Moderation module](/docs/custom-bot/modules/moderation/).
- Messages that other modules keep in the channel, such as sticky or live messages, are not deleted.

## Example: a clean looking-for-group channel {#example}

| Setting                    | Value                |
| -------------------------- | -------------------- |
| Channel                    | `#looking-for-group` |
| Timeout                    | `60`                 |
| Amount of messages to keep | `5`                  |

Requests older than an hour disappear, but the five newest stay, so the channel never looks empty. Put your rules in a
pinned message, it is kept too. If you want deleted text to stay reviewable for your team, enable
[logging](/docs/custom-bot/modules/administration/logging).

## Configuration {#configuration}

### Text channels {#config-channels}

This configuration file allows specifying from which channels messages should get deleted automatically from. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-delete%7Cchannels).

| Configuration-Option       | Description                                                                                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel                    | The text or announcement channel this element applies to.                                                                                                                                                      |
| Timeout                    | This is the amount of time (in minutes) after which messages sent to this channel should get deleted automatically. To accommodate slow devices (and slow readers), we suggest setting this above two minutes. |
| Amount of messages to keep | This number of the newest messages stays in the channel. Once more are sent, the bot deletes the oldest ones after the timeout. `0` (default) keeps none. Use a number below 50.                               |

### Voice-Channels {#config-voice-channels}

This configuration file allows
specifying from which channels messages should get deleted automatically
from once all users have left the voice-channel.
Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-delete%7Cvoice-channels).

| Configuration-Option | Description                                                                                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Channel              | The voice channel this element applies to. If the channel is also set up under text channels, only the voice channel setting is used.                                                |
| Timeout              | Delay in minutes between the last user leaving and the deletion, `0` deletes immediately. The messages present at that moment are deleted, even if someone rejoins during the delay. |

## Troubleshooting {#troubleshooting}

If automatic deletion isn't performed, please check the following:

- Your bot needs "View channel", "Manage messages", "View message history" on channels that auto deletion should get
  performed on.
- Please make sure "Amount of messages to keep" is below 50.
- Please make sure the message is younger than 14 days.
- Please make sure the message you want to be deleted isn't pinned.

**Why did the bot delete messages right after a restart or after saving the settings?** It cleans up configured channels
on every start and reload, without waiting for the timeout. Pin what has to stay in text channels.

**Why is nothing deleted although "Amount of messages to keep" is set?** Nothing happens until there are more messages
than that number and a new message has been in the channel for the timeout.
