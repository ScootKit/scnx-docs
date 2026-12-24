---
title: "Suggestions module: commands and settings"
sidebar_label: "Suggestions"
description: "Lists the suggestion slash and context menu commands, every configuration field for channels, reactions, threads and messages, and the stored data."
---

# Suggestions

Advanced module to manage suggestions on your guild.

<ModuleOverview moduleName="suggestions" />

## When is it useful? {#use-case}

Ideas get lost in chat. With suggestions, each idea is one message with voting reactions, a discussion thread and a clear yes or no from your team.

## Features {#features}

- Let your users submit suggestions on Discord using
  - commands
  - messages in a designated channel (optional)
- Approve / Deny suggestions from users
- Let users vote for suggestions using reactions
- Automatically open threads below new suggestions (optional)

## Setup {#setup}

1. Create (or designate) a channel for suggestions. The bot needs the "View Channel", "Send Messages", "Embed Links",
   "Read Message History", "Add Reactions", "Manage Messages" and "Create Public Threads" permissions in it.
2. By default, only members with the "Manage Messages" permission can use `/manage-suggestion`. You can change this in the
   [command permissions](/docs/custom-bot/slash-commands) of your server.
3. Open the [Module configuration](https://scnx.app/glink?page=bot/configuration?file=suggestions%7Cconfig).
4. [Configure](#configuration) the module.
5. Reload the configuration to apply changes.

## Usage {#usage}

- Users can submit a new suggestion with `/suggestion`. New suggestions get sent in the configured Suggestion-Channel.
- If enabled, messages from members in the Suggestion-Channel are turned into suggestions automatically and the original
  message is deleted.
- Other users can vote with configured reactions and can comment on suggestion using threads.
- Admins can deny or approve suggestions with `/manage-suggestion` and optionally add a reason for their decision. This
  will notify the suggestion creator via DMs, if configured.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                                      | Description                                                                                                                |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `/suggestion suggestion:<Text>`                              | Allows users to submit a new suggestion into the suggestion-channel.                                                       |
| `/manage-suggestion accept id:<SuggestionID> comment:<Text>` | Allows admins to accept a suggestion submitted by a user. The comment will be displayed in the updated suggestion message. |
| `/manage-suggestion deny id:<SuggestionID> comment:<Text>`   | Allows admins to deny a suggestion submitted by a user. The comment will be displayed in the updated suggestion message.   |

| Command                 | Type                    | Description                                                                                                                                                                                     |
| ----------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Approve Suggestion`    | Message context command | Opens a form with an optional comment to approve the suggestion the selected message belongs to. Requires the **Manage Messages** permission. Only works on suggestion messages of this module. |
| `Deny Suggestion`       | Message context command | Opens a form with an optional reason to deny the suggestion the selected message belongs to. Requires the **Manage Messages** permission. Only works on suggestion messages of this module.     |
| `Convert to Suggestion` | Message context command | Turns the selected message into a suggestion. The suggestion is attributed to the author of the message, not to you. Requires the **Manage Messages** permission.                               |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

This configuration file allows you to configure features of the module and to change the appearance of messages.
Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=suggestions%7Cconfig).

| Field                                       | Description                                                                                                                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Suggestion-Channel                          | Channel in which new suggestions get posted and (if "Create suggestions from messages in channel" is enabled) suggestions will be created from.                                                        |
| Create suggestions from messages in channel | If enabled, messages sent by users in the Suggestion-Channel will be converted to a suggestion automatically.                                                                                          |
| Reactions                                   | The bot adds these reactions below suggestions, for example `👍` and `👎` for voting. Pick them with the emoji picker.                                                                                 |
| User-Comments in threads                    | If enabled, the bot will create a new thread under each suggestion to allow users to comment. Commenting via commands has been removed.                                                                |
| Thread-Name                                 | _Only visible if "User-Comments in threads" is enabled_<br/>This will be the name of the thread created below suggestions.                                                                             |
| "Successfully submitted"-Message            | This is the message shown to users after they have submitted their suggestion using the [`/suggestion`](#commands) command.                                                                            |
| Notification-Role                           | This role will be pinged every time a new suggestion is created.                                                                                                                                       |
| Send DM-Notifications                       | If enabled, the creator of the thread will be sent a DM when their suggestion was answered by an administrator.                                                                                        |
| DM-Status-Notification                      | _Only visible if "Send DM-Notifications" is enabled_<br/>This is the message that will get sent to the creator of the thread when their suggestion was answered by an administrator.                   |
| Unanswered Suggestion-Message               | This is how a suggestion without an admin-answer will look in the suggestion-channel. This will be edited when an admin responds.                                                                      |
| Denied Suggestion-Message                   | This is how a suggestion that has been denied by an admin will look like. The original message ("unanswered suggestion-message") will be edited to this value when an admin denies the suggestion.     |
| Approved Suggestion-Message                 | This is how a suggestion that has been accepted by an admin will look like. The original message ("unanswered suggestion-message") will be edited to this value when an admin approves the suggestion. |

## Example setup {#example}

A suggestion box for your community:

| Setting                                     | Value          |
| ------------------------------------------- | -------------- |
| Suggestion-Channel                          | `#suggestions` |
| Create suggestions from messages in channel | Enabled        |
| Reactions                                   | 👍 👎          |
| User-Comments in Threads                    | Enabled        |
| Notification-Role                           | `Admin`        |
| Send DM-Notifications                       | Enabled        |

Your team answers with `/manage-suggestion`, and the member gets the result by DM.

## What can it not do? {#limits}

- There is one suggestion channel, not one per category.
- Votes do not approve a suggestion automatically. A team member decides.
- There is no option for anonymous suggestions.

## Troubleshooting {#troubleshooting}

<details>
<summary>A suggestion is not being created</summary>

Please check the following:

<ul>
    <li>Make sure the "Unanswered Suggestion-Message", "Denied Suggestion-Message" and "Approved Suggestion-Message" fields are correctly configured.</li>
    <li>Make sure the bot has the required permissions on the suggestion channel: "View channel", "Send messages" and "View message history".</li>
    <li>Make sure the configured Notification-Role exists (or the field is empty).</li>
    <li>Make sure the Thread-Name is shorter than 100 characters.</li>
    <li>Make sure that custom emojis in "Reactions" still exist.</li>
    <li>If you are using the "Create suggestions from messages in channel" feature, please make sure the bot has permissions to "Manage messages".</li>
</ul>
</details>

<details>
    <summary>I can't respond to a suggestion as an admin</summary>

Please check the following:

<ul>
    <li>Make sure the "Denied Suggestion-Message" and "Approved Suggestion-Message" fields are correctly configured.</li>
    <li>Make sure the bot has the required permissions on the suggestion channel: "View channel", "Send messages" and "View message history".</li>
    <li>Make sure that the suggestion hasn't been answered by an admin yet. If you didn't <a href="/docs/custom-bot/slash-commands">set up the permissions</a> for <code>/manage-suggestion</code>, a user might have been able to respond to the suggestion as an admin.</li>
</ul>
</details>

## Stored data {#data-usage}

The following data is being stored about every suggestion created via [commands](#commands) or by sending a message in
the [configured](#configuration) channel (if enabled):

- A unique integer identifying the database entry
- The content of the suggestion (`suggestion` parameter of the [`/suggestion`](#commands) command or the content of the
  message sent)
- The ID of the message sent by the bot in the configured channel
- ID of the user who submitted the suggestion
- The answer of the admin, consisting of the following:
  - Type of answer (`deny` or `approve`)
  - Reason for this answer (`comment` parameter of the [`/manage-suggestion`](#commands) command)
  - ID of the admin
- For suggestions created in a version below v3.4.6: All comments submitted via commands, consisting of the following:
  - Content of the comment
  - ID of the user who added the comment
- Metadata about the entry (date when created and last updated)

There is no way to remove a suggestion from the database (you can always delete the suggestion-message regardless). To
remove all suggestions, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
