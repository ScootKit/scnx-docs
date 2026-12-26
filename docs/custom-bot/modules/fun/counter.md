---
title: "Count-Game module: settings and milestones"
sidebar_label: "Count-Game"
description: "Lists the counting channel settings, math expressions, deletion protection, the strike options for wrong messages, milestone rewards and stored data."
---

# Count-Game

Allow your users to count together.

<ModuleOverview moduleName="counter" />

## Features {#features}

- Designate one or more channels as counting channels where users count together.
- Configurable success reactions and optional number easter eggs on special numbers.
- Support for math expressions (e.g., `2+3` for 5) and text alongside numbers.
- Milestones that reward users with roles or messages after counting a certain number of times.
- Protection against message deletion to prevent cheating.
- Configurable strike system that restricts users who repeatedly send wrong messages.
- Optional game restart when a user miscounts.

## Setup {#setup}

1. Enable the module in [your SCNX dashboard](https://scnx.app/glink?page=bot/modules?query=counter%26ref=scnx-app-docs).
2. Open the [configuration](#configuration) and set up at least one counting channel.
3. In every counting channel the bot needs "View Channel", "Read Message History", "Send Messages", "Embed Links", "Add Reactions" and "Manage Messages". "Manage Channels" is needed for the channel topic, "Manage Roles" for restricting members.

## Usage {#usage}

Users send numbers in the configured counting channels. The first number is `1`, and each subsequent message must be the next number in sequence. The bot reacts with a success emoji when a user counts correctly and shows an error if the input is invalid.

- Wrong messages get a short reply and are then deleted after a few seconds, unless the wrong number restarts the game. Only wrong numbers count towards a restriction.
- Users take turns counting (by default, the same user cannot count two numbers in a row).
- If math mode is enabled, users can send math expressions that evaluate to the correct next number.
- When a user reaches a configured milestone, they receive the configured roles and/or a congratulatory message.
- If a user sends too many wrong messages, the bot can restrict their access to the counting channel.

## What happens with a wrong message? {#wrong-messages}

| What a member writes                                                         | What the bot does                                                           | Counts towards a restriction |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------- |
| Text without a valid number                                                  | Short reply, then both messages are deleted                                 | No                           |
| A second number in a row, while "Only one continuous message per user" is on | Short reply, then both messages are deleted                                 | No                           |
| A wrong number, restart off                                                  | Reply with the correct next number, then both are deleted. The count stays. | Yes                          |
| A wrong number, restart on                                                   | Restart message, the count starts again at `1`                              | Yes                          |
| The last number again, restart on                                            | Treated as a wrong number, but the game does not restart                    | Yes                          |

A restart also resets every member's progress towards the milestones of that channel.

With "Allow users to use maths in their messages?" you can write `+`, `-`, `*`, `/`, `^` and brackets, and also `x`, `×`, `÷` or `:`. For example, `3x4` counts as `12`.

## How does a restricted member get back in? {#unblock}

After the configured number of wrong numbers, the bot either denies "Send Messages" for that member in the counting channel or gives them your restriction role. A correct count resets their tally before that.

- **Without a role:** open the counting channel's settings in Discord, go to "Permissions" and remove the entry for that member.
- **With a role:** remove the role from the member. The role only blocks them if you deny it "Send Messages" in the counting channel yourself.

## What happens while the bot is offline? {#offline}

When the bot is back, it reads the messages sent in the meantime and takes over the valid counts, without replying to or deleting anything.

## What can it not do? {#limits}

- There is no command or setting to set the count to a certain number. [Resetting the module database](/docs/custom-bot/additional-features#reset-module-database) starts all counting channels again at `1`.
- Discord only allows a channel topic to change about twice in ten minutes, so the next number in the topic can lag behind in a busy channel.

## Configuration {#configuration}

### Configuration {#config-main}

In this configuration file, you can configure the counting game. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=counter%7Cconfig).

| Field                                                     | Description                                                                                                        |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Channels                                                  | Channels in which users can participate in the counting game.                                                      |
| Channel-Description                                       | Text that is set as the channel topic after someone counts. Use `%x%` for the next number. Leave blank to disable. |
| Success-Reaction                                          | The emoji the bot reacts with when a user counts correctly.                                                        |
| Restart game, if user miscounts                           | If enabled, the game restarts from 1 when a user sends the wrong number.                                           |
| Message when game gets restarted                          | The message sent when the game restarts due to a miscount.                                                         |
| Only one continuous message per user                      | If enabled, users must alternate and cannot count two numbers in a row.                                            |
| Protect against users deleting the last counting message? | If enabled, the bot sends a message when the last counting message is deleted, preventing confusion.               |
| Deletion protection message                               | The message sent when the last correct counting message gets deleted.                                              |
| Remove reactions after 5 seconds?                         | If enabled, the bot's reactions are removed after 5 seconds to keep the channel clean.                             |
| Message on wrong input                                    | The message sent when a user provides invalid input.                                                               |
| Amount of wrong messages to trigger action                | The number of wrong messages a user must send before being restricted. Set to 0 to disable.                        |
| Give role on action, instead of removing permission       | If enabled, a role is given to the user instead of removing their send-message permission.                         |
| Role given when amount is being reached                   | The role given to restricted users (only applies if the above option is enabled).                                  |
| Message when user gets actioned                           | The message sent when a user gets restricted.                                                                      |
| Allow text characters in messages?                        | If enabled, users can include additional text alongside the number in their messages.                              |
| Allow users to use maths in their messages?               | If enabled, users can submit math expressions that evaluate to the correct next number.                            |
| Enable number easter eggs?                                | If enabled, the bot reacts with special emojis on certain numbers (e.g., 42, 69, 100, 420).                        |

### Milestones {#config-milestones}

In this configuration file, you can set up milestones to reward users. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=counter%7Cmilestones).

| Field         | Description                                                                     |
| ------------- | ------------------------------------------------------------------------------- |
| Message count | The number of valid counting messages a user must send to reach this milestone. |
| Roles         | Roles given to the user when they reach this milestone (optional).              |
| Message       | A congratulatory message sent when the user reaches this milestone.             |

## Troubleshooting {#troubleshooting}

<details>
    <summary>The bot is not reacting in the counting channel</summary>
    <ul>
        <li>Make sure the channel is added to the "Channels" list in the configuration.</li>
        <li>Make sure the bot has the "Add Reactions" permission in the channel.</li>
    </ul>
</details>
<details>
    <summary>Math expressions are not working</summary>
    <ul>
        <li>Make sure the "Allow users to use maths in their messages?" option is enabled in the configuration.</li>
    </ul>
</details>
<details>
    <summary>Users are not receiving milestone roles</summary>
    <ul>
        <li>Make sure the bot's role is higher than the roles it needs to assign in the server role hierarchy.</li>
        <li>Verify that the milestone is correctly configured with the right message count.</li>
    </ul>
</details>

## Stored data {#data-usage}

The following data is being stored about every counting channel:

- The channel ID
- The current number in the counting game
- The ID of the user who last counted
- A count of valid messages per user in this channel
- Metadata about the entry (date when created and last updated)

To remove all data stored by this module, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
