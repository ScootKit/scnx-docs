---
title: "Advanced Logging module: log types and settings"
sidebar_label: "Advanced Logging"
description: "Lists the server changes the bot can log, the permissions it needs and every configuration field, including log channels and ignored channels."
---

# Advanced Logging

Let the bot log changes to your server in any channel.

<ModuleOverview moduleName="logging" />

## When is it useful? {#use-case}

A member says their message was deleted for no reason, or a channel permission changed and nobody admits it. The log channels show what happened and, for server changes, who did it.

## Features {#features}

Using the Advanced Logging Module you can easily

- Log channel updates (like channel edits, channel permission changes and more) in any channel you'd like.
- Log role updates (like role edits, permission changes and more) in any channel you'd like. Member role changes (a role being added to or removed from a member) are also logged here, alongside changes to the role itself.
- Log Member-Updates (like nickname changes, member joins and leaves, and more) in any channel you'd like. Leave entries show how long the member was on the server and which roles they had when they left; kicks and bans are excluded to avoid double-logging. Role-add/remove changes are logged in the Role-Updates channel instead.
- Log Message-Updates (like message edits or deletions) in any channel you'd like.
- Log Server-Changes (like changing Server-Settings and more) in any channel you'd like.
- Log Voice-Channel-Updates (like members joining or leaving the channel) in any channel you'd like.
- Log Emoji-Changes (like uploading, renaming or deleting emojis) in any channel you'd like.

## Setup {#setup}

1. Create a channel in which the bot should log changes. Make sure the bot has the "View Channel", "Send Messages" and
   "Embed Links" permissions in this channel.
2. Make sure your bot has the required permissions on your server ("View audit log"). If you want to log
   Message-Updates, the bot needs "View channel" and "View message history" on every channel the bot should document
   changes from.
