---
title: "Starboard module: setup and settings"
sidebar_label: "Starboard"
description: "What a Discord starboard is and how to set one up: channel, emoji, minimum stars, excluded roles and channels, and images that stay visible."
---

# Starboard

A starboard is a channel that collects the best messages of your server: when enough members react to a message with the star emoji (or one you choose), the bot posts it there.

<ModuleOverview moduleName="starboard" />

## What is a Discord starboard good for? {#use-case}

A starboard collects the messages your members like best, such as screenshots on a gaming server or artwork on a creative server. For a mid-sized server, "Minimum stars" `5` and "Stars per user per hour" `5` are a good start: a post needs real support, and one member cannot push many messages at once. Turn "Self-Star" off if authors should not count for their own message. With [Custom Commands](/docs/custom-commands/bot-modules), a flow can react when a message reaches the board, for example to give the author a role.

## Features {#features}

- Let users feature funny, interesting or otherwise noteworthy messages by reacting on them.
- Limit the amount of stars a user can give per hour to make sure the messages are actually special.
- Exclude roles and channels to keep unwanted messages out of the starboard.
- The first attachment of a starred message is archived to your server's [file library](/docs/scnx/guilds/files), so an old starboard post keeps its picture after Discord's link expires.

## Setup {#setup}

1. First, create a channel on your server that will be used as the starboard channel.
   Make sure the bot has the permissions `View Channel`, `Send Messages`,
   `Read Message History` and `Embed Links` in the channel.
2. Next, start [configuring](#configuration) the module. This includes selecting the
   channel you just created as the starboard channel.

## Usage {#usage}

- Once [set up](#setup), users are able to react on messages using the configured starboard
  emoji.
- As long as they haven't used up their quota of stars per hour, the message will either be
  sent to the starboard channel or the amount of stars will be increased by one.
- If members remove their reactions and the message falls below **Minimum stars**, the starboard post is removed again.

### Permanent image archival {#image-archival}

When a message is sent to the starboard, only its **first attachment** is uploaded to your server's [file library](/docs/scnx/guilds/files), and the starboard post uses that permanent address. Further attachments of the same message are not shown in the post and not archived. If members post several pictures, the first one is the one that counts.

A message without an attachment can still show a picture: the post uses the first link in the text that ends in `.png`, `.jpg`, `.jpeg`, `.gif` or `.webp`. Such linked pictures are not archived.

Archived images count against your server's [file-storage quota](/docs/scnx/guilds/files#understanding-storage-limits). To opt out, enable **Disable attachment archival** in the bot's General Configuration; with archival disabled, starboard images revert to Discord's expiring URLs and old posts will eventually break again.

## Commands {#commands}

<SlashCommandExplanation />

| Command                               | Description                                                                                                       |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `Star Message` (message context menu) | Add this message to the starboard right away, regardless of the **Minimum stars** setting. Available to everyone. |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

In this configuration file, you can [set up](#setup) the starboard channel, message and how users can use it in
Discord. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=starboard%7Cconfig).

| Field                   | Description                                                                                                                                                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Starboard channel       | This configures the channel into which messages starred by users are sent.                                                                                                                                                                                                                 |
| Emoji                   | Users can "star" a message by reacting on it with this emoji. Default: ⭐.                                                                                                                                                                                                                 |
| Message                 | This is the message sent in the starboard channel if users react to a message using the configured emoji. There available parameters are visible in your dashboard.                                                                                                                        |
| Excluded channels       | These are channels in which users cannot star a message. Their reaction won't be removed, instead your bot silently ignores it.                                                                                                                                                            |
| Excluded roles          | These are roles whose members cannot star a message. Their reaction won't be removed, instead your bot silently ignores it.                                                                                                                                                                |
| Minimum stars           | This is the minimum amount of stars a message needs to be sent to the starboard channel. Burst reactions count as a normal reaction. Default: 3.                                                                                                                                           |
| Stars per user per hour | This configures how many times a user can react on messages per hour. This uses a rolling window, so this value is set to 10 and a user reacts 5 times at 12:00 and 5 times at 12:59, they can react 5 times again at 13:00. Users will receive a DM once they hit this limit. Default: 5. |
| Self-Star               | This configures whether users can star their own messages. If a user reacts on a message they sent themselves, their reaction removed to prevent confusion.                                                                                                                                |

## Troubleshooting {#troubleshooting}

<details>
  <summary>Nothing happens when reacting</summary>
  <ul>
    <li>Make sure you selected a valid starboard channel and the bot has at least the permissions <code>View Channel</code>, <code>Send Messages</code>,
      <code>Read Message History</code> and <code>Embed Links</code> in it.</li>
    <li>Make sure the starboard emoji is entered correctly and valid.</li>
    <li>Make sure users are actually reacting with the starboard emoji.</li>
    <li>Make sure your configured starboard message is valid - check the error log in your dashboard to find errors.</li>
    <li>Make sure the users try to react haven't reached their star limit within the last hour. Consider increasing the limit or waiting until it ran out.</li>
  </ul>
</details>

<details>
  <summary>Messages from members who left the server</summary>
  <p>Messages from authors who have left the server can still be posted to the starboard.</p>
</details>

<details>
  <summary>Reactions on age-restricted (NSFW) channels are not posted</summary>
  <p>To prevent age-restricted content from leaking into channels that are not marked as such, the bot silently skips starring messages from an age-restricted channel into a non-age-restricted starboard channel. Messages from channels inside an age-restricted category count as age-restricted too. To star messages from age-restricted channels, mark your starboard channel as <strong>Age-Restricted</strong> in Discord's channel settings as well. Posts from non-age-restricted channels will continue to work regardless of this setting. This behavior is in place to comply with Discord's guidelines and cannot be disabled.</p>
</details>

## Stored data {#data-usage}

The following data is being stored about every starboard message sent by the bot:

- The message ID of the starred message
- The message ID of the message in the starboard channel
- Metadata about the entry (date when created and last updated)

The bot also stores the following data about every user that has reacted to a message:

- The user ID of the user
- The message ID of the message they starred
- Metadata about the entry (date when created and last updated)

Once a day, all starboard user data older than one hour is removed from the database.
You can remove a starboard message from the database by removing all reactions from it. To
remove all starboard related data, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
