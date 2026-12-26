---
title: "Discord level system: XP, roles, leaderboard"
sidebar_label: "Level System"
description: "Give XP for messages and voice time, hand out roles per level, show a live leaderboard and level up messages. All settings and commands."
inline_guides: [discord-level-bot]
---

import LevelSimulator from '/src/components/LevelSimulator';

# Level System

The Level System gives members XP for chatting and for time in voice channels, raises their level, can hand out roles at set levels and shows a leaderboard on your server.

:::tip Step-by-step guide
Planning XP speed and level roles for the first time? Read our [Discord level bot guide](https://scnx.xyz/guides/discord-level-bot).
:::

<ModuleOverview moduleName="levels" />

## Features {#features}

- Grant a random amount of XP to users for messages they send with configurable amounts and cooldown.
- Grant XP based on the amount of time a user [spends in a voice channel](#voice-xp).
- Show [daily message and voice stats](#commands-user) on `/profile` next to the lifetime totals.
- Select one of [three leveling curves](#level-curves) or [enter your own](#custom-level-curve).
- Add roles as [level rewards](#level-rewards).
- Configure [custom level up messages](#level-up-messages) - you can add custom messages for specific levels or use random
  messages, so your chat isn't too repetitive!
- Add [multiplicator channels and roles](#multiplicators).
- Show the current [leaderboard](#live-leaderboard) live in a Discord channel.
- Start your level system with Level 0 and configure a maximum level.
- Let inactive members slowly lose XP with [inactivity decay](#inactivity-decay) (optional, off by default).
- [Manage the XP and level of users](#manage-levels) on your server.

## Setup {#setup}

1. After [enabling the module](https://scnx.app/glink?page=bot/modules?query=levels), users will start receiving XP based
   on your [configuration](#configuration) for sending messages and spending time in voice channels.
2. The bot can only grant XP for messages it has access to, so please ensure that it has the following permissions on
   every channel: View Channel, Read message history. If you want to send level up messages into a channel, it'll also
   need the Send Messages and Embed Links permissions. For granting role rewards, the bot will need to have the Manage
   roles permission. The highest role of the bot will also need to be higher than the role the bot needs to assign.
3. If you are transferring from another system, you can [manage user XP and levels manually](#manage-levels) and manually
   transfer XP and levels from your old system.
4. There are plenty of other features included that can be used to encourage activity on your server, such
   as [Multiplication channels and roles](#multiplicators) and [live leaderboards](#live-leaderboard), which require
   additional setup, but you don't need to configure them to use the module.
5. You can also customize messages and adjust other options in your [configuration](#configuration).

## Example: a level system with role rewards for a gaming server {#example}

You want chat and voice activity to count, keep spam channels out and let members earn roles:

| Setting                                  | Value                          | Effect                                                         |
| ---------------------------------------- | ------------------------------ | -------------------------------------------------------------- |
| XP given at least / at most for messages | `25` / `65`                    | Each counted message gives a random amount in this range.      |
| Cooldown                                 | `60000`                        | At most one message per minute counts (value in milliseconds). |
| XP given per Voice Minute                | `0.5`                          | 30 XP per hour in voice.                                       |
| Level Reward roles                       | `5` → @Member, `20` → @Veteran | Roles at level 5 and 20.                                       |
| Only keep highest Level-Role             | on                             | @Veteran replaces @Member.                                     |
| Blacklisted Channels                     | #bot-commands                  | No XP there.                                                   |
| Level-Up-Channel                         | #level-ups                     | Level-up messages do not interrupt the chat.                   |

The roles from "Level Reward roles" then work everywhere Discord uses roles: give @Veteran access to a channel, or require it for a [giveaway](/docs/custom-bot/modules/community/giveaways#example).

## What works together with levels? {#interplay}

- **Giveaways:** there is no level requirement in `/gmanage start`. Require a level reward role instead.
- **[Live messages](/docs/custom-bot/modules/community/live-messages):** a self-updating message can show the highest level and the number of members with XP.
- **Info commands:** the user information of the bot includes level and XP.
- **[Custom Commands](/docs/custom-commands/bot-modules):** flows can react to level-ups and grant or change XP, for example XP for reacting in an introduction channel.
- **[Weekly Activity](/docs/custom-bot/modules/community/weekly-activity):** levels only add up over time. For a weekly ranking, use Weekly Activity next to it.
- **[Economy](/docs/custom-bot/modules/community/economy-system):** there is no built-in link between XP and money. A flow can add one.

## Usage {#usage}

- After [setting up the module](#setup), users will start receiving XP for sending messages and for spending time in
  voice channels.
- Message XP has a cooldown (1500 ms by default), and messages from bots give no XP. By default, a message is worth
  between 25 and 65 XP and a minute in voice 0.5 XP.
- Once a user reaches a threshold based on your [customizable leveling formula](#level-curves), they will level up to
  the next level. You
  can [configure](#configuration) rewards, like roles, for reaching specific levels.
- Users can check their and other user's current XP and see how much XP is required to level up using
  [`/profile`](#commands). A full leaderboard with the XP of all users is available with [`/leaderboard`](#commands) or
  an [always accurate version of it can be sent into a channel](#live-leaderboard).
- To manually adjust the XP and level of any user on your server, use the [`/manage-levels`](#commands) commands
  after [enabling cheats in your configuration](#configuration).

### Live leaderboard {#live-leaderboard}

Instead of having your users run [`/leaderboard`](#commands) every time they want to see the users with the most levels,
you can enable a Live Leaderboard. This is a channel with a message in it, which will be updated to the
current leaderboard every five minutes. This means that users won't have to run any commands or visit a webpage to see
the best users in their server. They can also click on "Show my level" to view their own level, instead of executing
the [`/profile`](#commands) command. The response will only be visible to the user themselves.

To enable the live leaderboard, set the "Live Leaderboard-Channel" in your [configuration](#configuration) to a
channel on your server on which the bot has the Send Message, View Message History and View Channel permissions. For the
best results, set up your channel in a way in which users won't be able to send messages into this channel. Once
configured, [reload your configuration](/docs/scnx/guilds/bots/#basics) and the bot will send a message into the channel
which will be edited every 5 minutes going forward.

![Screenshot of a live leaderboard from the ScootKit Server](@site/docs/assets/custom-bot/modules/levels/live-leaderboard-en.png)

### Daily activity stats {#daily-stats}

The `/profile` embed shows today's message count and today's voice time alongside the lifetime totals, so members can see their current-day activity at a glance. The daily counters reset at midnight in the bot's configured timezone.

### Level messages {#level-up-messages}

When a user levels up a level, a level message will be sent by default. You can [configure](#configuration) in which
channel the level up message should be sent (if none is configured, it will be sent into the current channel). You can
also [configure](#configuration) that no level up messages should be sent or level up messages should be limited to
level ups with [level rewards](#level-rewards).

There are two types of level ups: With and without [level rewards](#level-rewards), internally called "normal" level
ups (without any level rewards) and "with-reward" (for level ups with message rewards). Due to the reward aspect, both
types have separate configuration fields.

By default, the level up configuration from the [message configuration](#configuration-strings) will be used. However,
you can also enable the "Random messages" configuration field in your [module configuration](#configuration-config) in
which case a message will be selected from
the [random level-up messages configuration file](#configuration-random-levelup-messages) based on their type. This
feature is particularly useful to make leveling fun on servers as level up messages are unique and not repeating. If no
random messages are available for any given required type, the bot will fall back to the configuration in your message
configuration file.

In addition to the [global parameters](/docs/custom-bot/global-parameters) and `%newLevel%` / `%role%`, level-up messages (both the channel message and the role-reward variant, including random and selected level-up messages) support these placeholders:

| Placeholder        | Value                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------- |
| `%xpGained%`       | The XP awarded for the action that triggered the level up.                             |
| `%xpType%`         | Whether the level up came from a `Message` or from `Voice` activity.                   |
| `%totalXP%`        | The user's total XP after the level up.                                                |
| `%nextLevelXP%`    | The XP required to reach the next level.                                               |
| `%totalMessages%`  | The user's lifetime message count.                                                     |
| `%messagesToday%`  | The user's message count for the current day (resets at midnight in the bot timezone). |
| `%voiceTimeToday%` | The user's voice time for the current day (resets at midnight in the bot timezone).    |

Additionally, you might want to adjust the level up message for a specific level. This is possible in
the [Selected messages configuration file](#configuration-special-levelup-messages). If any user reaches a level
included
in this configuration file, the message configured in this file will be used, regardless of the level up type. This is
particularly useful if you have levels that you want to have special level up messages. It can also come handy if have a
level reward that is
not offered through the [level rewards](#level-rewards) system of this module and want to explain your reward in the
level up message.

### Level simulator {#level-simulator}

The amount of XP a user needs to reach a specific level is dependent on [your level curve](#level-curves) and
your [leveling configuration](#configuration). To make it easier to select the right level curve (or
even [design your own](#custom-level-curve)), we have included a Level-Simulator below. Simply enter the values
from [your configuration](#configuration) to see how much XP is needed to reach a specific message and how many messages
an average user needs to do so. [XP for Voice Channels](#voice-xp) won't be taken into account.

<LevelSimulator />

### XP for Voice Channels {#voice-xp}

Every minute a user spends in a voice channel with other members, they will receive a [configurable](#configuration)
amount of XP.
No XP will be given if they are alone in their channel (bots don't count), are muted or deafened, or are in a Stage channel. Numbers will be rounded and XP will be
given every 15
minutes or when the user leaves the channel. This incentivizes your members to become active and engaged in voice
channels and prevents abuse of the system.

By default, level up messages will be sent into the text channel of the voice channel the user is connected to, but you
can provide a separate channel in your [configuration](#configuration), if you want.

### Level curves {#level-curves}

A leveling curve is used to calculate the amount of XP needed to reach a specific level on your server. You can think of
it as a formula that is used to calculate this XP amount. Your choice of a level curve greatly affects, in addition to
your [leveling configuration](#configuration), how hard it is for
users to level up on your server.

We include three different leveling curves in the bot, but you can also [provide your own](#custom-level-curve).

The following level formulas are available:

- **Default Linear** curve (selected by default): Every level costs the same amount of additional XP. It is the easier
  of the two linear curves and a good start for most servers.\
  The formula is $f(x) = 750x$ (where $x$ is the level to be calculated), so it scales linearly.
- **Easy Linear** curve: Despite its name, this curve needs **more** XP than the Default Linear curve from level 2 on.
  It also scales linearly, but each level costs $1250$ XP instead of $750$.\
  The formula is $f(x) = 750x + ((x-1) * 500)$.
- **Exponentiation** curve: This level curve allows users a very easy start but gets much harder at higher levels.\
  The formula is $f(x) = 350 * (x-1)^2$ (where $x$ is the level to be calculated), so it scales quadratically.
- **Custom formula**: You can enter any mathematical formula to be used for full customizable. You can find more
  information in the [custom level curve](#custom-level-curve) section.

If you are wondering what the formulas mean or want to design your own, we have more details in
the [custom level curve](#custom-level-curve) section.

While choosing a level curve might seem difficult, starting with the **Default Linear** curve works well for most
servers. If leveling is too fast, switch to the **Easy Linear** or the **Exponentiation** curve. You can also keep your
curve and adjust the [XP amounts](#configuration) instead. Try different configurations and level curves in our
[level simulator](#level-simulator).

Here, you can see the level curves in comparison:

![Level curves plotted using Geogebra. In red, you can see the Exponentiation curve. In blue, you can find the Easy Linear curve. The Default Linear curve is plotted in green.](@site/docs/assets/custom-bot/modules/levels/level-curves.png)

> **Level curve comparison**: In red, you can see the Exponentiation curve. In blue, you can find the Easy Linear
> curve. The Default Linear curve is plotted in green. You can also open
> this [in Geogebra](https://www.geogebra.org/calculator/bwgc6dvp) where you can play around more and
> render [your own level curve](#custom-level-curve) for comparison.

### Custom level curve {#custom-level-curve}

You can enter a custom level curve in your [configuration](#configuration).

The level formula is a mathematical representation of your level curve. The result of the formula will return the number
of XP needed for a specific level $x$. For example, to calculate level $15$ with our default linear
curve ($f(x) = 750 * x$), you would enter $15$ instead of $x$ into this level formula. This would result
in $f(15) = 750 * 15 = 11,250$, meaning that $11,250$ XP is required to reach level $15$.

To design your own level formula, you'll need to enter your own mathematical formula. This formula should only use
the $x$ variable (and no other variables) which shall mean the level to be calculated. The result of the formula should
be the required XP to reach
this level x (your variable).

Examples of valid custom level curves: `x*750` (our Default Linear curve), `x*750+((x-1)*500)` (our Easy Linear
curve), `350 * (x-1)^2` (our Exponentiation curve).

### Level rewards {#level-rewards}

When a user reaches a specific level, you might want to give them a role to reward their activity. This is particularly
useful to reward active users with new permissions on your server, change the color of their username or to show their
level in their profile.

To use this feature, first create the roles you want to give when users reach a specific level. After
this, [adjust your configuration](#configuration) with these roles as described below.

In the first field of the "Level Reward roles" configuration option, enter the level at which the user should receive the
role. In the second field, select the role that should be granted to the user:

![Screenshot of the SCNX Dashboard level rewards configuration](@site/docs/assets/custom-bot/modules/levels/level-rewards-en.png)

By default, level roles "stack" which means that a user can have multiple level roles. To disable this
behavior and enforce that a user can only have one level role at a time, enable "Only keep highest Level-Role" in
your [configuration](#configuration).

### Multiplicator channels and roles {#multiplicators}

By default, every user and channel has a multiplication factor of 1. To reward users with specific roles (such as server
boosters), you can increase their role multiplicator. You could also increase the channel multiplicator of a channel
that you'd like to increase activity in.

The amount of XP given for each message is calculated by the following formula (where `XPAmount` is selected randomly
based on your [configuration values](#configuration)):\
`XP = XPAmount * ChannelMultiplicator * RoleMultiplicator`\
This means that messages without any multiplicators will receive only the `XPAmount` xp, as both the
`ChannelMultiplicator` and `RoleMultiplicator` are 1.

To configure role multiplicators, open your [configuration](#configuration) and add an element to the "XP Multiplication
Roles" field. There, select the role you want to assign a multiplicator in the first field to and enter the
multiplicator factor in the second field. If a user has any of the configured roles, their `RoleMultiplicator` factor
will increase.
If a user has more than one of the roles configured in this field, the factors
of every role will be multiplied together. Because of this, we recommend to avoid setups where users have multiple multiplication
roles.

The role multiplicators of any given user can be viewed using the [`/profile`](#commands) command.

In addition to the role multiplier, you can also configure a channel multiplier. To do this, open
your [configuration](#configuration) and add
an element to the "XP Multiplication Channels" field.
There, select the channel you want to assign a multiplicator in the first field to and enter the
multiplicator factor in the second field. If a user sends a message in a channel with a configured multiplication
factor, the `ChannelMultiplicator` factor will be set to the configured factor.

> **Example 1** : A user has one role that has been configured with factor $5$. No channel multipliers apply. Their XP
> value for this message is 50,
> but because of the factor five role, $250$ XP ($= 50 * 5 * 1$) will be given.\
> **Example 2**: Another has three roles, each configured with the factors $5$, $2$ and $3$ respectively. No channel
> multipliers apply. Their XP value for their message is also 50,
> but because of the total factor of ($5 * 2 * 3 = 30$), $1,500$ XP ($= 50 * 30 * 1$) will be given.\
> **Example 3**: A third user has one role that has been configured with the factor $1.5$. A channel multiplier of $1.9$
> applies. Their XP value for this message is 50,
> but because of the role factor $1.5$ and the channel factor $1.9$, $142.5$ XP ($= 50 * 1.5 * 1.9$) will be given.

You can enter any floating point decimal that you want, but as you can see from these examples, using values between $1$
and $2$ yield the best results as these do not drastically increase the XP amount compared to numbers above $2$. Setups
like this also work nicely if you have users with multiple multiplication roles.

To discourage specific roles or channels from chatting (such as a spam channel), consider entering a value below $1$ as
a multiplier, which will decrease the amount of XP given. For example, if a channel has a multiplicator factor of $0.5$
users will only receive half as much XP there as in other channels. You can also [configure](#configuration) channels or
categories that should be excluded from leveling completely.

### Inactivity decay {#inactivity-decay}

Inactivity decay is an optional feature that makes members who stopped being active slowly lose XP and levels. This
keeps your [leaderboard](#live-leaderboard) focused on recent activity, so newer members can catch up. It is disabled by
default and does not change anything on your server until you enable it in the "Inactivity decay" category of
your [configuration](#configuration-config).

A member counts as inactive if they have not gained any XP, neither from messages nor from
[voice channels](#voice-xp). Once a member has been inactive for longer than the grace period, the bot applies one decay
step per interval. For example, with a grace period of 30 days, an interval of 7 days and a loss of 5 percent, a member
who stops chatting loses 5 percent of their XP after 30 days, and again every 7 days after that.

You can choose how much XP is lost in every step:

| Type of decay             | Effect of one decay step                                        |
| ------------------------- | --------------------------------------------------------------- |
| Percent of the current XP | The member loses the configured percentage of their current XP. |
| Fixed amount of XP        | The member loses the configured amount of XP.                   |
| Number of levels          | The member drops the configured number of levels.               |

Good to know:

- Decay is checked once per hour, but a member never loses more than one step per interval - even if the bot was offline
  for a while.
- As soon as a member gains XP again, decay stops. XP that was already lost is not restored.
- XP never drops below the "Lowest level" you configure. The level shown to members is used, so the "Start with Level
  0?" option is respected.
- Members with one of the "Roles exempt from decay" never lose XP. The same applies to members with a "Blacklisted
  roles" role from your [configuration](#configuration-config).
- [Level reward roles](#level-rewards) are updated automatically after decay, so members lose roles of levels they no
  longer have.
- Members are not notified when they lose XP, and members who left your server are skipped.
- Members whose XP was set with an [administrator command](#manage-levels) but who never earned any XP themselves are
  not affected until they earn XP for the first time.
- Members at the maximum level count as active when they chat.
- Existing members start counting as active on the day the feature becomes available on your server, so enabling it
  never makes everyone lose XP at once.

### Manage user XP and levels on your server {#manage-levels}

- `/manage-levels reset-xp` resets the XP of a user or of the whole server. It is always available.
- With the "Cheats" option [enabled in your configuration](#configuration), `/manage-levels edit-level` adds, removes
  or sets the level of a user, and `/manage-levels edit-xp` does the same for XP. We recommend keeping this option
  disabled, as this creates a fairer leveling system without admin interference.

See [administrator commands](#commands-administrator) for who can use these commands.

We suggest keeping interference with the level system to a minimum. If users notice discrepancies in XP values of
administrators, they might accuse your server of being rigged and move to servers where they trust the leveling system.
Because of this, we recommend [configuring](#configuration) your level system in a way, in which staff-only channels are
excluded from leveling and keeping the cheats option disabled, to prevent Administrators from tampering with your level
system (and by extension, the trust of your community).

## Commands {#commands}

<SlashCommandExplanation />

### User commands {#commands-user}

These commands can be used by users on your server.

| Command                                  | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/profile `                              | Display your profile, including XP, level, role multipliers (if any), and today's message count and voice time.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `/profile [user:<User>]`                 | Display the profile of a user, including their XP, level, role multipliers (if any), and today's message count and voice time.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `/leaderboard [sort-by:<levels\|xp>]`    | Display the leaderboard of the server, sorted by either XP or levels, based on either [your configuration](#configuration) or the `sort-by` parameter provided. The reply is ephemeral - only the user who ran the command sees it.                                                                                                                                                                                                                                                                                               |
| `/calculate-level level:<Integer>`       | _Opt-in. Only available if "Enable /calculate-level command" is enabled in the [configuration](#configuration-config)._ Shows the configured level formula, the XP required to reach the given level, and how many messages (min/avg/max) are needed. When [voice XP](#voice-xp) is enabled, also reports the voice-channel minutes required. The input level matches what users see in `/profile` (respects the "Start with Level 0?" setting). Targets above the configured maximum level are rejected when the cap is enabled. |
| `View Level Profile` (user context menu) | View a user's level and XP. Works like `/profile user:<User>`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Administrator commands {#commands-administrator}

By default, `/manage-levels` is visible to members with the Moderate Members permission. `/manage-levels reset-xp` is
always available, the `edit-xp` and `edit-level` commands need the "Cheats" [configuration option](#configuration).

| Command                                                       | Description                                                                                                                                                       |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/manage-levels reset-xp [confirm:<Boolean>]`                 | Resets the XP on the whole server, if the `confirm` parameter is being passed.                                                                                    |
| `/manage-levels reset-xp user:<User> [confirm:<Boolean>]`     | Resets the XP of a user, if the `confirm` parameter is being passed.                                                                                              |
| `/manage-levels edit-level add user:<User> value:<Value> `    | Adds a number of levels (`value`) to the levels of a user.                                                                                                        |
| `/manage-levels edit-level remove user:<User> value:<Value> ` | Removes a number of levels (`value`) from the levels of a user.                                                                                                   |
| `/manage-levels edit-level set user:<User> value:<Value> `    | Sets the number of levels (`value`) for of a user.                                                                                                                |
| `/manage-levels edit-xp add user:<User> value:<Value>`        | Adds a number of XP (`value`) to the XP of a user.                                                                                                                |
| `/manage-levels edit-xp remove user:<User> value:<Value>`     | Remove a number of XP (`value`) from the XP of a user.                                                                                                            |
| `/manage-levels edit-xp set user:<User> value:<Value>`        | Sets the number of XP (`value`) a user has.                                                                                                                       |
| `Set User XP` (user context menu)                             | Set a user's XP. Opens a form asking for the value. Works like `/manage-levels edit-xp set`. Requires the Administrator permission and the "Cheats" option.       |
| `Set User Level` (user context menu)                          | Set a user's level. Opens a form asking for the value. Works like `/manage-levels edit-level set`. Requires the Administrator permission and the "Cheats" option. |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

As all modules on SCNX, our leveling modules allows you to fully customize its behavior. To allow easier configuration,
we have split up the configuration into multiple files:

- [Main Module Configuration](#configuration-config), where you can configure XP amounts, level curves, level rewards,
  and much more.
- [Message Configuration](#configuration-strings), where you can adjust messages and module appearance.
- [Random level up messages](#configuration-random-levelup-messages), where you can add messages that will be randomly
  chosen from when the user levels up.
- [Selected level up messages](#configuration-special-levelup-messages), where you can overwrite the level up message
  for specific levels.

### Module Configuration {#configuration-config}

In this configuration file, you can configure how much XP users should be receiving when sending messages and how your
level system should behave. You
can [open this file in your dashboard](https://scnx.app/glink?page=bot/configuration?file=levels|configs/config).

| Field                                                         | Description                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| XP given at least for messages                                | This amount of XP will be given at least for each message sent. Default: 25.                                                                                                                                                                                                                                |
| XP given at most for messages                                 | This amount of XP will be given at most for each message sent. Default: 65.                                                                                                                                                                                                                                 |
| XP given per Voice Minute                                     | How many XP will be given to users per minute when they are in a voice channel with other members. Supports floating point values. More information in the [Voice XP](#voice-xp) section.                                                                                                                   |
| Cooldown                                                      | In milliseconds, how much time has to pass before a user gets XP for another message. This avoids rewarding spam. Default: 1500.                                                                                                                                                                            |
| Type of the leveling curve                                    | The level curve that should be used for your level system. More information in the [level curve](#level-curves) section.                                                                                                                                                                                    |
| Custom Level Formula (if enabled)                             | Your custom leveling formula. More information in the [custom level formula](#custom-level-curve) section.                                                                                                                                                                                                  |
| Which Level-Up-Messages should get sent?                      | If this is set to "all" all [level messages](#level-up-messages) will be sent. If you set this to the "only-role-rewards" option, level up messages will only be sent if a level up includes a [level reward](#level-rewards). If you set this to "none", no level up messages will be sent at all.         |
| Level-Up-Channel                                              | By default, level up messages will be sent into the channel the user achieved the level up in. You can select a channel in which level up messages should get sent instead here.                                                                                                                            |
| Leaderboard-Sort-Category                                     | By default, the [`/leaderboard`](#commands) command will include users categorized by levels. If this is undesired, select the XP option to have the command output sorted by XP instead.                                                                                                                   |
| Blacklisted Channels                                          | Add channels or categories here that should be excluded from leveling. Users can't earn XP for messages sent in these channels or categories.                                                                                                                                                               |
| Level Reward roles                                            | Configure level rewards at specific levels here. First field: Level, Second Field: Role. More information in the [Level Rewards](#level-rewards) section.                                                                                                                                                   |
| XP Multiplication Roles                                       | Allows you to configure roles that have a higher multiplication factor than normal (default value is 1). Learn more in the [Multiplicator channels and roles](#multiplicators) section.                                                                                                                     |
| XP Multiplication Channels                                    | Allows you to configure channels that have a higher multiplication factor than normal (default value is 1). Learn more in the [Multiplicator channels and roles](#multiplicators) section.                                                                                                                  |
| Only keep highest Level-Role                                  | If enabled, all previous level roles a user had will get removed, when they advance to a new level.                                                                                                                                                                                                         |
| Rest Level on leave                                           | If enabled, all levels and the XP of a user will be deleted when they leave your server.                                                                                                                                                                                                                    |
| Random messages                                               | If enabled, random level messages will be used instead of the default configured level message. Learn more in the [level message](#level-up-messages) section.                                                                                                                                              |
| Live Leaderboard-Channel                                      | If set, the bot will send a [Live Leaderboard](#live-leaderboard) into this channel.                                                                                                                                                                                                                        |
| Maximum amount of users displayed in live leaderboard Channel | This is the maximum amount of users displayed in the Live Leaderboard channel. /leaderboard will still show the full leaderboard.<br/>Default: 15, at most 25.                                                                                                                                              |
| Start with Level 0?                                           | By default, users start with Level 1. If you enable this option, all users will start with level zero. This is only a cosmetic setting and as such can be applied retroactively. [Level formulas](#level-curves) will still use the levelling system starting at one, but this won't be displayed to users. |
| User Display Mode                                             | How users are shown in the leaderboard and the live leaderboard: "Mention (default)", "Tag" (the username, recommended for large servers) or "Nickname".                                                                                                                                                    |
| Blacklisted roles                                             | Roles that are excluded from leveling. Users with any of these roles won't receive XP for sending messages.                                                                                                                                                                                                 |
| Enable maximum level?                                         | If enabled, users will stop leveling up after reaching the configured maximum level.                                                                                                                                                                                                                        |
| Maximum level                                                 | _Only visible if "Enable maximum level?" is enabled._<br/>The highest level a user can reach. Users will stop gaining levels (but may still gain XP) after reaching this level. Default: 200.                                                                                                               |
| Enable /calculate-level command                               | If enabled, server members can use the [`/calculate-level`](#commands-user) command to calculate the XP and number of messages (and voice minutes, if applicable) required to reach a specific level based on the configured level curve and XP-per-message range.                                          |
| Cheats                                                        | To manage [levels and XP manually](#manage-levels), enable this option. This makes your level system unfair, if abused by admins.                                                                                                                                                                           |
| Enable inactivity decay?                                      | If enabled, members who have not earned any XP for a while slowly lose XP and levels. Level reward roles are updated accordingly. Existing members count as active from the moment this update is installed. More information in the [Inactivity decay](#inactivity-decay) section.                         |
| Grace period (days)                                           | _Only visible if "Enable inactivity decay?" is enabled._<br/>How many days a member can go without earning XP before they start losing XP.                                                                                                                                                                  |
| Days between decay steps                                      | _Only visible if "Enable inactivity decay?" is enabled._<br/>Once the grace period is over, inactive members lose XP once every this many days.                                                                                                                                                             |
| Type of decay                                                 | _Only visible if "Enable inactivity decay?" is enabled._<br/>How the amount below is applied in each decay step: "Percent of the current XP", "Fixed amount of XP" or "Number of levels".                                                                                                                   |
| Decay amount                                                  | _Only visible if "Enable inactivity decay?" is enabled._<br/>Percent, XP or number of levels lost per decay step, depending on the type of decay.                                                                                                                                                           |
| Lowest level                                                  | _Only visible if "Enable inactivity decay?" is enabled._<br/>Decay never takes a member below this level. Uses the displayed level, so it respects the "Start with Level 0?" setting.                                                                                                                       |
| Roles exempt from decay                                       | _Only visible if "Enable inactivity decay?" is enabled._<br/>Members with any of these roles never lose XP due to inactivity.                                                                                                                                                                               |

### Message configuration {#configuration-strings}

In this configuration file, you can configure the message of this module and adjust other module appearance settings.
You
can [open this file in your dashboard](https://scnx.app/glink?page=bot/configuration?file=levels|configs/strings).

| Field                          | Description                                                                                                                                                                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| User not found                 | This message gets sent if someone tries to check the profile of a user who has never sent a message and doesn't have a profile yet.                                                                                                                                      |
| Embed                          | This configuration option adjusts how the [`/profile`](#commands) command should look. You can change the embed field values, the embed color, and more.                                                                                                                 |
| Leaderboard Embed              | This configuration option adjusts how the [`/leaderboard`](#commands) command should look. You can adjust the embed field values, the embed color, and more.                                                                                                             |
| Level-Up message               | This will be the [level up message](#level-up-messages) when a user levels up to a level without a level role reward. Please note that this setting won't be used if you enable the "Random messages" in the [configuration](#configuration-config).                     |
| Level-Up message with reward   | This will be the [level up message](#level-up-messages) when a user levels up to a level with a level role reward that the user receives. Please note that this setting won't be used if you enable the "Random messages" in the [configuration](#configuration-config). |
| Live leaderboard embed         | This configuration option adjusts how the [live leaderboard embed](#live-leaderboard) should appear to users. You can adjust embed values, the embed color and more.                                                                                                     |
| Live leaderboard button answer | Below the [live leaderboard](#live-leaderboard) a button will be added that allows users to check their own level and XP. This configuration option allows you to adjust the response of the bot when the button gets used.                                              |

### Random level up messages configuration {#configuration-random-levelup-messages}

In this configuration file, you can add [level-up messages](#level-up-messages) that one will be selected randomly from
if you have enabled the "Random messages" configuration in your [configuration](#configuration-config). Every
configuration option represents a message that can be selected randomly. You
can [open this file in your dashboard](https://scnx.app/glink?page=bot/configuration?file=levels|configs/random-levelup-messages).

| Field   | Description                                                                                                                                                                                                                                                                                                     |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type    | This will configure when this message may be selected randomly. If set to `normal` it can be used for level ups without role rewards associated with the level. If set to `with-reward`, the message will only be used when a level has a role reward (this will also allow the use of the `%role%` parameter). |
| Message | This message will be used if this configuration object has been selected randomly.                                                                                                                                                                                                                              |

### Selected level up messages configuration {#configuration-special-levelup-messages}

In this configuration file, you can overwrite the [level-up messages](#level-up-messages) for specific levels. You
can [open this file in your dashboard](https://scnx.app/glink?page=bot/configuration?file=levels|configs/special-levelup-messages).

| Field   | Description                                                       |
| ------- | ----------------------------------------------------------------- |
| Level   | Level that the message should get overwritten for.                |
| Message | This message will be sent when the configured level gets reached. |

## Troubleshooting {#troubleshooting}

<details>
<summary>My users are leveling up too slowly / too fast.</summary>

How many XP users are receiving depends on [configuration](#configuration), and at which points they level up
can be adjusted with a [level curve](#level-curves). Please adjust these options to meet your needs. After changing a
level curve, users might level up faster / slower initially - to fix this,
consider [resetting your leveling system](#manage-levels).

</details>

<details>
<summary>Level up messages are not being sent.</summary>

To send level up messages, the bot requires the "Send messages" permission in the channel the level up message should be
sent into. For most cases, the bot requires this permission to every channel XP will be granted in (unless
you [configure](#configuration) a separate level up channel). If you are using [level up rewards](#level-rewards), the
bot also requires the "Manage role" permissions and the highest role of the bot should be above the role the bot should
assign as a reward.

</details>

<details>
<summary>My users do not receive XP.</summary>

To give users XP for being in a voice channel and for sending messages, make sure that the bot has the "View channel",
"Read message history" and "Connect to voice channel" permission on every channel XP should be given for. Otherwise, no
XP can be given as the bot can't see the message / voice channel.

</details>

<details>
<summary>My live leaderboard is not being sent or update correctly.</summary>

The [live leaderboard](#live-leaderboard) can only be sent if the bot has the permissions "View channel",
"View message history" and "Send messages" in the configured leaderboard channel. Also, make sure that the message is no longer than 1024 characters. Otherwise, set the value 'Maximum number of users in the live leaderboard channel' to a lower value in the [configuration](#configuration).

</details>

<details>
<summary>Members are not losing XP.</summary>

Make sure that "Enable inactivity decay?" is turned on in the [configuration](#configuration-config). Decay only starts
after the grace period has passed without the member earning any XP, and only one step is applied per interval, so it
can take a while until the first loss. Members with a "Roles exempt from decay" or "Blacklisted roles" role, members who
reached the "Lowest level" and members who left your server are never affected. Read more in the
[Inactivity decay](#inactivity-decay) section.

</details>

## Why do members get no XP in voice channels? {#no-voice-xp}

A member only collects voice XP while all of this is true:

- At least one other person, not a bot, is in the same channel.
- The member is neither muted nor deafened.
- The channel is not a Stage channel and not in "Blacklisted Channels".
- The member has none of the "Blacklisted roles".
- "XP given per Voice Minute" is above `0`.

The XP arrives every 15 minutes and when the member leaves the channel, so it does not show up right away.

## Stored data {#data-usage}

The following data is being stored about every user who sent at least one eligible message on your server:

- The unique Discord User-ID of the member who sent the message.
- The number of XP the user has.
- The number of eligible messages the user has sent.
- The current level of the user.
- Metadata about the entry (date when created and last updated).

You can delete the data about a user by using the [`/manage-levels reset-xp`](#manage-levels) command with the `user`
parameter. To delete all data about every user, use the command without the `user` parameter.
Alternatively, to remove all data stored by this
module, you can also [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
