---
title: "Minecraft community: status, whitelist, help"
sidebar_label: "Minecraft community"
description: "A setup recipe for a Minecraft server's Discord: live player count and status, whitelist applications, tickets, rules and ping roles."
---

# Minecraft server community

For owners of a Java or Bedrock server who run its Discord. At the end, players see whether the server is up and how many are online, apply for the whitelist with a form, and get help in tickets.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- A Minecraft server that is reachable from the public internet.
- Channels `#status`, `#whitelist`, a private `#whitelist-review`, a ticket category and a role "Whitelisted".

The bot shows the status of your server. It does not run commands on it: your team still adds names to the whitelist in the server console.

## Set it up {#setup}

### 1. Server status {#status}

Enable [Minecraft Server Status](https://scnx.app/glink?page=bot/modules?query=minecraft) and add your server:

| Field                          | Example value                                  |
| ------------------------------ | ---------------------------------------------- |
| Server Address                 | `play.example.com`, Bedrock with port `:19133` |
| Bedrock server?                | Off for Java                                   |
| Enable status as channel name? | On, with a locked voice channel                |
| Online status                  | `Players: %onlinePlayers% / %availableSlots%`  |
| Enable status as a message?    | On, in `#status`                               |

The status is checked every 10 minutes. A server is shown as offline only after two checks, so this is not an alarm for your own monitoring.

### 2. Whitelist applications {#whitelist}

Enable [Applications](/docs/custom-bot/modules/support/applications) and create a category:

| Field                                 | Example value                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| Application Category Name             | Whitelist                                                                     |
| Notification Channel                  | #whitelist-review                                                             |
| Use a Discord form instead of DM chat | On                                                                            |
| Application form                      | Minecraft name, age group, how you found us, the rule you find most important |
| Roles                                 | Whitelisted                                                                   |

Add a panel in `#whitelist`. In **Approved-Message**, say when the player is added. Approve an application only after your team ran `/whitelist add <name>` in the console.

### 3. Tickets for problems {#tickets}

Enable [Tickets](/docs/custom-bot/modules/support/tickets). Add the categories "Griefing report" and "Other help", each with a ticket category, the channel for the button and your staff roles. Ask players for coordinates and screenshots in the **Ticket-Created Message**. Changing that message needs our Professional plan. Without it, put the request into the message above the button.

### 4. Rules and ping roles {#rules}

On the [Bot Log-In page](/docs/custom-bot/login-as-bot), post your rules and a message with **Self-Role Buttons** for "Events" and "Restarts". Announce restarts with a [scheduled message](/docs/custom-bot/login-as-bot#scheduling).

### 5. Numbers in the sidebar {#stats}

With [Channel-Stats](/docs/custom-bot/modules/administration/channel-stats), a channel can show `Members: %memberCount%`. The update interval has to be higher than seven minutes.

## Questions people ask {#questions}

**Can the bot whitelist players automatically?** No. The bot has no module that runs commands on your Minecraft server. The application gives the Discord role, and a person on your team adds the name in the console or your server panel.

**Is there a chat bridge between the game and Discord?** Not as a module. The Minecraft module only shows the status of the server.

**Can I show several servers, for example lobby and survival?** Yes, add one entry per server under **Minecraft Servers**. Give each its own channel name or status message so players can tell them apart.

**How do I handle reports about other players?** Use a ticket category for them, not a public channel. Ask for the player name, the time and a screenshot, and close the ticket with a short note on what you decided. The transcript and the log channel show what was said.

**Do players need the role to open a ticket?** No. Keep tickets open to everyone who can see the button, so new players can ask why their application was denied.

## Test it with a second account {#test}

1. Check that the channel name and the status message show your server.
2. Send a whitelist application, approve it and check the "Whitelisted" role.
3. Open a ticket with each button, then close it and check the log channel.
4. Press a ping role button.

## What usually goes wrong {#problems}

**The server shows offline although it runs.** DDoS protection or a firewall blocks checks from data centers, the address is wrong, or a Bedrock server is missing its port. Private network addresses are not supported.

**The channel name lags behind.** Discord limits how often a channel can be renamed.

**The application cannot be sent.** The player has an open one already, or with the DM chat their direct messages are closed.

**The ticket button is missing.** Reload the configuration and check the bot's permissions in the channel.

## What to add next {#next}

- [Raid and spam protection](/docs/use-cases/raid-and-spam-protection).
- Player lookups and your own commands with [Custom Commands](/docs/custom-commands/intro), for example the [Mojang actions](/docs/custom-commands/reference/actions/bot-integrations/collection-mojang).

## Related pages {#related}

- [Minecraft Server Status reference](/docs/custom-bot/modules/integrations/minecraft-status)
- [Staff applications](/docs/use-cases/staff-applications)
