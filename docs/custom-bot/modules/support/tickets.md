---
title: "Ticket-System module: setup and settings"
sidebar_label: "Ticket-System"
description: "Explains how tickets are opened and closed, the context commands, every ticket category field, transcripts, troubleshooting and the data the module stores."
---

# Ticket-System

Let users create tickets to message your staff

<ModuleOverview moduleName="tickets" />

:::info
Looking for a more professional support experience with claiming, ticket-topics, forms and more?
Check [Modmail](https://modmail.net) at SCNX - starting at
only <PlanPrice plan="UNLIMITED" type="MONTHLY"/> (<PlanPrice plan="UNLIMITED" type="YEARLY"/>).
:::

## When is it useful? {#use-case}

Members ask for help or report others in public chat. With tickets, each case gets a private channel for the member and your team, and a transcript when it is closed.

## Features {#features}

- Users can open a ticket by clicking a button below a customizable message.
- Add multiple ticket categories with independent configuration.
- Automatically generate encrypted ticket transcripts.
- Optionally copy the ticket category's permission overwrites to new ticket channels.

## Setup {#setup}

1. Create a category in which new tickets should get created. The bot needs to be able to create and manage channels in
   this category, and it needs the **Pin Messages** permission there. The SCNX invite link gives your bot the
   **Administrator** permission. Keep it: ticket channels are private, and the bot relies on this permission to work in
   them.
2. Create a channel in which users will be able to open tickets using a button below a message.
3. [Configure](#configuration) the module: for each ticket category set at least a name, the ticket create category,
   the ticket creation channel and the ticket roles.
4. Reload the configuration once you've configured the module to send the ticket creation message automatically.

## Usage {#usage}

- Users will be able to open new tickets by clicking on a button below the ticket creation message. Each user can have
  one open ticket per ticket category.
- Once a ticket has been opened, the bot will create a new channel in the configured category and mentions the
  configured roles.
- Staff members and the user who created the ticket will be able to close the ticket by clicking on the "Close Ticket"
  button below the first message sent in the ticket by the bot (will also be pinned).
- Ticket participants (your staff and the user who opened the ticket) can attach files and embed links inside the ticket
  channel.
- Once a ticket has been closed, the bot will generate a [ticket transcript](#transcript-limits) with the latest messages. This transcript
  will be sent
  in the configured log channel (or the bot's general log channel if none is set) and to the user (if enabled). The
  ticket channel is deleted 20 seconds after closing.

## Commands {#commands}

| Command                       | Type                    | Description                                                                                                                                                            |
| ----------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Create Ticket About Message` | Message context command | Opens a ticket about the selected message, using the first configured ticket type. The ticket links back to the message and quotes its content. Available to everyone. |
| `Close Ticket`                | Message context command | Closes the ticket the selected message is in, like the "Close Ticket" button. Requires the **Manage Channels** permission. Only works in open ticket channels.         |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

In this file, you can configure your ticket categories. Each ticket category will have its own ticket creation message sent in
the
channel you selected. Ticket categories operate independently of each other. You can open
the [file in your dashboard](https://scnx.app/glink?page=bot/configuration?file=tickets|config) to get started.

It's not possible to configure multiple ticket categories into one ticket creation message. If you are not a PRO user
and the field values are on a different language,
consider [switching the language](/docs/scnx/guilds/bots#bot-language) of your bot.

| Field                                                  | Description                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                                                   | Name of the ticket category. This will be displayed to users and staff members.                                                                                                                                                                                                               |
| Ticket create category                                 | New ticket channels will be created in this category on your Discord when a user opens a new ticket.                                                                                                                                                                                          |
| Ticket creation channel                                | The ticket creation message will be sent into this channel. Users will be able to open a ticket in this category by clicking on a button below the message sent into this channel.                                                                                                            |
| Ticket Roles                                           | These roles will be pinged when a new ticket gets opened in this category and these roles will be given access to ticket channels.                                                                                                                                                            |
| Copy category permissions                              | If enabled, the permission overwrites from the "Ticket create category" are copied to the new ticket channel when a ticket is opened (`@everyone` stays denied). Off by default. Later changes to the category are not applied automatically.                                                 |
| Log channel                                            | The transcript of closed channels will be sent into this channel.                                                                                                                                                                                                                             |
| Send log messages silently                             | If enabled, the log message of a closed ticket is still posted but does not trigger notifications. Also applies when this category has no log channel and the bot-wide log channel is used. Off by default.                                                                                   |
| Ticket created message                                 | This message will be sent in the "Ticket creation channel" and users will be able to open a ticket in this category by clicking on a button below this message.                                                                                                                               |
| Send user DM after ticket is closed                    | If enabled, users will be sent a DM when their ticket gets closed.                                                                                                                                                                                                                            |
| User DM                                                | <i>Only visible if "Send user DM after ticket is closed" is enabled.</i><br/>This message will be sent to the user when their ticket gets closed. Placeholders: `%transcriptURL%` (link to the transcript) and `%type%` (name of the ticket category).                                        |
| Ticket-Created Message                                 | This message will be sent into new tickets when they get created. A button to close the ticket is added below it. Placeholders: `%id%`, `%userMention%`, `%userTag%`, `%rolePings%` (mentions the ticket roles), `%ticketTopic%` (category name). Changing it requires our Professional plan. |
| Ticket create button                                   | This will be the content of the button below the ticket creation message and will open a new ticket when clicked.                                                                                                                                                                             |
| Ticket close button                                    | This will be the content of the button below the ticket created message and will close the ticket when clicked.                                                                                                                                                                               |
| Ticket create button emoji / Ticket close button emoji | Optional emoji on the two buttons. Leave empty for none.                                                                                                                                                                                                                                      |
| Ticket create button color / Ticket close button color | Blue (default), gray, green or red.                                                                                                                                                                                                                                                           |

## Who can see a ticket? {#who-can-see}

The new channel is named after the member. The member and the "Ticket Roles" can see it, write, attach files, embed links and read the history. `@everyone` cannot see it. Members with the "Administrator" permission see every ticket, because Discord always gives them access.

With "Copy category permissions" enabled, roles and members that have their own permissions on the category are copied too, so check the category before you turn it on.

## Example setup {#example}

A support and a report category:

| Setting                             | Value          |
| ----------------------------------- | -------------- |
| Name                                | `Support`      |
| Ticket create category              | `Open Tickets` |
| Ticket creation channel             | `#get-help`    |
| Ticket Roles                        | `Supporter`    |
| Log channel                         | `#ticket-log`  |
| Send user DM after ticket is closed | Enabled        |

Add a second category named `Report` with its own channel and roles.

## What does the ticket transcript contain? {#transcript-limits}

- **Only the last 100 messages** of the ticket. Older messages of a longer ticket are not in the transcript.
- **Text only.** Attachments, images and embeds are not included.
- The link expires **after one year**.

The ticket channel is deleted 20 seconds after closing, and there is no option to keep it. If you need the full history of a long ticket, for example for a dispute, save it before you close the ticket. Our [Support Bot](/docs/support-bot/ticket-system/intro) has its own ticket logs.

## What can it not do? {#limits}

This module covers opening and closing tickets. It has no claiming, no assigning, no priorities, no reopening and no automatic closing of inactive tickets. Those workflows are part of our [Support Bot](/docs/support-bot/feature-comparison).

## Troubleshooting {#troubleshooting}

### Why is there no message with the "Create ticket" button? {#no-panel}

The "Ticket creation channel" of every category has to be a normal text channel that the bot can see. If one is missing, the whole module is turned off. Fix that channel, check that no empty category is left in the configuration and reload the configuration.

### Why does nothing happen or an error appear when a member clicks the button? {#no-channel}

- **The bot lost a permission:** check that its role still has the "Administrator" permission from the SCNX invite link. Without it, the bot cannot set up or write in the private ticket channel.
- **The category or the server is full:** Discord allows 50 channels per category and 500 per server. Close old tickets or choose another category.
- **The button belongs to a removed category:** delete that old message.

### Why does a member see "You already have a ticket open"? {#existing-ticket}

Each member can have one open ticket per category. The answer links to it. Close that ticket to open a new one. If its channel was deleted by hand, the member can simply open a new ticket.

### Why is there no transcript in the log channel? {#no-transcript}

Check the "Log channel" of the category and that the bot can see it, send messages and embed links there. Without a category log channel, the bot's general log channel is used. If the closed ticket channel is still there, fix the log channel, save what you need from the ticket and delete the channel by hand.

### Why did the member not get a DM? {#no-dm}

"Send user DM after ticket is closed" has to be on for that category, and the member has to accept direct messages from the server.

## Stored data {#data-usage}

The following data will be stored about every ticket created by clicking on a button:

- A unique integer identifying the database entry.
- Whether the ticket has been closed.
- The ID of the user who created the ticket.
- The ID of the ticket channel.
- If the ticket was closed: The URL to the ticket transcript.
- The number of messages sent in the ticket.
- Any additional users added to the ticket (currently unsupported).
- The category of the ticket.
- Metadata about the entry (date when created and last updated).

The following data will be stored about every ticket creation message (these are the messages that allow users to open
tickets):

- A unique integer identifying the database entry.
- The ID of the message.
- The ID of the channel the message was sent in.
- The category of the ticket.
- Metadata about the entry (date when created and last updated)

Ticket Transcripts will be encrypted and stored at [ScootKit Paste](https://paste.scootkit.com)
running [PrivateBin](https://github.com/PrivateBin/PrivateBin). This means that ScootKit won't be able to decrypt ticket
transcripts. Ticket transcripts will be decrypted by your browser when accessing the URL. This ensures the privacy of
your users. Ticket transcripts will be deleted after one year.

There is no way to remove a ticket from the database.
To remove all data stored about tickets, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
