---
title: "Ping-Protection module: commands and settings"
sidebar_label: "Ping-Protection"
description: "Covers protected and whitelisted users, roles and channels, AutoMod blocking, mute and kick rules with role-based thresholds, the user panel and retention."
---

# Ping-Protection

Protect specific members and roles from unwanted mentions with configurable moderation actions.

<ModuleOverview moduleName="ping-protection" />

## When is it useful? {#use-case}

Members keep pinging your streamer or your owner for every small question. The ping gets blocked with an explanation, and repeat offenders get a short mute.

## Features {#features}

- Protect specific users and roles from being pinged by unauthorized members.
- Automatically protect all users who have a protected role if enabled.
- Whitelist specific users, roles, and channels (including whole channel categories) that are exempt from ping
  protection.
- Optionally use Discord's native AutoMod to block messages containing protected pings before they are sent.
- Configurable moderation actions (mute or kick) when a user pings protected members/roles too many times, with
  optional [role-based ping thresholds](#role-thresholds) per action.
- [Unified user panel](#user-panel) for viewing ping and moderation history and managing stored data, with
  per-category deletion cooldowns.
- Configurable data retention policies for ping history and moderation logs.
- Track users who leave and rejoin the server.

## Setup {#setup}

1. [Enable the module](https://scnx.app/glink?page=bot/modules?query=ping-protection) on your server.
2. Open the [General Configuration](#configuration-general) and add the users and/or roles you want to protect.
3. Configure any whitelisted users, roles, and/or channels that should be allowed to ping protected roles/members.
4. Optionally you can use Discord's native AutoMod feature to block messages before they are sent. This can be enabled by enabling 'Enable automod' in the configuration.
5. Optionally configure [moderation actions](#configuration-moderation) to automatically punish users who repeatedly ping protected members.
6. Make sure the bot has `View Channel`, `Send Messages`, and `Embed Links` permissions in channels where protected members/roles might be pinged. If using AutoMod, the bot also needs `Manage Server` permission. For moderation actions, the bot needs `Time out members` (for mute) and `Kick, Approve and Reject Members` (for kick).

## Usage {#usage}

Once set up, the module works automatically:

- When a user pings a protected member or role, the bot sends a warning message in the channel.
- If AutoMod is enabled, the message is blocked before it is sent, and the user sees a custom block message.
- Pings are recorded in the user's history. If configured moderation thresholds are reached, the bot automatically mutes or kicks the user.

### User panel {#user-panel}

`/ping-protection user panel` opens a single ephemeral panel for a user with a dropdown to navigate between four
pages:

- **Overview** - summary counts of stored pings and moderation actions.
- **Ping history** - every recorded ping with a timestamp and a link to the message (or "Blocked by AutoMod" when
  AutoMod intercepted it).
- **Moderation history** - every moderation action taken by the module against the user, including action type,
  reason, timestamp, and mute duration where applicable.
- **Data deletion** - lets you delete the ping history, the moderation history, or all stored data for the user
  separately.

The standalone commands `/ping-protection user history` and `/ping-protection user actions-history` remain
available; they open the same paginated history / actions view that the panel renders, but as a single page without
the navigation dropdown.

#### Data deletion and cooldowns {#data-deletion}

The data-deletion page is only available to members with the **Administrator** permission. It offers three actions:
delete the **ping history**, delete the **moderation history**, or
**delete all stored data** for the user. The full wipe additionally clears the user's leaver record and asks for
confirmation before it runs.

After any deletion, a single cooldown is set on that user that blocks every deletion category until it expires:

- Partial deletion (ping history only or moderation history only): **24 hours**.
- Full deletion: **168 hours (7 days)**.

While a cooldown is active, attempting any deletion on that user shows the cooldown's expiry timestamp. Automatic
retention-based deletion (see [Data Storage](#configuration-storage)) is unaffected by these cooldowns.

### Pausing your own protection {#toggle}

If **Allow protected members to toggle their protection status temporarily** is on (default), protected members can run
`/ping-protection toggle` to pause their protection for 24 hours. Running it again turns the protection back on. The
command can be used once per minute.

### Protected and whitelisted lists {#lists}

Moderators and administrators can view the lists.

Use `/ping-protection list protected` to see all **protected users and roles**.
Use `/ping-protection list whitelisted` to see all **whitelisted users, roles, and channels**.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                             | Description                                                                                                          |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `/ping-protection user panel user:<User>`           | Open the unified [user panel](#user-panel) with overview, ping history, moderation history, and data-deletion pages. |
| `/ping-protection user history user:<User>`         | Open a standalone, paginated view of the user's ping history (no panel navigation).                                  |
| `/ping-protection user actions-history user:<User>` | Open a standalone, paginated view of moderation actions taken against the user (no panel navigation).                |
| `/ping-protection list protected`                   | View all protected users and roles.                                                                                  |
| `/ping-protection list whitelisted`                 | View all whitelisted roles, channels, and users.                                                                     |
| `/ping-protection toggle`                           | Pause or resume your own protection. See [pausing](#toggle).                                                         |

By default, the history commands need the **Moderate Members** permission and the panel needs **Manage Server**. The
`user` commands only exist while **Enable Ping History** is on.

### Context menu actions {#context-menu-actions}

The following actions are also available by right-clicking a user (or long-pressing on mobile) and selecting **Apps**. They are turned off by default, see [Setting up context menu commands](/docs/custom-bot/commands#context-menus).

| Action                    | Type | Description                                                                                        | Default permission |
| ------------------------- | ---- | -------------------------------------------------------------------------------------------------- | ------------------ |
| `View Ping History`       | User | Shows the user's ping history, like `/ping-protection user history`.                               | Moderate Members   |
| `View Moderation History` | User | Shows the moderation actions taken against the user, like `/ping-protection user actions-history`. | Moderate Members   |

## Configuration {#configuration}

### General Configuration {#configuration-general}

In this configuration file, you set up the protection and ping rules, whitelists, AutoMod settings and the warning message. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=ping-protection%7Cconfigs/configuration).

| Field                                    | Description                                                                                                                                                                                                                   |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Protected Roles                          | Roles that are protected from pings.                                                                                                                                                                                          |
| Protect all users with a protected role  | On by default. All members with at least one protected role are protected, even if not listed individually.                                                                                                                   |
| Protected Users                          | Specific users who are protected from pings.                                                                                                                                                                                  |
| Whitelisted Roles                        | Roles that are allowed to ping protected members/roles.                                                                                                                                                                       |
| Whitelisted Channels                     | Channels (and channel categories) where pings to protected members/roles are ignored. Adding a category whitelists every channel under it. See [AutoMod and category exemptions](#automod-categories) for the AutoMod caveat. |
| Whitelisted Users                        | Specific users whose pings to protected members/roles are ignored.                                                                                                                                                            |
| Allow Reply Pings                        | Off by default. If enabled, replying to a protected user's message (with mention on) is allowed.                                                                                                                              |
| Self-Ping configuration                  | What happens when a protected user pings themselves: **Ignored** (default) or **Get punished like normal members**. Has no effect while AutoMod is on.                                                                        |
| Enable AutoMod                           | On by default. Uses Discord's native AutoMod to block messages with pings to protected members and roles.                                                                                                                     |
| AutoMod Log Channel                      | The channel where AutoMod alerts are sent. It is recommended to use a private channel. Only applies if AutoMod is enabled.                                                                                                    |
| AutoMod custom message for message block | The message shown to users when AutoMod blocks their message (up to 150 characters).                                                                                                                                          |
| Warning Message                          | The message sent in the channel when a user pings a protected member or role. Supports `%target-name%`, `%target-mention%`, `%target-id%`, and `%pinger-id%` message parameters.                                              |
| Automatically delete warning message     | On by default. Removes the warning after the **Automatic message deletion time** (default 30 seconds).                                                                                                                        |
| Kick punishment message                  | DM sent to members who are kicked. Supports `%reason%`, `%pings%`, `%timeframe%`, and `%guild-name%`.                                                                                                                         |
| Enable self-ping easter egg              | Off by default. Protected users who ping themselves get a fun reply instead; nothing is logged.                                                                                                                               |
| Enable bot-ping easter egg               | Off by default. A fun reply when someone pings the bot.                                                                                                                                                                       |
| Enable bot-history easter egg            | Off by default. A fun reply when someone checks the bot's own history.                                                                                                                                                        |

### Moderation Actions {#configuration-moderation}

In this configuration file, you set up automatic punishments for repeated pings. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=ping-protection%7Cconfigs/moderation).

You can configure multiple punishment rules, each with its own threshold and action.

| Field                                       | Description                                                                                                                                                                                                   |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pings to trigger moderation                 | Number of pings needed to trigger this action (default 10).                                                                                                                                                   |
| Type of ping                                | Count **Mentions**, **Reply pings**, or **Both** (default).                                                                                                                                                   |
| Enable role-based ping thresholds           | If enabled, exposes the **Role-based ping thresholds** field below. See [role-based thresholds](#role-thresholds).                                                                                            |
| Role-based ping thresholds                  | Per-role threshold overrides for this rule. Setting a role's value to `0` exempts members of that role from this action; for members with multiple configured roles, the value of their highest role is used. |
| Use a custom timeframe                      | Off by default. Without it, the rule counts pings within the **Ping History Retention**.                                                                                                                      |
| Custom timeframe                            | _Only with a custom timeframe._ For example `1h` or `7d`.                                                                                                                                                     |
| Action                                      | Mute (default) or kick.                                                                                                                                                                                       |
| Mute Duration (only if action type is MUTE) | Length of the mute in minutes (default 60).                                                                                                                                                                   |
| Enable action logging                       | If enabled, a message is sent in the channel when a moderation action is taken. When this is disabled, the configured action log message is also not sent.                                                    |
| Action log message                          | The message sent when a user is punished. Supports `%pinger-mention%`, `%pinger-name%`, `%action%`, `%pings%`, `%timeframe%`, and `%duration%` message parameters.                                            |

#### Role-based ping thresholds {#role-thresholds}

Each moderation rule can override its default `Pings to trigger moderation` value per role. Common use cases:

- Give trusted roles a higher tolerance (e.g. moderators get a threshold of 50 instead of 10).
- Apply a stricter rule to a specific role (e.g. new members trigger the rule sooner).
- **Exempt a role entirely** from this rule by setting its threshold to `0`.

If a member has multiple roles with configured thresholds, the value of their **highest configured role** is used.
A role with threshold `0` always wins, even over a higher role with a non-zero value, so an exempted role overrides
any other configured role.

If `Enable role-based ping thresholds` is off, the rule's default value applies to everyone.

### AutoMod and category exemptions {#automod-categories}

Channel categories can be added to the **Whitelisted Channels** list and automatically exempt every channel under
them from ping protection.

When **AutoMod is enabled**, however, Discord's native AutoMod cannot exempt channels by category. The bot still
forwards the category exemption to its own ping checks (so no ping is logged and no moderation action is taken in
that channel), but AutoMod will continue to **block the message itself** and post the configured AutoMod block
message. To fully bypass AutoMod in a category, add each individual text channel to the whitelist instead.

### Data Storage {#configuration-storage}

In this configuration file, you configure data retention policies. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=ping-protection%7Cconfigs/storage).

| Field                                                | Description                                                                                                                          |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Enable Ping History                                  | If enabled, the bot keeps a history of pings to enforce moderation actions. **_This is required when you have moderation actions!_** |
| Ping History Retention                               | How long to keep ping history, in weeks (4 to 96, default 12). Rules without a custom timeframe count pings within this time.        |
| Delete all the pings in history after the timeframe? | Off by default. When the retention period expires, the whole ping history of a user is deleted instead of only the oldest entries.   |
| Moderation Log Retention (Months)                    | How long to keep moderation action records (1 to 24, default 12).                                                                    |
| Keep user logs after they leave                      | If enabled, the bot keeps data about users after they leave the server.                                                              |
| Leaver Data Retention (Days)                         | How long to keep data after a user leaves (1 to 60 days, default 7). Only applies if **Keep user logs after they leave** is on.      |

## Example setup {#example}

Protect the creator, but let the team ping:

| Setting                     | Value              |
| --------------------------- | ------------------ |
| Protected Roles             | `Creator`          |
| Whitelisted Roles           | `Moderator`        |
| Whitelisted Channels        | `#ask-the-creator` |
| Enable AutoMod              | Enabled            |
| Allow Reply Pings           | Enabled            |
| Pings to trigger moderation | `3`                |
| Action / Mute Duration      | Mute, `30` minutes |

Punishments are listed in the module's own history (`/ping-protection user actions-history`). They do not create cases in [Moderation](/docs/custom-bot/modules/moderation/).

## What can it not do? {#limits}

- It cannot stop direct messages to the protected person.
- It protects against pings only, not against mentioning someone's name in plain text.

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
| User ID                                 | This is stored from both the pinger, the protected user(s) and the pinged user. This is stored so the bot knows who pinged who, and who are protected from pings.                                                                                           | When someone pings a protected user, when a moderation action needs to be done, when the user history is viewed and when the user leaves the server. |
| Message URL                             | This is stored so the bot knows the link to the message where a ping occurred.                                                                                                                                                                              | When someone pings a protected user/role and when viewed in history. If the message was blocked by AutoMod, it shows "Blocked by AutoMod".           |
| Role ID                                 | This is stored so the bot knows if someone has a protected or whitelisted role.                                                                                                                                                                             | When configured and set and when a user/role is being pinged to check it                                                                             |
| Time and date for a ping                | This is stored so the bot knows when a message containing a ping towards a protected user or role was sent - this is showcased in the user history                                                                                                          | When a protected ping occurs and when viewed in history.                                                                                             |
| Moderation action type                  | This is stored so the bot knows which action types exist, and are used in [moderation actions](#configuration-moderation).                                                                                                                                  | When set up, when a moderation action should be done and when history is viewed.                                                                     |
| Moderation reason and duration          | This is stored so the bot knows why and how long a moderation action was done - this is showcased in the user history.                                                                                                                                      | When set up, when a moderation action should be done and when history is viewed.                                                                     |
| Time and date for the moderation action | This is stored so the bot knows when the moderation action was done - this is showcased in the user history.                                                                                                                                                | When a moderation action should be done and when history is viewed.                                                                                  |
| Time and date of the user leaving       | This is stored so the bot knows when a user left the server - this is showcased in the logs and uses the configuration to know when to automatically delete the user logs depending on the [leaver retention](#configuration-storage) in the configuration. |

Data is automatically deleted based on the configured retention periods. You can also delete data for a specific
user through the data-deletion page of the [`/ping-protection user panel`](#user-panel) command, with separate
options for the ping history, the moderation history, or all stored data; see
[Data deletion and cooldowns](#data-deletion). To remove all data stored by this module,
[purge the module database](/docs/custom-bot/additional-features#reset-module-database).
