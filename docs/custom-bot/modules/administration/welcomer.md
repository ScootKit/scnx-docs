---
title: "Welcome and Boosts module: setup and settings"
sidebar_label: "Welcome and Boosts"
description: "Reference for the Welcome and Boosts module: welcome, leave and boost messages, join and boost roles, context commands, configuration fields and stored data."
---

# Welcome and Boosts

Simple module to say "Hi" to new members, give them roles automatically and say "thanks" to users who boosted.

<ModuleOverview moduleName="welcomer" />

## Features {#features}

- Welcome new members with custom messages (and dynamic images).
- Say bye to members who left your server.
- Thank users who boosted your server with custom messages and emotionally blackmail them by sending a message when they
  remove their boost.
- Add an unlimited amount of welcome, boost or leave messages in different channels.
- Automatically grant roles to new members and boosters.
- Let the bot use a random message to get some variety in your welcome, leave, boost and unboost messages.
- Automatically delete welcome-messages of members who left within 7 days after joining.
- Add a button below messages that allows your existing members to welcome users.

## Setup {#setup}

### Set up Welcome Messages {#setup-welcome-messages}

Welcome messages get sent every time a new member joins the server. You can add a welcome-button to these messages which
allows your existing members to welcome the new user. Additionally, if [enabled](#configuration-config), the message
will get deleted if the user leaves your server within seven days.

1. Create or select one of your channels in which the bot should send your message when a new member join. The bot has
   to have the "View channel", "Send messages" and "View message history" permissions on it.
2. Add the channel to
   the [channel configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels) using
   the "join" Message-Type
   and [configure it](#configuration-channels).
3. Configure the message:
   - If you want to use random messages, enable the "Random messages?" option, open
     the [random messages](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Frandom-messages)
     configuration file and [configure](#configuration-random-messages) the random messages with the Message-Type "
     join".
   - If you want to send the same message every time, use
     the [channel configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels)
     to [configure the message](#configuration-channels).

### Set up Boost / Unboost Messages {#setup-boost-messages}

Boost-Messages gets send when a user boosts the server _for the first time_ and the Unboost-Message will get send when a
user removes _all of their_ boosts from your server. This messages will not get resend if a user increases or decreases
the amount of boosts on your server due to
a [Discord API limitation](https://github.com/discord/discord-api-docs/discussions/3228#discussioncomment-1717560).

1. Create or select one of your channels in which the bot should send when a member boosts your server. The bot has
   to have the "View channel", "Send messages" and "View message history" permissions on it.
2. Add the channel to
   the [channel configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels) using
   the "Boost" or "Unboost" Message-Type
   and [configure it](#configuration-channels).
3. Configure the message:
   - If you want to use random messages, enable the "Random messages?" option, open
     the [random messages](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Frandom-messages)
     configuration file and [configure](#configuration-random-messages) the random messages with the Message-Type "
     boost" or "unboost".
   - If you want to send the same message every time, use
     the [channel configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels)
     to [configure the message](#configuration-channels).

### Set up Leave Messages {#setup-leave-messages}

Leave messages will get send every time a user leaves your server.

1. Create or select one of your channels in which the bot should send when a member leaves your server. The bot has
   to have the "View channel", "Send messages" and "View message history" permissions on it.
2. Add the channel to
   the [channel configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels) using
   the "leave" Message-Type
   and [configure it](#configuration-channels).
3. Configure the message:
   - If you want to use random messages, enable the "Random messages?" option, open
     the [random messages](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Frandom-messages)
     configuration file and [configure](#configuration-random-messages) the random messages with the Message-Type "
     leave".
   - If you want to send the same message every time, use
     the [channel configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels)
     to [configure the message](#configuration-channels).

### Setup Join or Boost Roles {#setup-join-roles}

:::caution
Currently, Join-Roles might overwrite or remove roles from users that have assigned themselves roles using Discord's
onboarding.
This issue is known and is being worked on.
:::

1. Open the [module configuration](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fconfig).
2. Select the desired roles in the [respective configuration fields](#configuration-config).

### Treat join roles as base roles {#base-roles}

If you enable **Treat join roles as base roles (auto-restore)** in the welcomer's main configuration, the bot treats every role under "Give roles on join" as a hard guarantee - every regular member is kept in possession of them.

When enabled, the bot enforces this in four ways:

1. **Instant re-add on manual removal.** If a moderator or admin removes one of the join roles from a member, the bot re-adds it within ~2 seconds. This means you cannot strip a join role from an individual user while this option is on - disable it first if you need to.
2. **Grant on holding-state release.** When a member is released from quarantine, Join Gate hold, or Anti-Join-Raid hold, the bot grants any missing join roles immediately.
3. **Grant on screening completion.** When a pending user completes Discord's membership screening, they receive the join roles (this already happens without the option; it remains correct with the option enabled).
4. **Daily sweep.** Every day at 03:00 UTC the bot iterates every cached server member and grants any missing join roles to regular members. An initial sweep also runs ~60 seconds after the bot starts up - this is what recovers join-role grants missed during downtime (e.g. users who completed membership screening while the bot was offline).

**Members never granted join roles via this feature:**

- Bots
- Members currently holding the moderation quarantine role
- Members with an active `QuarantineState` database record (covers in-flight quarantines and rejoins of previously-quarantined users)
- Members holding the Join Gate hold role (when Join Gate uses the "give role" action)
- Members holding the Anti-Join-Raid hold role (when Anti-Join-Raid uses the "give role" action)
- Pending users who haven't completed membership screening (unless "Immediately give roles" is also enabled)

**Race protection.** When the bot itself removes a join role during a moderation action (quarantine, Join Gate, Anti-Join-Raid), the audit log shows the bot as the executor. The base-roles feature checks the audit log before re-adding any role and skips bot-initiated removals. A post-grant watchdog also reverts the re-add if a quarantine role appears within 5 seconds afterwards, closing the worst-case race.

**Performance.** The daily sweep iterates only the member cache (populated by Discord via the gateway). It does not call Discord's "List Guild Members" endpoint, so it is safe on large servers. API calls are made only for members who actually need a missing role added.

## Usage {#usage}

After [setting up](#setup) the module, messages will get automatically sent every time the event gets triggered.

To allow your members to use a Welcome button, simply [enable this feature](#configuration-config) in your
configuration. Once done, new messages will have a (configurable) button. When this button is pressed by one of your
members, it will get inactive (= it can't be pressed by anyone another time) and a [configurable](#configuration-config)
message will get sent in the configured channel.

## Commands {#commands}

| Command                | Type                 | Description                                                                                                                                                                                                           |
| ---------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Assign Join Roles`    | User context command | Gives the selected member the configured join roles they are missing. Does nothing while the member is on hold (for example pending verification). Requires the **Manage Roles** permission.                          |
| `Check Welcome Status` | User context command | Shows the welcome and join role status of the selected member (only visible to you). Requires the **Manage Server** permission.                                                                                       |
| `Restore Base Roles`   | User context command | Gives the selected member their missing join roles back, like the automatic [base roles](#base-roles) feature. Only works if **Treat join roles as base roles** is enabled. Requires the **Manage Roles** permission. |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

This module is split in multiple configuration files. You can find them below.

### Channels {#configuration-channels}

In this configuration file, you can set up the channels in which this module is supposed to operate in and allows
configuration of these channels. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels).

:::info
This configuration file uses "Config-Elements". One Config-Element represents each channel that should receive messages
when a supported event is triggered. You can add a channel multiple times, this is especially required if you want to
send different event types in the same channel.
:::

Each Channel has the following configuration options:

| Field                                                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel                                                   | This is the channel the message will get sent in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Channel-Type                                              | Depending on this value, this particular Config-Element will represent the configuration for a specific event type (see [setup](#setup). The following options are available: <ul><li><code>join</code>: This Config-Element will be applied when a new member joins your server.</li><li><code>leave</code>: This Config-Element will be applied when a member leaves your server.</li><li><code>boost</code>: This Config-Element will be applied when a member boosts your server for the first time.</li><li><code>unboost</code>: This Config-Element will be applied when a member removes their last boost from your server.</li></ul> |
| Random messages                                           | If this option is enabled, the "Message" value will _NOT_ be applied. Instead, a [random message](#configuration-random-messages) with the same Channel-Type will get sent randomly.                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Message                                                   | This will be the message sent in this channel, if "Random messages" is not enabled. This option [supports dynamic image generation](https://scootk.it/imgen) to make your messages even more pretty ✨.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Welcome Button                                            | _This option is only available, when "Channel Type" is set to "join"_<br/>If enabled, a button will get added below each message. One other member can then click on this button, which will trigger the configured message to be sent.                                                                                                                                                                                                                                                                                                                                                                                                       |
| Welcome Button Content                                    | _Only visible if "Welcome Button" is enabled._<br/>This will be the content of the button added below messages. The value needs to be less than 100 characters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Channel in which the welcome-button should send a message | _Only visible if "Welcome Button" is enabled._<br/>This is the channel the welcome message will get sent in once another member presses the welcome button.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Welcome Button Message                                    | _Only visible if "Welcome Button" is enabled._<br/>This is the message that gets sent in the configured channel when another member presses the welcome button.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

### Module configuration {#configuration-config}

In this configuration file allows you to [set up welcome- and boost roles](#setup-join-roles) and configure other basic
features of this module. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fconfig).

| Field                                         | Description                                                                                                                                                                                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Give roles on join                            | These roles will be given to members who joined your server. This won't get applied retroactively, use the [massrole module](/docs/custom-bot/modules/tools/massrole) to do this.                                                            |
| Ignore bots?                                  | If enabled (this is highly recommended), welcome and leave messages won't get sent if the user joining or leaving is a bot.                                                                                                                  |
| Give additional roles on boost                | These roles will be given to members who boosted your server in addition to their boost-role assigned by Discord. The roles will get removed if the member removes all their boosts.                                                         |
| Immediately give roles                        | If enabled, join roles are assigned immediately when a user joins. If disabled, roles are assigned after the user completes Discord's onboarding (rules acceptance).                                                                         |
| Treat join roles as base roles (auto-restore) | When enabled, the bot guarantees every regular member holds all configured join roles via reactive re-adds and a daily sweep. See [Treat join roles as base roles](#base-roles) for the full list of exclusions and race-protection details. |
| Send DM on join                               | If enabled, the bot sends a direct message to new users when they join the server.                                                                                                                                                           |
| Join DM Message                               | _Only visible if "Send DM on join" is enabled._<br/>The message sent via DM to new users when they join your server.                                                                                                                         |
| Delete welcome message                        | If enabled, sent welcome messages will get deleted automatically if the user leaves your server within seven days after join.                                                                                                                |

### Random messages {#configuration-random-messages}

This configuration file will get used if a [configured channel](#configuration-channels) uses the "Random messages"
option. In this case, the bot will randomly select one of the messages configured in this file with the same type as
configured in the channel.

:::info
This configuration file uses "Config-Elements". One Config-Element represents a message which a specified type.
When [a channel](#configuration-channels) uses the "Random messages" option, a random message with the same type will
get selected.
:::

| Field        | Description                                                                                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Message-Type | _see the "Channel-Type" option in the [channel configuration](#configuration-channels)._                                                                                                                  |
| Message      | This is the message that gets send if this message object will get selected randomly. This option [supports dynamic image generation](https://scootk.it/imgen) to make your messages even more pretty ✨. |

## Troubleshooting {#troubleshooting}

This module is notoriously trick to troubleshoot, as its highly flexible and customizable design introduces a
complicated configuration structure. If none of the steps below help (please try them first!), you can always reach out
to our friendly staff at [scnx.app/help](https://scnx.app/help).

<details>
   <summary>A message is not being sent or the message is "Message not found".</summary>
   <ul>
      <li>Make sure your bot has the "View channel", "Send messages" and "View message history" permissions on the configured channel.</li>
      <li>Make sure a correct <a href="#configuration-channels">channel entry</a> is set up of the correct channel and correct event type.</li>
      <li>If you are using Random Messages: Make sure at least one <a href="#configuration-random-message">random message</a> is configured for this event-type. The message in the <a href="#configuration-channels">channel entry</a> will be ignored.</li>
      <li>If you are not using Random Messages: Make sure you have configured a valid message in your <a href="#configuration-channels">channel entry</a>.</li>
   </ul>
</details>

<details>
   <summary>I am experiencing issues with a dynamically generated image.</summary>

Please visit <a href="https://scootk.it/imgen">scootk.it/imgen</a>, as shown in the error image.

</details>

<details>
   <summary>No message is being sent when a user adds another boost to their existing server boost.</summary>

This happens due to a <a href="https://github.com/discord/discord-api-docs/discussions/3228#discussioncomment-1717560">Discord API limitation</a>. We cannot change this behavior.

</details>

## Stored data {#data-usage}

The following data will get stored for every configured welcome message every time a new member joins:

- A unique integer identifying the database entry
- The unique Discord User-ID of the member who just joined and triggered the welcome message
- The unique Discord Message-ID of the welcome message that got sent by the bot
- The unique Discord Channel-ID of the channel the welcome message got sent in by the bot
- The exact time the member joined the server
- Metadata about the entry (date when created and last updated)

This data will get used to delete the sent welcome messages if the user leaves the server within seven days after
joins (if [enabled](#configuration-config)). There is no way to stop the bot from storing data (as toggling this feature
should be retroactive), but the data won't get used unless the feature is enabled.

To remove all data, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
