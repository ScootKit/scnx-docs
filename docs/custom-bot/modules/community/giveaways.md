---
title: "Discord giveaways: commands, entry requirements and reroll"
sidebar_label: "Giveaways"
description: "Start a Discord giveaway with /gmanage: require a role or new messages, give extra entries, hand out a winner role, reroll winners and fix failed entries."
inline_guides: [discord-giveaway-bot]
---

# Giveaways

Run giveaways on your Discord server: start one with `/gmanage start`, members join with a button, and the bot draws the winners when the time is up. You can require a role or a number of new messages, give certain roles extra entries, hand out a role to winners and reroll.

:::tip Step-by-step guide
New to giveaways? Our [Discord giveaway guide](https://scnx.xyz/guides/discord-giveaway-bot) walks you through your first one.
:::

<ModuleOverview moduleName="giveaways" />

## Example: a giveaway for active, levelled members {#example}

You give away a game key once a month and only want members who take part in the community. This setup does that:

| Where                                                               | Setting         | Value                | Effect                                         |
| ------------------------------------------------------------------- | --------------- | -------------------- | ---------------------------------------------- |
| [Levels](/docs/custom-bot/modules/community/levels), "Reward Roles" | level `10`      | @Active              | Members get the role when they reach level 10. |
| Giveaways, "Multiple entries"                                       | @Server Booster | `2`                  | Boosters have 3 entries instead of 1.          |
| Giveaways, "Message Count Mode"                                     | `blacklist`     | #bot-commands, #spam | Messages there do not count.                   |
| Giveaways, "Win roles"                                              |                 | @Winner              | Winners get the role.                          |
| Giveaways, "Send DM-message to winner"                              |                 | on                   | Winners also get a DM.                         |

Then start it:

`/gmanage start channel:#giveaways prize:Game key duration:7d winner-count:2 required-role:@Active required-messages:20`

Members can enter once they have the @Active role **and** have written 20 messages since the giveaway started. They check their count with `/gmessages`. After 7 days the bot draws 2 winners. If a winner does not answer, run `/gmanage reroll` with `winner-count:1` and `prevent-duplicates:True`.

## What giveaway requirements are possible, and what is not? {#limits}

`/gmanage start` offers two requirements: one required role and a number of new messages. There is no command option for:

- **A minimum level.** Use a [level reward role](/docs/custom-bot/modules/community/levels#configuration-config) and require that role.
- **Account age, server join date or invites.** There is no invite condition. You can require a role that your team or another system gives out. Don't give extra entries for invites: that is against Discord's rules, see the caution below.
- **Several required roles.** The command takes one role.
- **Editing a running giveaway or starting one later.** End it with `/gmanage end` and start a new one. To start giveaways on a schedule, a [Custom Commands flow](/docs/custom-commands/bot-modules) has a step that creates giveaways.

Other things to know:

- Only messages written **after** the giveaway started count towards `required-messages`.
- A giveaway that runs out while the bot is offline is drawn when the bot starts again.
- Requirements are checked again at the draw, so members who lost the role or left the server cannot win.

## Features {#features}

- Run sweepstakes and raffles on your server.
- Require members to send a specified amount of new messages to enter a giveaway (you can also white- / blacklist
  channels in which messages count).
- Require your members to have specified roles to enter a giveaway.
- Let users with configured roles skip the requirements of giveaways.
- Grant additional entries to members with configured roles.

## Setup {#setup}

1. By default only members with the `Manage Messages` permission can use `/gmanage`. You can change this with [command permissions](/docs/custom-bot/slash-commands).
2. Make sure that the bot has the `View Channel`, `Send Messages`, `Embed Links` and `Read Message History` permissions in every channel that giveaways will be created in. If you use **Win roles**, it also needs `Manage Roles` and a role above them.
3. Giveaways can be started in text and announcement channels. In announcement channels, the parameters for the number of entries and participants show a "not supported" note instead of a number.

## Usage {#usage}

As a giveaway manager, you can:

- Create a new giveaway with [`/gmanage start`](#commands).
- End a giveaway early with [`/gmanage end`](#commands).
- Randomly select new winners for an already ended giveaway with [`/gmanage reroll`](#commands).

Your users can view their current progress towards giveaway message requirements with [`/gmessages`](#commands).

Giveaway requirements (like role or new message count requirements) are evaluated at the time of join and displayed to
users. When drawing winners, requirements are always
reevaluated again, meaning that users who have - for example - lost their role after joining the giveaway, won't be able
to win.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                                                                                                                                                                 | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/gmessages`                                                                                                                                                                            | Using this command, your users can view their progress towards current message requirements of currently running requirements.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `/gmanage start channel:<Channel> prize:<Text> duration:<TimeDuration> winner-count:<Number> [required-messages:<Number>] [required-role:<Role>] [sponsor:<User>] [sponsorlink:<Text>]` | Starts a new giveaway.<br/>Please make sure that the channel you want is [set up correctly](#setup). The prize can be anything you want, but please make sure you comply with your applicable laws and regulation. Next, you'll need to input the amount of users that will be drawn randomly. We recommend starting multiple giveaways for multiple prizes.<br/>Next, enter a duration. Once this duration has passed, the winners will be drawn automatically and the giveaway will end. You can enter the duration in the [duration format](/docs/custom-bot/additional-features#durations).<br/>Use optional parameters to add requirements to your giveaway:<ul><li>With `required-messages` you can require users to send a configured amount of messages before they can enter the giveaway.</li><li>Require users to have a role using `required-role` - users without this role won't be able to join the giveaway.</li><li>Use `sponsor` and `sponsorlink` to display an optional sponsor in the giveaway - you can always change your <a href="#configuration">configuration</a> to influence how giveaway messages will appear.</li></ul> |
| `/gmanage end msg-id:<GiveawayMessageID>`                                                                                                                                               | Ends a currently active giveaway early, drawing the winners after execution of the command.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `/gmanage reroll msg-id:<GiveawayMessageID> [winner-count:<Number>] [prevent-duplicates:<Boolean>]`                                                                                     | Selects a specified amount of new winners for a giveaway that has already ended. If `prevent-duplicates` is enabled, users who have already won in the original drawing or any previous reroll will be excluded from the new drawing. This works across unlimited rerolls - a user can only win once per giveaway when this option is active.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `/gmanage participants msg-id:<GiveawayMessageID>`                                                                                                                                      | Shows who entered a giveaway, visible only to you. Only available if **Enable /gmanage participants command** is turned on.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

`msg-id` suggests matching giveaways while you type. If fewer people are eligible than there are winners, only the eligible ones win. Entrants who left the server are not drawn, and a giveaway whose message was deleted cannot be drawn.

## Configuration {#configuration}

This module has multiple configuration files. Please review them below.

### Module configuration {#configuration-config}

:::caution
Rewarding users for invites using multiple entries to giveaways is in violation of
[Discord's Developer Policy](https://discord.com/developers/docs/policies-and-agreements/developer-policy) and
our [Terms of Service](https://scootk.it/scnx-tos); violations will lead to your server (and your account) being banned
from SCNX. Report abuse to [abuse@scnx.xyz](mailto:abuse@scnx.xyz).
:::

In this configuration file, you can configure
the functionality of this module. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=giveaways%7Cconfigs%2Fconfig).

| Field                                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giveaway Requirement Bypass Roles    | Users with these roles will be able to bypass requirements for giveaways and join any giveaway on your server.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Message Count Mode                   | Mode in which messages for giveaway requirement should get counted.<br/><ul><li><code>all</code>: In this mode, every message on your server will be counted toward giveaway requirements.</li><li><code>whitelist</code>: In this mode, only messages sent in configured channels (in the "Whitelist" field) will be counted towards requirements.</li><li><code>blacklist</code>: In this mode, messages will be counted in every channel on your server, unless the channel is configured in the blacklist configuration field.</li></ul> |
| Blacklist                            | _This field will only work if "Message Count Mode" was set to "blacklist"._<br/>Messages sent in one of these channels won't be counted towards the message count requirement of a giveaway.                                                                                                                                                                                                                                                                                                                                                 |
| Whitelist                            | _This field will only work if "Message Count Mode" was set to "whitelist"._<br/>Only messages sent in these channels will be counted towards the message count requirements of a giveaway.                                                                                                                                                                                                                                                                                                                                                   |
| Multiple entries                     | For every role configured here (that a user has) they will receive additional entries. By default, every user has one entry. For every one of their roles configured here, they can receive additional entries, depending on this configuration.<br/><ul><li>First field: Role ID</li><li>Second field: Amount of **additional** entries members with this role will receive.</li></ul>                                                                                                                                                      |
| Send DM-Message to winner            | If enabled, winners will receive a DM in addition to a ping in the giveaway channel when they win. You can configure the message in the [module messages](#configuration-strings) configuration file.                                                                                                                                                                                                                                                                                                                                        |
| Entry denied roles                   | Members with any of these roles cannot join giveaways.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Win roles                            | Roles given to every winner. They are not removed again when you reroll.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Show participants button             | Adds a "View participants" button to new giveaways. Anyone can press it, the list is only shown to them.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Enable /gmanage participants command | Adds the `/gmanage participants` subcommand for staff.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

### Module messages {#configuration-strings}

In this configuration file, you can configure how messages from this module should appear.
Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=giveaways%7Cconfigs%2Fstrings).

| Field                                     | Description                                                                                                                                                                                                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giveaway-Message                          | This message will be sent, when a new [giveaway is started](#usage) without any requirements. A button to join the giveaway will be added below the giveaway message.<br/>You can find all available parameters in your dashboard.                                                          |
| Giveaway-Message with requirements        | This message will be sent, when a new [giveaway is started](#usage) with requirements (such as required roles or required message count). A button to join the giveaway will be added below the giveaway message.<br/>You can find all available parameters in your dashboard.              |
| Requirement not passed message            | This message will be sent to a user that tries joining a giveaway but does not meet the requirements (such as required roles or required message count) to join.<br/>You can find all available parameters in your dashboard.                                                               |
| Giveaway-Message after the giveaway ended | The original giveaway message will be edited to this one when the giveaway has ended.<br/>You can find all available parameters in your dashboard.                                                                                                                                          |
| Win message                               | This message will be sent when a giveaway ends and will include the winners of the giveaway.<br/>You can find all available parameters in your dashboard.                                                                                                                                   |
| No winners message                        | This message will be sent when a giveaway ends, but there aren't any eligible winners.                                                                                                                                                                                                      |
| User has forbidden roles message          | Shown to members who try to join but have one of the **Entry denied roles**.                                                                                                                                                                                                                |
| Confirmation message                      | This message will be sent to a user when they join a giveaway and confirms their entry.<br/>You can find all available parameters in your dashboard.                                                                                                                                        |
| Already entered message                   | This message will be sent to a user when they try joining a giveaway, but already entered before. A button to leave the giveaway will be attached.<br/>You can find all available parameters in your dashboard.                                                                             |
| Button content                            | This is the content of the button displayed below giveaway messages. Clicking on this button allows users to join the giveaway.                                                                                                                                                             |
| Winner DM Message                         | _This will only work, if you have enabled the "Send DM-Message to winner" configuration option in the [module configuration](#configuration-config) configuration file._ <br/>This message will be sent to the winners via DM.<br/>You can find all available parameters in your dashboard. |

## Troubleshooting {#troubleshooting}

<details>
  <summary>The messages for entry requirements are not being calculated correctly</summary>
  <ul>
    <li>Make sure that you have configured the <a href="#configuration-config">counting mode</a> correctly.</li>
    <li>If you set "blacklist" as the counting mode: Make sure the channel you want messages to be counted in isn't <a href="#configuration-config">blacklisted</a>.</li>
    <li>If you set "whitelist" as the counting mode: Make sure the channel you want messages to be counted in is configured in the <a href="#configuration-config">whitelist</a>.</li>
    <li>Make sure the bot has <code>Read messages</code> and <code>View message history</code> permissions on the channel you want messages to be counted in.</li>
  </ul>
</details>

<details>
  <summary>Additional entries are not working correctly (/ entries are calculated wrongly)</summary>

First, Make sure that you have configured <a href="#configuration-config">additional entries</a> correctly.<br/>
Every user starts with one entry by default. For every role configured in the <a href="#configuration-config">additional entries</a> field they will receive additional entries. The amount received depends on your configuration. It's currently not possible to grant less than one additional entry to users.

</details>

<details>
  <summary>How does SCNX determine who wins? / Can I get a certificate of Authenticity? / Can giveaways be rigged?</summary>

When a giveaway ends (or a reroll is triggered) your bot will first evaluate the requirements (and with that recalculate their entries), ensuring that every user still meets them.
Every eligible user will then be added into a digital equivalent of a box. Users with <a href="#configuration-config">multiple entries</a> will be added to this box multiple times, depending on the amount of their entries.
Next, we will draw a user from the box. If this user already won in this drawing, we'll redraw until the amount of winners is correct.<br/><br/>
As server admins can manipulate winning changes, requirements and more, we're unable to generate a certificate of Authenticity or similar documentation. The giveaway organizer is required to comply with local laws and regulation, including our own <a href="https://scootk.it/scnx-tos">Terms of Service</a>. If you
think that a specific server is using our offering in a way that is not compliant, please report it to <a href="mailto:abuse@scnx.xyz">abuse@scnx.xyz</a> and we will take appropriate action.

</details>

## Why can a member not join my giveaway? {#cannot-join}

| What the member sees (default texts)                                                              | Cause                                                                                                | What to do                                                                       |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| "I am sorry but you did not pass the requirement-check for this giveaway." with a list            | The role or the message count is missing.                                                            | The list names what is missing. Message counts can be checked with `/gmessages`. |
| "You can't participate in giveaways on this server because you have one or more forbidden roles." | The member has one of the "Entry denied roles". This also beats "Giveaway Requirement Bypass Roles". | Remove the role or take it out of the setting.                                   |
| "You are already in this giveaway"                                                                | They joined before.                                                                                  | The reply has a button to leave the giveaway.                                    |

## Why did my giveaway not end or draw a winner? {#no-winner}

- **The giveaway message or its channel was deleted.** The bot cannot draw it then. Start a new giveaway.
- **Nobody who entered was still eligible.** The bot posts the "No winners message".
- **Fewer winners than expected.** There were fewer eligible members than `winner-count`.
- **Winners did not get the role.** The bot needs `Manage Roles`, and its role has to be above the win roles.

## Stored data {#data-usage}

For every giveaway the following data will be saved:

- A unique integer identifying the database entry
- The ID of the giveaway message
- The ID of the channel the giveaway has been started in, based on the [`channel`](#commands) command parameter
- The exact time the giveaway will end / has ended, based on the [`duration`](#commands) command parameter
- Whether the giveaway has ended yet
- The price of the giveaway, based on the [`prize`](#commands) command parameter
- The requirements of the giveaway (like which roles and how many messages are required, if enabled), based on
  your [command parameters](#commands)
- If the giveaway requires new messages for entry:
  - The amount of messages sent by every user after the giveaway has started
- Data about every valid entry to the giveaway:
  - ID of the user who entered the giveaway
  - The amount of entries they entered the giveaway with, based on your [configuration](#configuration)
  - Whether they entered the giveaway using the requirement skip [configuration option](#configuration)
- A list of previous winners (used for the prevent-duplicates reroll feature)
- The User ID of the sponsor (if not specified the creator) of the giveaway
- The provided link to the sponsor's website, based on the [`sponsorlink`](#commands) command parameter
- The amount of winners, based on the [`winner-count`](#commands) command parameter
- Metadata about the entry (date when created and last updated)

There is no way to remove a giveaway from the database (you can always delete the giveaway-message regardless). To
remove all giveaways, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).

## Use case {#use-cases}

- [Creator server with live alerts and giveaways](/docs/use-cases/creator-community)

Giveaways as part of a game night or meetup: [Run community events](/docs/use-cases/community-events).
