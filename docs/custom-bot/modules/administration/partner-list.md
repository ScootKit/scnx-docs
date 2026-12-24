---
title: "Partner-List module: commands and settings"
sidebar_label: "Partner-List"
description: "Lists the /partner commands, the partner-list embed, category and notification settings, troubleshooting and the data stored for each partner."
---

# Partner-List

Manage your partnerships with other guilds easily.

<ModuleOverview moduleName="partner-list" />

## When is it useful? {#use-case}

You partner with other servers and want one tidy list instead of a channel full of old advertisements.

## Features {#features}

This module is designed to make managing partnerships with other Discord servers easy.

- Create an always up-to-date embed listing all your current partners.
- Create custom categories to keep your partners sorted.
- Automatically assign and remove roles from partners.
- Automatically send notifications to your partner about changes in their status.

Here's an example of a partner-list (you can customize appearance):

![](@site/docs/assets/custom-bot/modules/partner-list/example.png)

## Setup {#setup}

1. By default, only members with the "Manage Messages" permission can use `/partner`. You can change this in the
   [command permissions](/docs/custom-bot/slash-commands) of your server.
2. Then, configure the partner-list:
   1. Create a channel in which the bot should send the partner-list. The bot has
      to have the "View Channel", "Read Message History", "Send Messages" and "Embed Links" permissions on it. If you use
      category roles, it also needs "Manage Roles" and a role above them.
   2. Open the [Module configuration](https://scnx.app/glink?page=bot/configuration?file=partner-list%7Cconfig)
      and [configure the module](#configuration).
   3. Reload the configuration of your bot to apply changes - the bot will send a partner-list automatically.

## Usage {#usage}

- To add a new partner, use [`/partner add`](#commands).
- To edit a partner, use [`/partner edit`](#commands).
- To delete a partner, use [`/partner delete`](#commands).
- The Partner-List will be updated automatically to reflect changes, no manual action needed.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                                                                                                  | Description                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/partner add name:<Text> category:<Category> owner:<Member> invite-url:<Text>`                                          | Creates a new partner. You can enter any text as the name of the partner and link any URL as an Invite-URL and select a category from the [configured categories](#configuration). If enabled, this will send a message to the partner.                         |
| `/partner edit id:<PartnerID> [name:<Text>] [category:<Category>] [owner:<Member>] [invite-url:<Text>] [staff:<Member>]` | Edits an existing partner. You can update the name, Invite-URL, Owner, Category and the assigned Staff-Member - only options you specify will be updated. You can either enter an ID of an existing partner or use auto-complete to select the correct partner. |
| `/partner delete id:<PartnerID>`                                                                                         | Deletes an existing partner. You can either enter an ID of an existing partner or use auto-complete to select the correct partner. Deleted partners can't be restored.                                                                                          |

The `owner` is the contact person of the partner server and has to be a member of your server to get a category role.
The removal message is only sent if they are still on your server.

## Configuration {#configuration}

This configuration file allows you to set up notification-messages to partner, edit the partner-list-embed and more.
Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?file=partner-list%7Cconfig).

| Field                              | Description                                                                                                                                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel                            | The channel the partner list is sent to. The bot edits its own message later. If the channel can't be found, the module is disabled.                                               |
| Partner-List-Embed                 | This is the configuration of the partner-list.                                                                                                                                     |
| Partner-List-Embed: title          | Title of the Partner-List-Embed.                                                                                                                                                   |
| Partner-List-Embed: description    | Description of the Partner-List-Embed.                                                                                                                                             |
| Partner-List-Embed: partner-string | The format of one partner line. Placeholders: `%nr%` (number in the category), `%name%`, `%invite%`, `%userID%` (owner), `%teamMemberID%` (team member who added them) and `%id%`. |
| Partner-List-Embed: color          | This will be the color of the Partner-List-Embed.                                                                                                                                  |
| Categories                         | These are the categories that partners can be assigned to. Each category needs to be unique. Only these categories can be selected via commands.                                   |
| Category-Roles                     | These are the roles that will get assigned to new partners and removed from deleted partners.<br />First field: Category-Name (case-sensitive)<br/>Second field: ID of the role    |
| Send Partner-Notifications         | If enabled, partners will be sent a message when they get added or removed.                                                                                                        |
| Partner-Welcome-DM                 | <i>Only visible if "Send Partner-Notifications" is enabled.</i><br/>This message will get send to partners when they get added.                                                    |
| Partner-Removal-DM                 | <i>Only visible if "Send Partner-Notifications" is enabled.</i><br/>This message will get send to partners when they get removed.                                                  |

## Example setup {#example}

A partner channel with two categories:

| Setting                    | Value                            |
| -------------------------- | -------------------------------- |
| Channel                    | `#partners`                      |
| Categories                 | `Gaming`, `Creators`             |
| Category-Roles             | `Gaming` = role `Gaming Partner` |
| Send Partner-Notifications | Enabled                          |

Then add a partner with `/partner add`. The contact person gets the category role and a DM.

## What can it not do? {#limits}

- Other servers cannot apply on their own. Use [Applications](/docs/custom-bot/modules/support/applications) or a [ticket topic](/docs/custom-bot/modules/support/tickets) for requests.
- It does not check whether an invite link still works.

## Troubleshooting {#troubleshooting}

<details>
    <summary>The Partner-List is not appearing in the configured channel or not updating correctly.</summary>
    <ul>
        <li>Make sure bot has "View channel", "Send messages" and "View message history" permissions on the channel.</li>
        <li>Make sure non of your category fields are empty.</li>
        <li>Restart your bot.</li>
    </ul>
</details>

<details>
    <summary>Can I restart the ID counter?</summary>

    No. The ID is a unique identification number and cannot be reset. This is a technical limitation - you can remove the <code>%id%</code> parameter from your "partner-string" under "Partner-List-Embed" in your <a href="https://scnx.app/glink?page=bot/configuration?file=partner-list%7Cconfig">module configuration</a> or replace it with the <code>%nr%</code> parameter, which automatically updates the numbers.

</details>

## Stored data {#data-usage}

The following data is being stored about every partner created via [commands](#commands):

- A unique integer identifying the database entry
- The Invite-Link specified for this partner
- The User-ID of the staff member who added the partner and of the partner's owner
- The specified name of the partner
- The specified category of the partner
- Metadata about the entry (date when created and last updated)

To delete stored data, use [`/partner delete`](#commands)
or [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
