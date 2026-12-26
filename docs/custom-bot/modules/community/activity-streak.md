---
title: "Discord activity streak bot: daily streaks and streak roles"
sidebar_label: "Activity Streaks"
description: "Set up daily, weekly or monthly activity streaks on Discord: streak roles, streak count in nicknames, leaderboard, restore, and why a streak was reset."
---

# Activity Streaks

An activity streak counts how many days, weeks or months in a row a member has written on your Discord server. The bot adds one for the first message of each period, resets the streak when a whole period is missed, and can hand out streak roles, show the count in nicknames and keep a live leaderboard.

<ModuleOverview moduleName="activity-streak" />

## What can I use activity streaks for on my server? {#use-case}

Streaks give members a reason to come back every day, for example in a study or language server where you want people to check in daily. A setup that works well for that:

| Setting                                    | Value                                              | Effect                                                   |
| ------------------------------------------ | -------------------------------------------------- | -------------------------------------------------------- |
| Streak Period                              | daily                                              | One message per day keeps the streak alive.              |
| Streak reward roles                        | `7` → @Regular, `30` → @Dedicated, `100` → @Legend | Members get a role after 7, 30 and 100 days in a row.    |
| Only keep highest streak role              | on                                                 | A member with 30 days has @Dedicated, not also @Regular. |
| Remove streak roles when a streak is lost? | off                                                | Earned roles stay after a break.                         |
| Show streak in nickname?                   | on                                                 | The current count is visible next to the name.           |
| Enable streak restore?                     | on                                                 | A member who missed a day can get the streak back once.  |
| Restore time limit (days)                  | `3`                                                | Restoring only works within 3 days of the loss.          |
| Live leaderboard enabled?                  | on, "Leaderboard channel" #streaks                 | Everyone sees who is in the lead.                        |

With these settings, a member who writes on Monday, Tuesday and Wednesday has a streak of 3. If they write nothing on Thursday, the streak ends. They can run `/streak restore` within 3 days to get the 3 days back.

## When does a streak day, week or month start and end? {#periods}

The activity streak module counts in calendar periods, not in "24 hours since your last message":

- **daily**: a day runs from 00:00 to 23:59 UTC. In Germany the new day starts at 01:00 in winter and 02:00 in summer.
- **weekly**: a week runs from Sunday to Saturday.
- **monthly**: calendar months.

One message per period is enough. More messages in the same period do not raise the streak. Lapsed streaks are reset shortly after the period changes and when the bot starts.

## What counts as activity, and do voice channels count? {#what-counts}

Only messages count for activity streaks. Voice channel time, reactions and messages from bots do not. Messages in "Ignored Channels" and from members with one of the "Ignored Roles" do not count either.

If streaks should be about something else, such as joining an event:

- turn on "Staff-managed streaks?" and let staff add points with `/streak add`. Each period still needs at least one addition, otherwise the streak ends.
- or use [Custom Commands with bot modules](/docs/custom-commands/bot-modules): a flow can add to a streak when something else happens on your server.

To rank members by messages and voice time together, use [Weekly Activity](/docs/custom-bot/modules/community/weekly-activity) or [Levels](/docs/custom-bot/modules/community/levels) instead.

## Features {#features}

- Track user activity streaks based on a configurable period (daily, weekly, or monthly).
- Streaks reset to zero if a user becomes inactive for a full period.
- Automatically assign roles as rewards when users reach specific streak milestones.
- Optionally keep only the highest-tier streak role on each user, removing lower tiers automatically as they advance.
- Optionally remove streak roles again when a member loses their streak or drops below a role's threshold.
- Optionally display the current streak count in a user's nickname.
- Staff-managed mode allows moderators to manually add and reset streaks instead of automatic tracking.
- Users can restore a lost streak once per loss (if enabled).
- Longest streak is tracked separately and never resets.
- Leaderboard showing the top 20 active streaks on your server.
- Optional live leaderboard: a message in a channel of your choice that updates itself whenever streaks change.
- Customizable streak emojis, including custom server emojis.
- Users can opt out of displaying their streak in their nickname.

