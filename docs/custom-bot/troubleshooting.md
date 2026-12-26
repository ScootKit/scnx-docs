---
title: "Discord bot offline or not responding: fixes"
sidebar_label: "Troubleshooting Custom-Bot Issues"
description: "Why your SCNX bot is offline, ignores commands or shows no slash commands, plus permission errors, configuration problems and error log entries."
---

# Troubleshooting Custom-Bot Issues

This guide helps you resolve common issues with your SCNX Custom-Bot. If your issue is related to a specific module,
check the [module-specific troubleshooting](#module-troubleshooting) section below.

This page covers bots set up on SCNX. If the bot belongs to someone else's server or comes from another service, only its operator can fix it.

## General issues {#general}

Start here: open your bot's [dashboard](https://scnx.app/glink?page=bot/manage) and look at the status and any warning
box at the top. Then check the "Issues" page of your bot. Most problems are named there, together with the fix.

### Why is my bot offline? {#bot-offline}

<details>
  <summary>The bot is not online on Discord</summary>
  <ul>
    <li>Open your <a href="https://scnx.app/glink?page=bot/manage">bot dashboard</a> and check the status.</li>
    <li>If the bot is stopped, click "Start bot".</li>
    <li>On our Starter plan, the bot stops when the free time runs out. <a href="/docs/custom-bot#keep-online">Extend the free plan</a> by watching an ad, then start the bot.</li>
    <li>If the bot shows as running but appears offline in Discord, wait a few minutes. Discord can take up to 5 minutes to update the status.</li>
    <li>If it still doesn't come online, click "Restart bot" and open the "Error-Log" on the dashboard.</li>
  </ul>
</details>

Want to hear about it when your bot goes down? Set up [offline alerts](/docs/scnx/guilds/bots#notifications).

### The dashboard shows why your bot can't run {#blocked}

<details>
  <summary>A warning box says the bot can't start or is not working</summary>

| Message                                                                                                                  | What to do                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Your bot is running, but it is not on your server yet"                                                                  | Click "Invite the bot" and select your server.                                                                                                                                                                                                                 |
| "Your bot can't log in to Discord" or "Discord rejected your bot token"                                                  | The saved token is wrong or was reset. Reset the token in the [Discord Developer Portal](https://discord.com/developers/applications) under "Bot", then use "Change bot token" and start the bot. See [Change Bot-Token](/docs/scnx/guilds/bots#change-token). |
| "Discord refused to start your bot", or "Bot could not log in because the intents were not enabled correctly" in the log | SCNX switches the privileged intents on during setup, so one was switched off later. In the Developer Portal under "Bot", enable "Presence Intent", "Server Members Intent" and "Message Content Intent" again, save and start the bot.                        |
| "Your bot was removed from your server"                                                                                  | Invite the bot again, then start it.                                                                                                                                                                                                                           |
| "SCNX no longer accepts your bot"                                                                                        | Click "Re-sync access token and start". If it stops again right away, [contact support](https://scnx.app/help).                                                                                                                                                |
| "Your bot's configuration is invalid"                                                                                    | Open the "Issues" page, fix the named setting, then start the bot.                                                                                                                                                                                             |

</details>

### I can't invite my bot: "code grant" error {#invite-code-grant}

If Discord asks for a code grant, or the dashboard says your bot can't be invited, the option "Requires OAuth2 Code Grant" is switched on for your application. Open the [Discord Developer Portal](https://discord.com/developers/applications), select your application, go to "Bot", turn "Requires OAuth2 Code Grant" **off**, save and [invite the bot](/docs/scnx/guilds/bots#invite-bot) again.

### Why does my bot not respond to commands? {#not-responding}

<details>
  <summary>Commands do nothing, or Discord says "The application did not respond"</summary>
  <ul>
    <li>Make sure the bot is online (see <a href="#bot-offline">Bot is offline</a>).</li>
    <li>In the Developer Portal, open your application under "General Information" and leave "Interactions Endpoint URL" completely empty. Then restart the bot. With a value in this field, your bot never receives commands.</li>
    <li>Restart the bot and check the "Error-Log".</li>
  </ul>
</details>

<details>
  <summary>The bot answers a command with a warning</summary>

| The bot says                                                                            | What it means                                                                                                                                                             |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The bot is currently starting up. Please try again in a few minutes."                  | Wait a moment and try again.                                                                                                                                              |
| "Not enough permissions"                                                                | The command is only for the server owner and trusted admins, for example `/reload`.                                                                                       |
| "This command is currently disabled by the server configuration."                       | The command was switched off in your settings.                                                                                                                            |
| "Command not found"                                                                     | The command belongs to a module that is off, or to a deleted custom command. Check [Modules](https://scnx.app/glink?page=bot/modules), save and restart your Discord app. |
| "You can't use this here - you don't have permission to send messages in this channel." | Use the command in a channel where you may write.                                                                                                                         |
| "Command execution failed"                                                              | Check the "Issues" page and the "Error-Log". If you can't fix it, send a screenshot of the message to [support](https://scnx.app/help).                                   |

</details>

### Why are my bot's slash commands not showing up? {#missing-commands}

<details>
  <summary>Slash commands are not visible in the command picker</summary>
  <ul>
    <li>Make sure the module that provides the command is switched on in <a href="https://scnx.app/glink?page=bot/modules">Modules</a> and that you saved.</li>
    <li>Click "Reload configuration" on the bot dashboard (or run <code>/reload</code>).</li>
    <li>Restart your Discord app, or press Ctrl+R (Cmd+R on a Mac) to refresh it.</li>
    <li>Discord only shows commands you may use. Check Server Settings > Integrations > your bot, and see <a href="/docs/custom-bot/slash-commands">Slash command permissions</a>.</li>
    <li>If none of your bot's commands show up, invite the bot again from your dashboard so it has permission to create commands.</li>
    <li>Discord limits how many commands can be created per day. The "Issues" page tells you when this happens; restart or reload after 24 hours.</li>
  </ul>
</details>

## Permission issues {#permissions}

### Missing Access / Missing Permissions {#missing-access}

Many issues with the Custom-Bot are caused by missing permissions. If the bot is not working as expected, the error log
in your dashboard will often show errors like "Missing Access" or "Missing Permissions".

Here are the most common permission-related issues and how to resolve them:

<details>
  <summary>Missing Access</summary>

The bot cannot see the channel it needs to operate in. To fix this:

  <ol>
    <li>Go to the channel settings in Discord.</li>
    <li>Open the "Permissions" tab.</li>
    <li>Add the bot's role (or the bot itself) and grant <code>View Channel</code> permission.</li>
    <li>If the channel is in a category, make sure the bot also has access to the category.</li>
  </ol>
</details>

<details>
  <summary>Missing Permissions to send messages</summary>

The bot can see the channel but cannot send messages. Grant the bot the following permissions in the channel:

  <ul>
    <li><code>Send Messages</code></li>
    <li><code>Embed Links</code> (required for embeds)</li>
    <li><code>Attach Files</code> (if the bot needs to send images or files)</li>
  </ul>
</details>

<details>
  <summary>Missing Permissions to manage roles</summary>

The bot cannot assign or remove roles. To fix this:

  <ol>
    <li>Make sure the bot has the <code>Manage Roles</code> permission on your server.</li>
    <li>In the server's role hierarchy (Server Settings > Roles), the bot's role must be <strong>above</strong> any role it needs to assign or remove.</li>
    <li>The bot can never manage roles that are higher than or equal to its own highest role.</li>
  </ol>
</details>

<details>
  <summary>Missing Permissions to manage channels</summary>

The bot cannot modify channel settings (e.g., for channel stats, temp channels, or locking). Grant the bot the <code>Manage Channels</code> permission on the server or on the specific channels.

</details>

<details>
  <summary>Missing Permissions to moderate members</summary>

The bot cannot mute (timeout) members. Make sure:

  <ul>
    <li>The bot has the <code>Moderate Members</code> permission.</li>
    <li>The bot's role is above the target user's highest role in the role hierarchy.</li>
  </ul>
</details>

<details>
  <summary>Missing Permissions to kick or ban members</summary>

Make sure:

  <ul>
    <li>The bot has the <code>Kick Members</code> and/or <code>Ban Members</code> permissions.</li>
    <li>The bot's role is above the target user's highest role in the role hierarchy.</li>
    <li>The target user is not the server owner (the server owner can never be kicked or banned).</li>
  </ul>
</details>

### Cannot change server owner's nickname {#owner-nickname}

The bot cannot change the nickname of the server owner. This is a Discord limitation that applies to all bots, regardless
of their permissions or role position. There is no workaround for this.

## Configuration issues {#configuration}

<details>
  <summary>A module has a red dot and stopped working</summary>
  <ul>
    <li>The red dot means the module ran into an error and disabled itself ("Disabled because of an error").</li>
    <li>Open the Issues page of your bot and click the module to filter its issues. Fix what is listed, then reload your bot.</li>
  </ul>
</details>

<details>
  <summary>The bot shows configuration problems in the issue list</summary>
  <ul>
    <li>Your bot checks every configured role and channel to make sure it can use them, for example whether a reward role is above the bot's highest role or whether it can send messages in a log channel.</li>
    <li>Each problem is listed together with the affected module and setting. Fix the cause (for example, move the bot's role higher or grant the missing channel permission) and the warning disappears automatically.</li>
    <li>The check runs when the bot starts, after every configuration reload and whenever a channel or role changes. Disabled features are ignored.</li>
  </ul>
</details>

<details>
  <summary>A module is disabled because of a missing privileged intent</summary>
  <ul>
    <li>If <strong>Server Members</strong>, <strong>Presence</strong> or <strong>Message Content</strong> is disabled in the Discord Developer Portal, the bot still starts, but modules that depend on the missing intent are disabled. Modules that only use it for optional features keep running.</li>
    <li>SCNX switches these on during setup. If the Issues page says one is off, it was switched off later in the Discord Developer Portal: switch it on again there and restart the bot. The issue links to the correct page. This also happens if you <a href="/docs/scnx/guilds/bots#change-token">changed the bot token</a> to one from a different application.</li>
    <li>On very large servers Discord has to approve this access first. <a href="https://scnx.app/help">Contact us</a>, we help you with it.</li>
  </ul>
</details>

<details>
  <summary>Changes to configuration are not being applied</summary>
  <ul>
    <li>Save your changes, then reload your bot: click "Reload configuration now" in the window after saving, or "Reload configuration" on the <a href="https://scnx.app/glink?page=bot/manage">bot dashboard</a>.</li>
    <li>Changes to the core bot settings need a restart ("Restart bot").</li>
    <li>Check the "Issues" page and the "Error-Log".</li>
  </ul>
</details>

<details>
  <summary>Invalid configuration values</summary>
  <ul>
    <li>Make sure all required fields are filled in.</li>
    <li>Check that channel and role IDs are valid and that the referenced channels/roles still exist on your server.</li>
    <li>For embed configurations, make sure you are using a valid <a href="/docs/custom-bot/additional-features#embed-colors">color value</a>.</li>
    <li>Check the error log in your dashboard for specific error messages about invalid configuration.</li>
  </ul>
</details>

## Common log errors {#log-errors}

Here are common errors you might find in your bot's error log and what they mean:

| Error                    | Meaning                                                | Solution                                                                      |
| ------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------------- |
| `Missing Access`         | The bot cannot see a channel.                          | Grant the bot `View Channel` permission in the affected channel.              |
| `Missing Permissions`    | The bot lacks a required permission for an action.     | Check which permission is needed and grant it to the bot.                     |
| `Unknown Channel`        | A configured channel no longer exists.                 | Update your configuration to use a valid channel.                             |
| `Unknown Role`           | A configured role no longer exists.                    | Update your configuration to use a valid role.                                |
| `Unknown Message`        | A referenced message was deleted.                      | Reconfigure the module or let the bot recreate the message.                   |
| `Invalid Form Body`      | A message or embed exceeds Discord's character limits. | Shorten your configured messages or embed content.                            |
| `DiscordAPIError[50013]` | The bot lacks permissions for the action.              | Review and fix the bot's permissions (see [Permission issues](#permissions)). |
| `DiscordAPIError[50001]` | The bot cannot access the resource.                    | Grant the bot access to the channel or resource.                              |
| `DiscordAPIError[30005]` | Too many roles on the server.                          | Discord limits the number of roles. Remove unused roles.                      |

## Using the error log {#error-log}

The error log is your most important tool for diagnosing issues. You can find it in your [Bot Status Panel](https://scnx.app/glink?page=bot/manage).

1. Open your [bot dashboard](https://scnx.app/glink?page=bot/manage) and expand "Error-Log" in the status card.
2. Look for recent error messages that match the timeframe of your issue.
3. The error message usually contains the name of the module and a description of what went wrong.
4. If you cannot resolve the issue yourself, [share your logs](/docs/scnx/guilds/bots#sharing-logs) with the [SCNX support team](https://scnx.app/help).

## Module-specific troubleshooting {#module-troubleshooting}

If your issue is related to a specific module, check its troubleshooting section for targeted help:

### Administration modules

- [Admin-Tools](/docs/custom-bot/modules/administration/admin-tools#troubleshooting) - Channel/role moving, emoji importing, temporary roles
- [Auto-Delete](/docs/custom-bot/modules/administration/auto-delete#troubleshooting) - Automatic message deletion
- [Channel-Stats](/docs/custom-bot/modules/administration/channel-stats#troubleshooting) - Statistics channels
- [Logging](/docs/custom-bot/modules/administration/logging#troubleshooting) - Server change logging
- [Partner-List](/docs/custom-bot/modules/administration/partner-list#troubleshooting) - Partner listing
- [Status-Roles](/docs/custom-bot/modules/administration/status-roles#troubleshooting) - Roles based on Discord status
- [Suggestions](/docs/custom-bot/modules/administration/suggestions#troubleshooting) - Suggestion system
- [Staff-Goals](/docs/custom-bot/modules/administration/team-goals#troubleshooting) - Weekly staff message goals
- [Staff-List](/docs/custom-bot/modules/administration/team-list#troubleshooting) - Auto-updating staff embed
- [Welcome and Boosts](/docs/custom-bot/modules/administration/welcomer#troubleshooting) - Welcome, leave, and boost messages

### Bot modules

- [Betterstatus](/docs/custom-bot/modules/bot/betterstatus#troubleshooting) - Custom bot status
- [Reaction Roles](/docs/custom-bot/modules/bot/reaction-roles#troubleshooting) - Self-assignable roles via reactions

### Community modules

- [Activity Streaks](/docs/custom-bot/modules/community/activity-streak#troubleshooting) - Activity streak tracking
- [Anonymous Chat](/docs/custom-bot/modules/community/anonymous-chat#troubleshooting) - Anonymous messaging
- [Birthday-Calendar](/docs/custom-bot/modules/community/birthday#troubleshooting) - Birthday tracking
- [Color me](/docs/custom-bot/modules/community/color-me#troubleshooting) - Custom color roles
- [Economy](/docs/custom-bot/modules/community/economy-system#troubleshooting) - Virtual economy system
- [Giveaways](/docs/custom-bot/modules/community/giveaways#troubleshooting) - Giveaway system
- [Hunt the Code](/docs/custom-bot/modules/community/hunt-the-code#troubleshooting) - Code hunting game
- [Level System](/docs/custom-bot/modules/community/levels#troubleshooting) - XP and leveling
- [Live Messages](/docs/custom-bot/modules/community/live-messages#troubleshooting) - Dynamic stats messages
- [Nicknames](/docs/custom-bot/modules/community/nicknames#troubleshooting) - Role-based nicknames
- [Polls](/docs/custom-bot/modules/community/polls#troubleshooting) - Poll system
- [Reminders](/docs/custom-bot/modules/community/reminders#troubleshooting) - Reminder system
- [Server Information](/docs/custom-bot/modules/community/serverinfo#troubleshooting) - Server info channel
- [Starboard](/docs/custom-bot/modules/community/starboard#troubleshooting) - Message starboard
- [Sticky Messages](/docs/custom-bot/modules/community/sticky-messages#troubleshooting) - Sticky messages
- [Temp Channels](/docs/custom-bot/modules/community/temp-channels#troubleshooting) - Temporary voice channels

### Games & Fun modules

- [Auto-React](/docs/custom-bot/modules/fun/auto-react#troubleshooting) - Automatic reactions
- [Count-Game](/docs/custom-bot/modules/fun/counter#troubleshooting) - Counting game
- [Duel](/docs/custom-bot/modules/fun/duel#troubleshooting) - Duel game
- [Emoji-Quiz](/docs/custom-bot/modules/fun/emoji-quiz#troubleshooting) - Emoji guessing game
- [Flag-Quiz](/docs/custom-bot/modules/fun/flag-quiz#troubleshooting) - Flag guessing game
- [Fun Commands](/docs/custom-bot/modules/fun#troubleshooting) - Social interaction commands
- [Guess the Number](/docs/custom-bot/modules/fun/guess-the-number#troubleshooting) - Number guessing game
- [Holidays](/docs/custom-bot/modules/fun/holidays#troubleshooting) - Holiday features
- [Quiz](/docs/custom-bot/modules/fun/quiz#troubleshooting) - Quiz system
- [Rock-Paper-Scissors](/docs/custom-bot/modules/fun/rock-paper-scissors#troubleshooting) - RPS game
- [Tic-Tac-Toe](/docs/custom-bot/modules/fun/tic-tak-toe#troubleshooting) - Tic-Tac-Toe game
- [UNO](/docs/custom-bot/modules/fun/uno#troubleshooting) - UNO card game

### Integration modules

- [Minecraft-Status](/docs/custom-bot/modules/integrations/minecraft-status#troubleshooting) - Minecraft server status
- [Reddit Notifications](/docs/custom-bot/modules/integrations/reddit-notifications#troubleshooting) - Reddit post notifications
- [RSS Notifications](/docs/custom-bot/modules/integrations/rss-notifications#troubleshooting) - RSS feed notifications
- [Threads Notifications](/docs/custom-bot/modules/integrations/threads-notifications#troubleshooting) - Threads post notifications
- [TikTok Notifications](/docs/custom-bot/modules/integrations/tiktok-notifications#troubleshooting) - TikTok video notifications
- [Twitch Notifications](/docs/custom-bot/modules/integrations/twitch-notifications#troubleshooting) - Twitch stream notifications
- [YouTube Notifications](/docs/custom-bot/modules/integrations/youtube-notifications#troubleshooting) - YouTube video/stream notifications

### Moderation modules

- [Anti-Ghostping](/docs/custom-bot/modules/moderation/anti-ghostping#troubleshooting) - Ghost-ping detection
- [Info-Commands](/docs/custom-bot/modules/moderation/info-commands#troubleshooting) - Information commands
- [Invite-Tracking](/docs/custom-bot/modules/moderation/invite-tracking#troubleshooting) - Invite tracking
- [Moderation](/docs/custom-bot/modules/moderation#troubleshooting) - Full moderation system
- [Ping-Protection](/docs/custom-bot/modules/moderation/ping-protection#troubleshooting) - Ping protection

### Support modules

- [Applications](/docs/custom-bot/modules/support/applications#troubleshooting) - Application system
- [Forum-Support](/docs/custom-bot/modules/support/forum-support#troubleshooting) - Forum-based support
- [Ping on VC-Join](/docs/custom-bot/modules/support/ping-on-vc-join#troubleshooting) - Voice channel join notifications
- [Tickets](/docs/custom-bot/modules/support/tickets#troubleshooting) - Ticket system

### Tool modules

- [AFK-System](/docs/custom-bot/modules/tools/afk-system#troubleshooting) - AFK status system
- [Auto-Messager](/docs/custom-bot/modules/tools/auto-messager#troubleshooting) - Automated messages
- [Auto-Publisher](/docs/custom-bot/modules/tools/auto-publisher#troubleshooting) - Auto-publish in news channels
- [Auto-Thread](/docs/custom-bot/modules/tools/auto-thread#troubleshooting) - Automatic thread creation
- [Massrole](/docs/custom-bot/modules/tools/massrole#troubleshooting) - Mass role assignment
- [Name List Cleaner](/docs/custom-bot/modules/tools/name-list-cleaner#troubleshooting) - Username cleaning

## Still need help? {#help}

If none of the above solutions resolve your issue:

1. Check the error log in your [dashboard](https://scnx.app/glink?page=bot/manage) for specific error messages.
2. Try reloading your bot's configuration or restarting your bot.
3. Contact the [SCNX support team](https://scnx.app/help) and share your error log for further assistance.
