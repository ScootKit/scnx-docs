---
title: "Ping-Protection module: commands and settings"
sidebar_label: "Ping-Protection"
description: "Covers protected and whitelisted users, roles and channels, AutoMod blocking, mute and kick rules with role-based thresholds, the user panel and retention."
---

# Ping-Protection

Protect specific members and roles against unwanted pings with support for whitelisted channels, Discord's AutoMod integration and moderation capabilities with a custom ping message.

<ModuleOverview moduleName="ping-protection" />

## Features {#features}

- Protect specific users and roles from being pinged by unauthorized members.
- Automatically protect all users who have a protected role if enabled.
- Whitelist specific users, roles, and channels (including whole channel categories) that are exempt from ping
  protection.
- Optionally use Discord's native AutoMod to block messages containing protected pings before they are sent.
- Configurable moderation actions (mute or kick) when a user pings protected members/roles too many times, with
  optional [role-based ping thresholds](#role-thresholds) per action.
- [A user panel](#user-panel) to have a quick overview of that user's ping and moderation history with the ability to delete categorised stored data about the user.
- Configurable data retention policies for ping history and moderation logs.
- Keep user logs & data after they left the server (or not) with a customizable time.

## Setup {#setup}

1. [Enable the module](https://scnx.app/glink?page=bot/modules?query=ping-protection) on your server.
2. Open the [General Configuration](#configuration-general) and add the users and/or roles you want to protect.
3. Configure any whitelisted users, roles, and/or channels that should be allowed to ping protected roles/members. Setting a whitelisted category is supported, and makes all (new) channels inside that category automatically whitelisted. Voice channels are also supported (chats in the vc's).
4. Optionally you can use Discord's native AutoMod feature to block messages before they are sent. This can be enabled by enabling 'Enable automod' in the configuration.
5. Optionally configure [moderation actions](#configuration-moderation) to automatically punish users who repeatedly ping protected members.
6. Optionally configure [data storage](#configuration-storage) to configure if you want to store pings history. 
7. Make sure the bot has `View Channel`, `Send Messages`, and `Embed Links` permissions in channels where protected members/roles might be pinged. When using AutoMod, the bot also needs the `Manage Server` permission. For moderation actions, the bot needs the `Time out members` (for mutes) and `Kick, Approve and Reject Members` (for kicks) permissions. *We recommend granting your bot the `Administrator` permission to avoid having to configure individual permissions.*

## Usage {#usage}

Once set up, the module works automatically:

- When a user pings a protected member or role, the bot sends a warning message in the channel.
- If AutoMod is enabled, the message is blocked before it is sent, and the user sees a custom block message.
- Pings are recorded in the user's history. If configured moderation thresholds are reached, the bot automatically mutes or kicks the user. *Note: Pings history can be disabled, which also means moderation actions don't work. This can be useful if you want to keep the module simple.*

### View a user's ping- or moderation history {#user-history}

When [ping history](#configuration-storage) is enabled, you can view a user's ping history by using the following command:
- `/ping-protection user history`
And view a user's moderation actions history by using the following command:
- `/ping-protection user actions-history`

### Protected and whitelisted lists {#lists}

Use `/ping-protection list protected` to see all **protected users and roles**.
Use `/ping-protection list whitelisted` to see all **whitelisted users, roles, and channels**.

### Temporarily toggling protection status {#protection-toggle}

When you allow protected members to toggle their protection status in [the configuration](#configuration), protected members can use the `/ping-protection toggle` command to temporarily toggle their protection status. This allows pings in the meantime, and lets them toggle it right back on using the same command.
This is especially useful for protected members who don't mind being pinged for a period of time.
To prevent abuse and forgetfulness, the protection is automatically toggled back on after 24h, if not manually re-enabled before that time.

### User panel {#user-panel}

The ping protection module offers a simple user panel which opens an ephemeral panel showing a quick overview and user information at a quick glance without using multiple commands. These are the exact features in the user panel:

- **User overview:** A quick summary of the ping history and moderation actions of the user.
- **Ping history:** Just like the `/ping-protection user history` command, this shows every recorded ping which the user sent with a link to the message. If AutoMod is enabled, there's no link, instead a text saying "Blocked by AutoMod".
- **Moderation history:** Just like the `/ping-protection user actions-history` command, this shows every moderation action taken against the user, including which action type was taken, the reason, timestamp and mute duration if applicable.
- **Data deletion:** This is an exclusive page to the user panel and allows administrators to delete the user's ping history, moderation actions history or all stored data for the user. To access the data deletion page, the user musthave the `Administrator` permissions.

*Note: The user panel is limited to users with the `Administrator` and `Manage Server` permissions, while the data deletion page is limited to users with the `Administrator` permissions. The panel can also only be accessed when the [ping history](#configuration-storage) is enabled.*

### Data deletion and cooldowns {#data-deletion}

The [data-deletion page](#user-panel) exposes three actions: delete the **ping history**, delete the **moderation history**, or
**delete all stored data** for the user. The full wipe additionally clears the user's leaver record, requires the
moderator to have **`Administrator`** permission, and prompts a confirmation step before it runs.

After any deletion, a single cooldown is set on that user that blocks every deletion category until it expires:

- Partial deletion (ping history only or moderation history only): **24 hours**.
- Full deletion: **168 hours (7 days)**.

While a cooldown is active, attempting any deletion on that user shows the cooldown's expiry timestamp. Automatic
retention-based deletion (see [Data Storage](#configuration-storage)) is unaffected by these cooldowns.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                             | Description                                                  |
| --------------------------------------------------- | -------------------------------------------------------------|
| `/ping-protection user panel user:<User>`           | Open the unified [user panel](#user-panel)                   |
| `/ping-protection user history user:<User>`         | Open a paginated view of the user's ping history.            |
| `/ping-protection user actions-history user:<User>` | Open a paginated view of moderation actions taken against the user.                                                                                                                |
| `/ping-protection list protected`                   | View all protected users and roles.                          |
| `/ping-protection list whitelisted`                 | View all whitelisted roles, channels, and users.             |

*📃Note: All `/ping-protection user` commands are hidden for a better user experience when `pings history` is disabled. Additionally, `/ping-protection user history` and `/ping-protection user actions-history` require the `Moderate Members` permission to avoid everyone being able to use this command.*

### Context menu actions {#context-menu-actions}

The following actions are also available by right-clicking a user (or long-pressing on mobile) and selecting **Apps**. They are turned off by default, see [Setting up context menu commands](/docs/custom-bot/commands#context-menus).

| Action                    | Type | Description                                                                                        | Default permission |
| ------------------------- | ---- | -------------------------------------------------------------------------------------------------- | ------------------ |
| `View Ping History`       | User | Shows the user's ping history, like `/ping-protection user history`.                               | Moderate Members   |
| `View Moderation History` | User | Shows the moderation actions taken against the user, like `/ping-protection user actions-history`. | Moderate Members   |

## Configuration {#configuration}

### General Configuration {#configuration-general}

In this configuration file, you set up the protection and ping rules, whitelists, AutoMod settings and the warning message. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=ping-protection%7Cconfigs/configuration).

| Field                                 | Description                                                                                                                                                                                                                                                                                  |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Protected Roles                       | Roles that are protected from pings.                                                                                                                                                                                                                                                         |
| Protect all users with protected role | If enabled, all users with at least one protected role are protected, even if not listed individually.                                                                                                                                                                                       |
| Protected Users                       | Specific users who are protected from pings.                                                                                                                                                                                                                                                 |
| Whitelisted Roles                     | Roles that are allowed to ping protected members/roles.                                                                                                                                                                                                                                      |
| Whitelisted Channels                  | Channels (and channel categories) where pings to protected members/roles are ignored. Adding a category whitelists every channel under it. See [AutoMod and category exemptions](#automod-categories) for the AutoMod caveat.                                                                |
| Whitelisted Users                     | Specific users whose pings to protected members/roles are ignored.                                                                                                                                                                                                                           |
| Allow Reply Pings                     | If enabled, replying to a protected user's message (with mention enabled) is allowed.                                                                                                                                                                                                        |
| Self-Ping configuration               | Choose what happens when a protected user pings themselves: get punished, ignored, or receive fun easter eggs. Fun easter eggs also includes a special easter egg that has a 1% chance of appearing. This setting does not apply while AutoMod is enabled, because AutoMod takes precedence. |
| Enable AutoMod                        | If enabled, the bot uses Discord's native AutoMod to block messages with pings to protected members/roles.                                                                                                                                                                                   |
| AutoMod Log Channel                   | The channel where AutoMod alerts are sent. It is recommended to use a private channel. Only applies if AutoMod is enabled.                                                                                                                                                                   |
| AutoMod Block Message                 | The message shown to users when their message is blocked by AutoMod.                                                                                                                                                                                                                         |
| Warning Message                       | The message sent in the channel when a user pings a protected member or role. Supports `%target-name%`, `%target-mention%`, `%target-id%`, and `%pinger-id%` message parameters.                                                                                                             |

### Moderation Actions {#configuration-moderation}

In this configuration file, you set up automatic punishments for repeated pings. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=ping-protection|configs/moderation).

You can configure multiple punishment rules, each with its own threshold and action.

| Field                             | Description                                                       |
| --------------------------------- | ------------------------------------------------------------------|
| Pings to trigger moderation       | The default number of pings required to trigger this moderation action.|
| Type of ping                      | The type of pings required that would trigger your moderation action.|
| Enable role-based ping thresholds | If enabled, you can manage your role-based [ping thresholds](#role-thresholds).|
| Role-based ping thresholds        | Per-role threshold overrides for this rule. [More about role-based ping thresholds](#role-thresholds)|
| Use a custom timeframe            | If enabled, you can set a custom timeframe for this rule in which the pings must occur.                                                                                                  |
| Custom timeframe                  | The timeframe in which the pings must occur, use formats like 7d for 7 days and 4w for 4 weeks. Short values are also accepted, like 30s for 30 seconds.                                   |
| Action                            | The punishment to apply: mute or kick.                            |
| Mute Duration                     | How long to mute the user in minutes. Only applies when the action type is mute.|
| Enable action logging             | If enabled, a customizable message is sent in the channel when a moderation action is taken.                                                                                               |
| Action log message                | The message sent when a user is punished. Supports `%pinger-mention%`, `%pinger-name%`, `%action%`, `%pings%`, `%timeframe%`, and `%duration%` message parameters.             |

#### Role-based ping thresholds {#role-thresholds}

Each moderation rule can override its default `Pings to trigger moderation` value per role. Common use cases:

- Give trusted roles a higher tolerance (e.g. moderators get a threshold of 50 instead of 10).
- Apply a stricter rule to a specific role (e.g. new members trigger the rule sooner).
- **Exempt a role entirely** from this rule by setting its threshold to `0`.

If a member has multiple roles with configured thresholds, the value of their **highest configured role** is used.
A role with threshold `0` always wins, even over a higher role with a non-zero value, so an exempted role overrides
any other configured role.
*We recommend setting your role-based ping threshold in a logical order to avoid having members with a higher role that has lower limits than a lower role with higher limits.*

If `Enable role-based ping thresholds` is off, the rule's default value applies to everyone.

### AutoMod and category exemptions {#automod-categories}

Channel categories can be added to the **Whitelisted Channels** list and automatically exempt every channel under
them from protected pings, even new channels that get added. *This is very useful for ticket categories.*

When **AutoMod is enabled**, however, Discord's native AutoMod cannot exempt channels by category. The bot still
forwards the category exemption to its own ping checks (so no ping is logged and no moderation action is taken in
that channel), but AutoMod will continue to **block the message itself** and post the configured AutoMod block
message. To fully bypass AutoMod in a category, add each individual text channel to the whitelist instead.
*This is a **Discord limitation** and unfortunately out of our control.*

Additionally, AutoMod has character limits to protections and whitelists. *This means that your amount of protected members can be limited with AutoMod.* This is a limit of 1000 characters. Each user takes ~21 chars, which means there's palce for **about 47 protected members** with Discord's AutoMod.

### Data Storage {#configuration-storage}

In this configuration file, you configure data retention policies. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=ping-protection|configs/storage).

| Field                                           | Description                                        |
| ----------------------------------------------- | ---------------------------------------------------|
| Enable Ping History                             | If enabled, the bot keeps a history of pings to enforce moderation actions. **_This is required for moderation actions!_**                                                |
| Ping History Retention                          | How long to keep ping history, in weeks (minimum 4, maximum 96). This is also the timeframe used for moderation actions (unless a custom timeframe is set).                  |
| Delete all the pings in history after timeframe | If enabled, all ping history for a user is deleted when the retention period expires, instead of only the oldest entries. This is useful if you want to treat the data history timeframe as a complete wipe to start fresh.                                                                          |
| Moderation Log Retention                        | How long to keep moderation action records, in months (minimum 1, maximum 24).                                                                                           |
| Keep user logs after they leave                 | If enabled, the bot keeps data about users after they leave the server.                                                                                                |
| Leaver Data Retention                           | How long to keep data after a user leaves, in days (minimum 1, maximum 60). Only applies if leaver data retention is enabled.                                         |

## Troubleshooting {#troubleshooting}

In this module, issues can often appear when permissions are set incorrectly, hierarchy issues and more. Please make sure to check and try the steps below. If your issue is not listed, or the steps mentioned here did not fix your issue, feel free to contact [our support team](https://scnx.app/help).

<details>
    <summary>The warning message is not being sent after a protected member/role is pinged.</summary>
    <ul>
        <li>Make sure your bot has the 'View channel', 'Send messages', 'View message history' and 'Embed links' permissions so the bot can send (embed) messages in the channel.</li>
        <li>Make sure the pinged role or member is actually protected in the <a href="#configuration-general">general configuration</a>.</li>
        <li>Make sure the user is not whitelisted, or has a whitelisted role.</li>
        <li>Make sure the user did not ping in a whitelisted channel.</li>
    </ul>
</details>

<details>
    <summary>AutoMod is not blocking the messages.</summary>
    <ul>
        <li>Make sure your bot has the 'Manage server' permissions so it can make an AutoMod rule.</li>
        <li>Make sure that AutoMod is actually enabled in the <a href="#configuration-general">general configuration</a>.</li>
        <li>Make sure that the custom block message is not longer than 150 characters.</li>
        <li>The bot might be facing a rate limit from Discord, consider waiting a few minutes and then restarting the bot.</li>
    </ul>
</details>

<details>
    <summary>The user is not being punished.</summary>
    <ul>
        <li>Make sure your <a href="#configuration-moderation">moderation actions</a> are correctly set up.</li>
        <li>Make sure that the user met the pings threshold in the set timeframe. Older logs might be deleted because they are too old according to your data retention, or the user might have older pings outside your custom timeframe for the set punishment.</li>
        <li>If the rule has <a href="#role-thresholds">role-based ping thresholds</a> enabled, check whether the user's highest configured role has a custom threshold or is set to <code>0</code> (exempt).</li>
    </ul>
</details>

<details>
    <summary>I am getting this error when punishing: I cannot punish (user) because their role is higher than or equal to my highest role.</summary>

    This happens because the highest role of the user who pinged is higher than (or the same as) the highest role of the bot. To fix this, put your bot's highest role higher than the highest role of most users. It is recommended to put your bot's highest role in a position near the top.

</details>

<details>
    <summary>I am getting this error when punishing: Missing Permissions.</summary>
    <ul>
        <li>Make sure your bot has the 'Time out members' and 'Kick, Approve and Reject Members' permissions to mute and kick members.</li>
        <li>Make sure the user the bot is trying to punish does not have administrator permissions.</li>
    </ul>
</details>

## Stored data {#data-usage}

The following data is being stored by this module:

| Data                                    | Reason for storage                                                                                                                                                                                                                                          | When this is stored/used                                                                                                                             |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| User ID                                 | This is stored from both the pinger, the protected user(s) and the pinged user. This is stored so the bot knows who pinged who, and who are protected from pings. This is also used to check who toggled their protection status and keeps that in mind.                                                        | When someone pings a protected user, when a moderation action needs to be done, when the user history is viewed and when the user leaves the server. |
| Message URL                             | This is stored so the bot knows the link to the message where a ping occurred.                                                                                                                                                                              | When someone pings a protected user/role and when viewed in history. If the message was blocked by AutoMod, it shows "Blocked by AutoMod".           |
| Role ID                                 | This is stored so the bot knows if someone has a protected or whitelisted role.                                                                                                                                                                             | When configured and set and when a user/role is being pinged to check it                                                                             |
| Time and date for a ping                | This is stored so the bot knows when a message containing a ping towards a protected user or role was sent - this is showcased in the user history                                                                                                          | When a protected ping occurs and when viewed in history.                                                                                             |
| Moderation action type                  | This is stored so the bot knows which action types exist, and are used in [moderation actions](#configuration-moderation).                                                                                                                                  | When set up, when a moderation action should be done and when history is viewed.                                                                     |
| Moderation reason and duration          | This is stored so the bot knows why and how long a moderation action was done - this is showcased in the user history.                                                                                                                                      | When set up, when a moderation action should be done and when history is viewed.                                                                     |
| Time and date for the moderation action | This is stored so the bot knows when the moderation action was done - this is showcased in the user history.                                                                                                                                                | When a moderation action should be done and when history is viewed.                                                                                  |
| Time and date of the user leaving       | This is stored so the bot knows when a user left the server - this is showcased in the logs and uses the configuration to know when to automatically delete the user logs depending on the [leaver retention](#configuration-storage) in the configuration. |
| Ping Type                               | This is stored so the bot (and you) knows what type of ping occurred. | When checking ping history, moderation actions checks the ping types to moderate accordingly. |
| Disabled until                          | Checks until when the protection has been toggled off. | When a member toggles their protection and to check when the protection should be turned back on. |

Data is automatically deleted based on the configured retention periods. You can also delete data for a specific
user through the data-deletion page of the [`/ping-protection user panel`](#user-panel) command, with separate
options for the ping history, the moderation history, or all stored data; see
[Data deletion and cooldowns](#data-deletion). To remove all data stored by this module,
[purge the module database](/docs/custom-bot/additional-features#reset-module-database).
