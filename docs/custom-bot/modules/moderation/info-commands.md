---
title: "Info-Commands module: commands and settings"
sidebar_label: "Info-Commands"
description: "Lists the /info server, channel, role and user commands, the User Info context menu action and the fields for renaming labels in the command output."
---

# Info-Commands

Adds info-commands with information about specific parts of your server

<ModuleOverview moduleName="info-commands" />

## When is it useful? {#use-case}

A moderator wants to check in seconds when an account was created and when it joined, without leaving the chat.

## Features {#features}

- Adds [multiple commands](#commands) to allow you to view all information about your server, channel, users and roles.
- All channel types, including stage channels and threads are supported by the [`/info channel`](#commands) command.
- Member statistics, guild features and more are supported by [`/info server`](#commands) command.
- [`/info role`](#commands) can show members that have a role, permissions and role information.
- Use the [`/info user`](#commands) command to view information about users, including support for
  the [Birthday Module](/docs/custom-bot/modules/community/birthday), [Level System](/docs/custom-bot/modules/community/levels), [Invite Tracking Module](/docs/custom-bot/modules/moderation/invite-tracking)
  and more.

## Setup {#setup}

After enabling the module, the [slash commands](#commands) can be used on your server. You can customize the command
answers in the [configuration](#configuration), but no additional setup is required.

## Usage {#usage}

Users and administrators can use any of the [slash commands](#commands) to view information. Here's a short overview:

- Use [`/info user`](#commands) to view information about a member of the server.
- Use [`/info role`](#commands) to view information about a role on the server.
- Use the [`/info channel`](#commands) to view information about a channel or thread on the server.
- Use [`/info server`](#commands) to view information about the server.

## Commands {#commands}

<SlashCommandExplanation />

The answers are only visible to the member who ran the command.

| Command                             | Description                                                                                                                                               |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/info server`                      | Shows information about the server.                                                                                                                       |
| `/info channel [channel:<Channel>]` | Shows information about a channel. If no value has been set in the "channel" parameter field, the current channel will be used.                           |
| `/info role role:<Role>`            | Shows information about the role selected in the "role" parameter field.                                                                                  |
| `/info user [user:<User>]`          | Shows information about a user on the server. If no value has been set in the "user" parameter field, information about the executing user will be shown. |

### Context menu actions {#context-menu-actions}

The following actions are also available by right-clicking a user (or long-pressing on mobile) and selecting **Apps**. They are turned off by default, see [Setting up context menu commands](/docs/custom-bot/commands#context-menus).

| Action      | Type | Description                                          | Default permission |
| ----------- | ---- | ---------------------------------------------------- | ------------------ |
| `User Info` | User | Shows information about the user, like `/info user`. | Everyone           |

## Configuration {#configuration}

This module allows basic configuration of some visible field names in
its [configuration file](https://scnx.app/glink?page=bot/configuration?file=info-commands|strings).

| Field             | Description                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------ |
| Server Info       | This field allows the customization of names used in the output of the [`/info server`](#commands) command.  |
| User Info         | This field allows the customization of names used in the output of the [`/info user`](#commands) command.    |
| Channel Info      | This field allows the customization of names used in the output of the [`/info channel`](#commands) command. |
| Role Info         | This field allows the customization of names used in the output of the [`/info role`](#commands) command.    |
| User Not Found    | This error message will be shown if a user has been selected that has not been found.                        |
| Channel Not Found | This error message will be shown if a user selected a channel that has not been found.                       |
| Role Not Found    | This error message will be shown if a user selected a role that has not been found.                          |
| Avatar Message    | This message is sent when a user's avatar is requested.                                                      |

## Example setup {#example}

No settings are needed. Typical uses:

| Command                   | Use                        |
| ------------------------- | -------------------------- |
| `/info user user:@name`   | Check a suspicious account |
| `/info role role:@Helper` | See who has a role         |
| `/info server`            | Look up server numbers     |

With [Invite Tracking](/docs/custom-bot/modules/moderation/invite-tracking), the user view also covers invites.

## What can it not do? {#limits}

- It shows no message history or punishments. Use `/moderate actions` from [Moderation](/docs/custom-bot/modules/moderation/) for past cases.
- It cannot show anything about people who are not on your server.

## Troubleshooting {#troubleshooting}

If an error is being shown when running a command, please make sure all fields of
your [configuration file](#configuration) has been set.
