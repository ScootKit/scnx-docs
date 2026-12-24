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

If changes aren't being logged, please make sure that

- the bot has permissions to view these changes. This usually means that the bot needs "View Audit-Log" permissions, but
  in the case of Message-Updates, "View channel" and "View message history" are also required.
- the bot has permissions to the permissions required to log the changes in the configured Log-Channel: "Send messages"
  and "View channel".
- the bot is unable to log changes to messages sent while it was offline.
- the change wasn't made by a bot while "Ignore bots" is on for this area.
- the [configuration](#configuration) for this particular change is enabled and the correct channel is selected.