3. Open the [Advanced logging configuration](https://scnx.app/glink?page=bot/configuration?file=logging%7Cconfig)
   and [configure the module](#configuration).
4. Reload the configuration of your bot to apply changes.

## Usage {#usage}

Once [configured](#configuration), this module will automatically log the configured changes in the specified channels.
There's no additional action needed.

Please bear in mind your administrators might be able to delete (or edit & forge, using
the [Login as Bot](/docs/custom-bot/login-as-bot) functionality) the logged messages. This is not possible with the Discord Audit
Log, so if you want to make sure an action is correct, please review it in the Discord Audit Log. Messages logging
changes will also never be edited automatically, so if you see a "Edited" label on one of the log-messages, its likely
it got changed with the
[Login as Bot](/docs/custom-bot/login-as-bot) feature.

## What exactly gets logged? {#what-is-logged}

Each area of the Advanced Logging module logs these events. Changes that are not listed, such as the user limit of a voice channel or whether a role is shown separately, do not create a log entry. Discord's own Audit Log in your server settings has them.

| Area     | Log entry for                                                                                                                                               |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Messages | Edited text (old and new, with a "Jump to message" button), deleted messages with their attachments, and bulk deletions as one summary                      |
| Members  | Joins (with the age of the account), leaves (with time on the server and roles), kicks, bans, unbans, nickname changes and timeouts                         |
| Roles    | Created and deleted roles, changes to name, color, position or permissions, and roles given to or removed from members                                      |
| Channels | Created and deleted channels, changes to name, type, topic, slowmode or the age restriction, and changed channel permissions                                |
| Voice    | Members joining, leaving or switching voice channels, optionally server mute and deafen                                                                     |
| Server   | Changes to server name, icon, banner, invite background, AFK channel and timeout, system messages channel, default notifications and the boost progress bar |
| Emojis   | Created, renamed and deleted emojis                                                                                                                         |

A bulk deletion, for example by a purge command, creates one entry in the channel for message deletions. It shows how many messages were removed, and the author and the start of each message the bot still had.

## Configuration {#configuration}

Open the settings in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=logging%7Cconfig). They are
grouped by area: Messages, Members, Roles, Channels, Voice, Server and Emojis. Every area is off by default.

In every area you switch on, you choose a log channel and can enable "Send silently", which posts the log messages without a
notification. Every area also has "Ignore bots" (on by default). If you turn it off, you can list single bots under
"Ignore specific bots". Logging bot actions can fill your log channel quickly.

### Messages {#messages}

"Message-Updates" logs edited and deleted messages. Edits and deletions have their own channel and "Send silently" option.

| Field                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ignore channels for message-updates       | Channels and categories whose messages are not logged.                                                                                                                                                                                                                                                                                                                                                                                |
| Archive attachments from deleted messages | Off by default. Uploads attachments of deleted messages to your server's [file library](/docs/scnx/guilds/files), so they stay viewable in the log after Discord's links expire. Only enable this if your server's rules allow keeping deleted content. The files count against your [file storage](/docs/scnx/guilds/files#understanding-storage-limits), and the bot setting **Disable attachment archival** overrides this option. |

### Members {#members}

"Member-Updates" logs nickname changes, timeouts, joins, leaves, kicks and bans. Leave entries show how long the member was
on the server and which roles they had. Each of these can be switched off separately: "Log nickname changes", "Log timeout
changes", "Log joins" and "Log leaves".

### Roles {#roles}

"Role-Updates" logs created, edited and deleted roles, and roles given to or removed from members. Several role changes to
the same member by the same person within a few seconds are combined into one entry, so these logs can appear up to about
10 seconds late.

| Field                                   | Description                                                                                              |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Ignore position-only changes            | On by default. Changes that only move a role in the list are not logged.                                 |
| Ignore role assignments for these roles | A member's role change that only involves these roles, such as level roles or auto-roles, is not logged. |

### Channels, voice, server and emojis {#other-areas}

| Setting               | What is logged                                                                                                                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel-Updates       | Created, edited and deleted channels and changed channel permissions. "Ignore channels for channel-updates" excludes channels and categories.                                                                        |
| Voice-Channel-Updates | Members joining, leaving or switching voice channels. "Ignore voice channels" excludes channels, for example an AFK channel. "Ignore mute/deafen-only changes" (on by default) hides server mute and deafen changes. |
| Guild-Updates         | Changes to your server's settings.                                                                                                                                                                                   |
| Emoji-Updates         | Created, renamed and deleted emojis.                                                                                                                                                                                 |

## Example setup {#example}

Logs for a staff team, split into two private channels:

| Setting                                 | Value                                           |
| --------------------------------------- | ----------------------------------------------- |
| Message-Updates                         | Enabled, edits and deletions to `#log-messages` |
| Member-Updates                          | Enabled, to `#log-server`                       |
| Role-Updates                            | Enabled, to `#log-server`                       |
| Ignore role assignments for these roles | Your level roles                                |
| Ignore channels for message-updates     | Your staff channels                             |

## What can it not do? {#limits}

- It only logs what happens while the bot is online. It cannot show older changes.
- It punishes nobody. Use [Moderation](/docs/custom-bot/modules/moderation/) for actions and [Anti-Nuke](/docs/custom-bot/modules/moderation/anti-nuke) against mass deletions.
- The logs are Discord messages, so people who can manage that channel can delete them.

## Troubleshooting {#troubleshooting}

### Why does the log not show who deleted a message? {#who-deleted}

The entry for a deleted message names its author, the channel and the text, not the person who deleted it. Check the Audit Log in your Discord server settings for that. Entries about server changes, such as roles, channels, kicks and bans, do show who did it, with the reason if one was given.

### Why is a deleted or edited message missing from the log? {#message-missing}

Discord does not send the old text when a message is changed or removed. The bot can only log messages it still remembers: messages from before its last restart, and older messages in very busy channels, may not appear. Also check that the channel is not listed in "Ignore channels for message-updates", that the author is not a bot while "Ignore bots" is on, and that the bot can view the channel.

### Joins and voice activity are logged, but role or channel changes are not {#audit-permission}

The bot is missing the "View Audit Log" permission. Without it, changes to roles, channels, emojis and the server, bans, nickname changes and timeouts are not logged, and a kick appears like a normal leave. Give the bot's role the permission in your Discord server settings.

### Nothing at all arrives in the log channel {#nothing-logged}

- Every area is off by default. Switch the area on and select its log channel in the [configuration](#configuration), then reload the configuration.
- The bot needs "View Channel", "Send Messages" and "Embed Links" in the log channel, and "Attach Files" to add the attachments of deleted messages.
- A change by a bot is skipped while "Ignore bots" is on for that area.
- Moving a role in the list is skipped while "Ignore position-only changes" is on.
- Changes made while the bot is offline are not logged later.
