---
title: "Channel-Stats module: setup and settings"
sidebar_label: "Channel-Stats"
description: "Setup steps and the Channel, Channel-Name and Update-Interval fields for channels that show server stats, plus fixes when a name does not update."
---

# Channel-Stats

Create channels containing stats about your server - updated automatically.

<ModuleOverview moduleName="channel-stats" />

## When is it useful? {#use-case}

Visitors should see at a glance how big your community is: a locked voice channel at the top of the channel list reads `Members: 1,250`.

## Features {#features}

Create Voice-Channels on your server that automatically display up-to-date stats - like the number of members on your
Discord with a specific role.

Here's an example showing how three different Voice-Channels show some stats about a server:

![](@site/docs/assets/custom-bot/modules/channel-stats/example.png)

## Setup {#setup}

1. Create a channel that you want to use for statistics (we recommend using a category or voice channel).
2. Make sure your bot has "View channel" and "Manage channel" permissions on the channel.
3. Open the [Channel-Stats configuration](https://scnx.app/glink?page=bot/configuration?file=channel-stats%7Cchannels).
4. Click on "Add new Statistics-Channel" and configure it as described [here](#configuration).
5. Reload your bot's configuration to apply the changes.
6. The channel will be edited automatically to the values configured.

## Usage {#usage}

After [setting up](#setup) and [configuring](#configuration) this module, no additional actions are required - the
configured channels will get updated automatically in the specified interval.

## Configuration {#configuration}

This configuration file allows specifying which channels should function as a statistics channel and configuring their
displayed values. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=channel-stats%7Cchannels).

| Field           | Description                                                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel         | This is the channel that should get used as a statistics channel. It's name will be updated automatically to the "Channel-Name" value.                                 |
| Channel-Name    | This will be the name the channel gets updated to automatically. <br/><i>Please review available parameters in your dashboard.</i>                                     |
| Update-Interval | This is the interval in minutes in which your bot will update name of the channel. Due to technical limitations on Discord's side, this needs to be higher than seven. |

## Placeholders {#placeholders}

Use these in "Channel-Name", for example `Members: %memberCount%`.

| Placeholder                                       | Replaced with                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------ |
| `%userCount%`                                     | All accounts on the server, bots included                          |
| `%memberCount%`                                   | Members without bots                                               |
| `%botCount%`                                      | Bots                                                               |
| `%onlineUserCount%`                               | Accounts that are online, idle or on do not disturb, bots included |
| `%onlineMemberCount%`                             | Members without bots who are not offline                           |
| `%awayCount%` / `%dndCount%` / `%offlineCount%`   | Members without bots who are idle / on do not disturb / offline    |
| `%userWithRoleCount-<ID>%`                        | Accounts with a role. Replace `<ID>` with the role ID              |
| `%onlineUserWithRoleCount-<ID>%`                  | Accounts with that role who are not offline                        |
| `%channelCount%`, `%roleCount%`, `%emojiCount%`   | Number of channels, roles and emojis                               |
| `%guildBoosts%`, `%boostLevel%`, `%boosterCount%` | Number of boosts, boost level, members boosting                    |
| `%currentTime%`                                   | Date and time of the last update                                   |

If a placeholder shows `N/A`, a privileged intent (Server Members or Presence) was switched off in the Discord Developer Portal. SCNX switches both on during setup: switch it on again there and restart the bot.

## Example setup {#example}

A member counter:

| Setting         | Value                           |
| --------------- | ------------------------------- |
| Channel         | A voice channel nobody can join |
| Channel-Name    | `Members: %memberCount%`        |
| Update-Interval | `15`                            |

Deny "Connect" for `@everyone` on that channel in Discord, so it is only a display. Then allow "Connect" for the bot's role there, because Discord requires it to rename a voice channel.

## What can it not do? {#limits}

- It is not live. Discord only allows a bot to rename a channel a few times in a short period.
- It only shows current values, no history or graphs. The dashboard's [analytics](/docs/scnx/guilds/analytics) show developments over time.

## Troubleshooting {#troubleshooting}

<details>
<summary>I tried editing the name of my channel, but the bot changes it back</summary>

    If you want to edit the name of the channel, you need to update the "Channel-Name"-field of the channel in your <a href="https://scnx.app/glink?page=bot/configuration?file=channel-stats%7Cchannels">module configuration</a>.

</details>

<details>
    <summary>My channel name is not being updated</summary>
    <ul>
        <li>Make sure you have waited for the configured Update-Interval, as the channel name will only be updated if the interval has past.</li>
        <li>It might take more than the configured interval for the channel to be updated due to Discord's rate-limiting. Please wait up to three hours.</li>
        <li>Make sure you have entered the correct parameter word-for-word (case-sensitive!). Invalid parameters won't be replaced.</li>
        <li>Please make sure that your bot has the "Manage channel" and the "View channel" permission on the configured channel.</li>
        <li>Refresh your client if a change isn't visible.</li>
    </ul>
    The name of the channel won't be updated if the new name matches the old name.
</details>
