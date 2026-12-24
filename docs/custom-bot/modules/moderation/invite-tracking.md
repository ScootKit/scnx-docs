---
title: "Invite-Tracking module: commands and settings"
sidebar_label: "Invite-Tracking"
description: "Reference for Invite-Tracking: join logs showing the invite used, the /trace-invites command, revoking invites, the Log-Channel setting and stored data."
---

# Invite-Tracking

Track who invited who

<ModuleOverview moduleName="invite-tracking" />

:::warning Compliance Information
Using this module to reward users for inviting other users in any way is in violation
of [Discord's Developer Policy](https://discord.com/developers/docs/policies-and-agreements/developer-policy) and
our [Terms of Service](https://scootk.it/scnx-tos); violations will lead to your server (and your account) being banned
from SCNX. Report abuse to [abuse@scnx.xyz](mailto:abuse@scnx.xyz).
:::

## When is it useful? {#use-case}

A new account posts scam links and you want to know whose invite it used, so you can revoke that invite before more arrive.

## Features {#features}

- Log new user joins and who invited them and easily remove the invite by clicking a button below the log message.
- Trace the invite activity of a user, including
  - who invited the user.
  - who the user invited.
  - what invites the user has created.
- Easily revoke all invites created by a user.
- Distinguish between active invites and invites where the invited user has already left the server.
- Integrates with the [Info Commands](/docs/custom-bot/modules/moderation/info-commands) and [Moderation & Security](/docs/custom-bot/modules/moderation) modules.

## Setup {#setup}

1. Give your bot the "Manage Server" permission. Discord only lets a bot read a server's invites with it.
2. Enable the module to start tracking invites - you might need to restart your bot to initiate the required hook.
3. By default, only members with the "Moderate Members" permission can use [`/trace-invites`](#commands). You can change
   this in the [command permissions](/docs/custom-bot/slash-commands). Its button that revokes all of
   a user's invites needs the "Manage Server" permission.
4. To log joins and leaves, [configure](#configuration) a log channel. The bot needs "View Channel", "Send Messages" and
   "Embed Links" there. Members with the "Manage Server" permission can revoke an invite with the "Revoke this invite"
   button below a join entry.

## Usage {#usage}

- If [configured](#configuration), the bot will log who invited the new user when they join in the log channel.
- The bot will automatically store invite data about every user that joins your server.
- To get invite activity (who invited the user, who the user invited, invites created, ...) of a user, run
  the [`/trace-invites`](#commands) slash command.
- To revoke all invites of a user, run the [`/trace-invites`](#commands) slash command and click the "Revoke all user's
  invites" button below the answer.
- If this module is enabled, other modules (such as [Moderation & Security](/docs/custom-bot/modules/moderation)
  and [Info Commands](/docs/custom-bot/modules/moderation/info-commands)) will use data about tracked invites to improve functionality - this is done
  automatically.

## Commands {#commands}

<SlashCommandExplanation />

| Command                      | Description                                                                                                                                                                                                                                               |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/trace-invites user:<User>` | This command shows the invite activity of a user. Information includes who invited the user, who the user invited, and what invites the user created. Additionally, a button to revoke all invites created by this user will be added below the response. |

### Context menu actions {#context-menu-actions}

The following actions are also available by right-clicking a user (or long-pressing on mobile) and selecting **Apps**. They are turned off by default, see [Setting up context menu commands](/docs/custom-bot/commands#context-menus).

| Action         | Type | Description                                                   | Default permission |
| -------------- | ---- | ------------------------------------------------------------- | ------------------ |
| `View Invites` | User | Shows the invite activity of the user, like `/trace-invites`. | Moderate Members   |

## Configuration {#configuration}

Use this configuration file to set up a
Logging-Channel - [open the file in your Dashboard](https://scnx.app/glink?page=bot/configuration?query=invit%26file=invite-tracking|config).

| Field              | Description                                                                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Invite-Log-Channel | The channel in which the bot logs which invite a member used when they join, and when they leave. Join entries have a button to revoke the invite (for members with "Manage Server"). |

## Example setup {#example}

A join log for your team:

| Setting            | Value                         |
| ------------------ | ----------------------------- |
| Invite-Log-Channel | A private `#join-log` channel |

Each join shows the inviter and the invite. Combine it with the [Join Gate](/docs/custom-bot/modules/moderation/#join-gate) to stop suspicious accounts automatically.

## What can it not do? {#limits}

- There is no invite leaderboard and there are no invite rewards or roles.
- Joins from before the module was enabled have no invite data.

## Troubleshooting {#troubleshooting}

If you are experiencing issues with this module, make sure that

- the bot has the "Manage Server" permission on your server.
- you have restarted the bot after enabling this module and after granting the "Manage Server" permission.
- the bot has the "Send messages" and "Embed links" permissions in the [configured](#configuration) Log-Channel.
- you are not requesting information about a user that joined via an untracked invite - the bot is only able to store
  data about users that joined AFTER the module was enabled.

## Stored data {#data-usage}

When a user joins your server and the module is enabled, the following data will be stored:

- A unique integer identifying the database entry.
- The ID of the user who joined.
- Whether the user has left the server in the meanwhile.
- The code of the invite used.
- The type of the invite (e.g: Vanity-Invite).
- The ID of the user who created the invite used.
- Metadata about the entry (date when created and last updated).

When a user leaves your server, the invite entry will be marked as "inactive", but won't be deleted.

To avoid manipulation of data, this stored data can't be deleted on case-by-case basis. Instead, you
can [purge the module database](/docs/custom-bot/additional-features#reset-module-database) to delete all data stored about
invites.
