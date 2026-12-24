---
title: "Discord slash command permissions by role"
sidebar_label: "Permissions & Slash Commands"
description: "Limit a slash command to roles, members or channels in Discord's server settings. With default permissions, synced commands and missing commands."
---

# Permissions & Slash Commands

Discord provides a centralized system for managing Slash Commands.
This system allows server administrators to control permissions for bots and their commands in detail.

Because of the underlying permission logic, it is necessary to define which actions bots and users are allowed to perform.
This guide explains how to configure these permissions for your bot.

## How do I limit a slash command to a role? {#restrict-command}

Open **Server Settings > Integrations > Bots & Apps**, click **Manage** on your bot, pick the command and add the roles, members or channels that may or may not use it. You change this in Discord, not in the SCNX dashboard. Members with the Administrator permission can always use every command.

Is a command missing completely? Then permissions are not the only possible reason, see [why slash commands are not showing up](/docs/custom-bot/troubleshooting#missing-commands).

## Configuring Custom Bot Permissions

### Open the Command Permissions Menu

To manage permissions for Slash Commands:

1. Open **Server Settings**
2. Navigate to **Integrations → Bots & Apps**
3. Select the desired bot
4. Click **Manage**

![Command Permissions Menu, on how to access the permissions section](@site/docs/assets/custom-bot/slash-commands/en/integrations-1.png)

### Manage Permissions

After opening the bot menu, an overview of the available Slash Commands is displayed.

![Permissions Overview, showing the list of commands and their current permissions](@site/docs/assets/custom-bot/slash-commands/en/integrations.png)

### Configure Individual Commands

Select any Slash Command to open the permissions configuration menu.

![Command Settings, showing the permissions configuration menu on how to configure channels, roles, and users](@site/docs/assets/custom-bot/slash-commands/en/ausführen.png)

For each command, you can specify:

- Which **roles** are allowed to execute it
- Which **users** have access
- In which **channels** the command can be used

:::warning Important Note
For most commands, the bot does **not** perform additional permission checks
(with some exceptions, e.g. `/moderate`).
Any user granted execution rights here can use **all subcommands** of this command without further restrictions.
Permissions should therefore be assigned carefully.
:::

### Default Command Permissions

Some Slash Commands require specific Discord server permissions by default.

If a command has required permissions (for example **Moderate Members**), only members with these server permissions can use the command initially.

Discord will display a notice such as:

- "Members need server permissions to use this command."

These default permissions apply until they are explicitly overridden by assigning roles or users in the command permissions menu.

This ensures that sensitive commands remain restricted unless access is intentionally granted.

## Command Synchronization

Discord allows managing permissions for multiple commands at once:

- Synchronized commands inherit identical settings
- Individual commands can be excluded from synchronization manually
- Commands that cannot be synchronized can still be configured individually

## Using the Custom Bot

Permissions for Slash Commands can be configured directly through the bot menu, without needing to re-upload commands to Discord.
All available options for assigning permissions can be set within the interface described above.

## Questions or Support

If you need assistance, you can open a support ticket in the #support channel on [Discord](https://scootk.it/dc-en). We are happy to help.

More information from Discord: https://discord.com/blog/slash-commands-permissions-discord-apps-bots