## Setup {#setup}

1. [Enable the module](https://scnx.app/glink?page=bot/modules?query=activity-streak) on your server.
2. Open the [configuration](#configuration) and select your desired streak period (daily, weekly, or monthly).
3. If you want to use streak role rewards, create the roles on your server and configure them in the "Streak reward roles" field.
4. If you want the streak count to appear in nicknames, enable the "Show streak in nickname" option. Make sure the bot has the `Manage Nicknames` permission.
5. If you want to use staff-managed mode instead of automatic tracking, enable it and configure the staff roles.
6. If you want to change the streak emojis, set "Active streak emoji" and "Broken streak emoji". See [Streak emojis](#emojis).
7. If you want a live leaderboard, enable "Live leaderboard enabled?" and select a "Leaderboard channel". See [Live leaderboard](#live-leaderboard).

## Usage {#usage}

- In automatic mode, the bot tracks user activity based on messages sent. When a user sends a message during a new period, their streak is incremented. If they miss an entire period, their streak resets to zero.
- In staff-managed mode, staff members use [`/streak add`](#commands) to manually add streak points to users. Staff can add streaks to the same member repeatedly, even if the member's activity was already counted in the current period.
- Users can view their current and longest streak using [`/streak view`](#commands).
- If streak restoration is enabled, users who lost their streak can use [`/streak restore`](#commands) to recover it once. You can optionally set a time limit (in days) after which a lost streak can no longer be restored. Restoring keeps the higher of the current and previous streak, so a member who already started a new streak never loses progress.
- When a user reaches a streak count that matches a configured role reward, the role is automatically assigned.

## Streak emojis {#emojis}

The emoji shown next to streaks is configurable. "Active streak emoji" (default 🔥) is shown for active streaks, "Broken streak emoji" (default ❄️) is shown when a user has no active streak. Both are used in `/streak view`, and the leaderboards.

You can enter a Unicode emoji or a custom server emoji in the format `<:name:123456789012345678>`. The nickname suffix has its own setting, "Emoji in nicknames" (default 🔥). It only accepts Unicode emojis, because Discord cannot show custom emojis in nicknames.

## Live leaderboard {#live-leaderboard}

When "Live leaderboard enabled?" is turned on, the bot keeps one message in the "Leaderboard channel" that updates itself. It is refreshed whenever a streak changes and about every 5 minutes. Each row shows the rank, the user, the current streak (with the streak emoji), and the longest streak.

- Use "Leaderboard embed" to set the title, color, thumbnail, image, and description.
- "Maximum entries" sets how many users are shown (1 to 25).
- "User Display Mode" controls whether users are shown as tag, mention, or nickname.
- "Use Components V2 Layout" renders the leaderboard with Discord's Components V2 instead of a classic embed.
- "Clear User Messages" deletes messages from other users in the leaderboard channel on every refresh. This requires the bot to have the `Manage Messages` permission in that channel.

## Commands {#commands}

<SlashCommandExplanation />

| Command                             | Description                                                                                                                                                                                        |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/streak view [user:<User>]`        | View your own or another user's current and longest streak.                                                                                                                                        |
| `/streak add user:<User>`           | Manually add a streak point to a user. Only available in staff-managed mode. Requires a configured staff role.                                                                                     |
| `/streak remove user:<User>`        | Subtract one from a user's streak count. Useful for correcting mistakes without fully resetting. Only available in staff-managed mode. Requires a configured staff role.                           |
| `/streak reset user:<User>`         | Fully reset a user's streak, clearing both the current streak and any saved backup, and removing all streak-related roles. Only available in staff-managed mode. Requires a configured staff role. |
| `/streak restore [user:<User>]`     | Restore a previously lost streak. Only available if streak restoration is enabled. Can only be used once per streak loss, and only within the configured restore time limit (if one is set).       |
| `/streak leaderboard`               | Show the top 20 active streaks on the server. Available in both staff-managed and automatic modes.                                                                                                 |
| `/streak hide`                      | Toggle whether your streak is displayed in your nickname. Only available when nickname display is enabled and the "Allow users to hide streak from nickname?" option is turned on.                 |
| `View Streak` (user context menu)   | View a user's streak. Works like `/streak view`.                                                                                                                                                   |
| `Add Streak` (user context menu)    | Add to a user's streak. Opens a form asking for the amount. Works like `/streak add`. Requires a configured staff role and the Moderate Members permission.                                        |
| `Remove Streak` (user context menu) | Subtract one from a user's streak. Works like `/streak remove`. Requires a configured staff role and the Moderate Members permission.                                                              |
| `Reset Streak` (user context menu)  | Fully reset a user's streak. Works like `/streak reset`. Requires a configured staff role and the Moderate Members permission.                                                                     |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

In this configuration file, you can configure the module. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=activity-streak%7Cconfigs/config).

| Field                                      | Description                                                                                                                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Streak Period                              | How often users must be active to maintain their streak: daily, weekly, or monthly.                                                                                                               |
| Active streak emoji                        | Emoji shown for active streaks. Supports Unicode emojis and custom server emojis (e.g. `<:name:123456789012345678>`).                                                                             |
| Broken streak emoji                        | Emoji shown when a user has no active streak. Supports Unicode emojis and custom server emojis (e.g. `<:name:123456789012345678>`).                                                               |
| Emoji in nicknames                         | Emoji shown next to the streak count in nicknames. Unicode emojis only.                                                                                                                           |
| Staff-managed streaks?                     | If enabled, streaks are managed manually by staff instead of being tracked automatically from messages.                                                                                           |
| Staff roles (for staff-managed mode)       | Roles that are allowed to manage streaks using the add and reset commands. Only applies when staff-managed mode is enabled.                                                                       |
| Show streak in nickname?                   | If enabled, the bot appends the user's current streak count to their nickname.                                                                                                                    |
| Allow users to hide streak from nickname?  | If enabled, users can use `/streak hide` to toggle whether their streak is shown in their nickname. Only available when "Show streak in nickname" is enabled.                                     |
| Streak reward roles                        | Role rewards for reaching specific streak milestones. The key is the streak count and the value is the role to assign.                                                                            |
| Only keep highest streak role              | If enabled, lower streak roles are automatically removed when a user reaches a higher streak threshold, so each user only keeps the role for their current tier. If disabled, streak roles stack. |
| Remove streak roles when a streak is lost? | If enabled, streak reward roles are removed when a member loses their streak or their streak drops below a role's threshold. If disabled (default), earned reward roles are kept.                 |
| Streak View Message                        | Customize the embed displayed when viewing a streak.                                                                                                                                              |
| Ignored Channels                           | Channels where messages do not count toward streaks.                                                                                                                                              |
| Ignored Roles                              | Roles whose members' messages do not count toward streaks.                                                                                                                                        |
| Enable streak restore?                     | If enabled, users can restore a lost streak once per loss.                                                                                                                                        |
| Roles allowed to restore streaks           | Roles that are allowed to use the restore command. If empty, all users can restore.                                                                                                               |
| Restore time limit (days)                  | How many days after losing a streak users can still restore it with `/streak restore`. Set to `0` for no time limit. Only applies when "Enable streak restore?" is turned on.                     |
| Live leaderboard enabled?                  | If enabled, a message that updates itself and shows the streak leaderboard is kept in the leaderboard channel.                                                                                    |
| Leaderboard channel                        | Channel in which the live streak leaderboard is posted.                                                                                                                                           |
| Leaderboard embed                          | Change the title, color, thumbnail, image, and description of the leaderboard embed.                                                                                                              |
| Maximum entries                            | How many users are shown on the leaderboard (1 to 25).                                                                                                                                            |
| User Display Mode                          | How users are displayed on the leaderboard: Tag (default) shows the username, Mention shows a clickable @mention, Nickname shows the server nickname.                                             |
| Use Components V2 Layout                   | If enabled, the leaderboard is rendered using Discord's Components V2 system instead of a classic embed.                                                                                          |
| Clear User Messages                        | If enabled, the bot deletes messages from other users in the leaderboard channel every time the leaderboard updates, to keep it clean. Requires the `Manage Messages` permission.                 |

## Troubleshooting {#troubleshooting}

<details>
  <summary>Streaks are not being tracked</summary>
  <ul>
    <li>Make sure staff-managed mode is disabled if you want automatic tracking.</li>
    <li>Verify that the user is not posting in an ignored channel or does not have an ignored role.</li>
    <li>Streak updates are checked once per period - a user only needs to send one message per period.</li>
  </ul>
</details>

<details>
  <summary>Nickname is not updating with streak count</summary>
  <ul>
    <li>Make sure "Show streak in nickname" is enabled in the configuration.</li>
    <li>Ensure the bot has the <code>Manage Nicknames</code> permission.</li>
    <li>The bot cannot change the nickname of the server owner due to Discord limitations.</li>
  </ul>
</details>

<details>
  <summary>Streak roles are not being assigned</summary>
  <ul>
    <li>Verify the streak role rewards are correctly configured with the right streak count and role.</li>
    <li>Ensure the bot has the <code>Manage Roles</code> permission and its role is positioned above the reward roles.</li>
  </ul>
</details>

<details>
  <summary>The live leaderboard is not appearing or updating</summary>
  <ul>
    <li>Make sure "Live leaderboard enabled?" is on and a "Leaderboard channel" is selected.</li>
    <li>Ensure the bot can view the channel, send messages, embed links, and read message history. For "Clear User Messages" it also needs <code>Manage Messages</code>.</li>
    <li>The leaderboard refreshes when streaks change and about every 5 minutes, so changes may take a moment to show.</li>
  </ul>
</details>

## Why was my streak reset although I was active? {#why-reset}

- **The message did not count.** It was in an ignored channel, or the member has an ignored role.
- **The day is counted in UTC.** A message shortly after midnight local time can still belong to the previous UTC day.
- **"Streak Period" was changed.** Running streaks end when you switch between daily, weekly and monthly. Choose the period before you announce streaks.
- **Staff-managed mode is on.** Messages are then ignored and only staff additions count.

If "Enable streak restore?" is on, members can get a lapsed streak back with `/streak restore`.

## Why does /streak restore not work? {#restore-errors}

| The bot answers                                                                                       | Cause                                                                                 | What to do                                                             |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| There is no previous streak to restore.                                                               | Nothing was lost, or staff used `/streak reset`, which also deletes the saved streak. | Nothing to restore.                                                    |
| This streak has already been restored. You can only restore once per loss.                            | The last loss was restored before.                                                    | The next loss can be restored again.                                   |
| This streak can no longer be restored. Restores are only allowed within %d days of losing the streak. | The "Restore time limit (days)" has passed (`%d` is your number of days).             | Raise the limit or set it to `0`.                                      |
| You do not have permission to restore streaks.                                                        | "Roles allowed to restore streaks" is set and the member has none of them.            | Add the role or leave the field empty.                                 |
| You do not have permission to manage streaks.                                                         | Staff-managed mode is on, so only the staff roles can restore.                        | Ask a staff member to run `/streak restore` with the member as `user`. |

## Stored data {#data-usage}

The following data is being stored about every user with an active or previous streak:

- The Discord User ID
- The current streak count and longest streak count
- The last activity date, week, or month (depending on the configured period)
- The previous streak count (for restoration purposes)
- The timestamp of the last restoration
- The timestamp when the streak was last lost (used to enforce the restore time limit)
- Metadata about the entry (date when created and last updated)

To remove all data stored by this module, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
