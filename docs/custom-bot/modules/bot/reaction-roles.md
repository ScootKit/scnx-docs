---
title: "Reaction Roles module: setup and configuration"
sidebar_label: "Reaction Roles"
description: "Setup steps, required bot permissions and the Message Link and Reactions fields for self-assigned roles via emoji reactions, plus troubleshooting notes."
---

# Reaction Roles

Let users assign roles to themselves the good old way - by adding and removing a reaction.

<ModuleOverview moduleName="reaction-roles" />

## When is it useful? {#use-case}

New members should pick their pings and games themselves: a message in `#roles` where a reaction gives or removes the matching role.

## Features {#features}

- Allow users to self-assign roles by reacting to a message with a specific emoji.
- Automatically remove roles when a user removes their reaction.
- Support for multiple role assignments per message using different emojis.
- Support for assigning multiple roles with a single reaction.
- The bot adds the configured reactions to the message for you.
- Works with both default and custom emojis.

## Setup {#setup}

1. [Enable the module](https://scnx.app/glink?page=bot/modules?query=reaction-roles) on your server.
2. Send a message in your server that you want to use for reaction roles (or use an existing message). Copy the message link (right-click the message and choose "Copy Message Link").
3. Open the [Messages configuration](https://scnx.app/glink?page=bot/configuration?file=reaction-roles%7Cmessages) and create a new configuration element.
4. Paste the link into the "Message Link" field.
5. In the "Reactions" field, add an entry per emoji: pick the emoji (a standard emoji or one of your server's own) with the emoji picker and choose one or more roles with the role picker.
6. Make sure the bot has the **Manage Roles** permission, and that the bot's highest role is above the roles you want to assign.
7. The bot also needs **View Channel** and **Read Message History** permissions in the channel where the message is located.
8. The bot adds all configured reactions to the message automatically after saving, so members can use them right away.

## Usage {#usage}

- Users simply react to the configured message with the specified emoji to receive the associated role(s).
- When a user removes their reaction, the associated role(s) are automatically removed.
- The bot adds the configured reactions to the message itself, after startup and after every configuration reload.

## Configuration {#configuration}

This is the configuration file for the module. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=reaction-roles%7Cmessages).

| Field        | Description                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Message Link | The link to the message that this reaction role configuration should apply to.                                                          |
| Reactions    | One entry per emoji, with one or more roles for that emoji. Roles saved earlier as a comma-separated list were converted automatically. |

## Example setup {#example}

One message with three notification roles:

| Setting      | Value                            |
| ------------ | -------------------------------- |
| Message Link | Link to your message in `#roles` |
| Reaction 📢  | `Announcements`                  |
| Reaction 🎮  | `Game Nights`                    |
| Reaction 🎁  | `Giveaways`                      |

Removing the reaction removes the role again.

## What can it not do? {#limits}

- It cannot force "only one of these roles". Members can react to every emoji.
- It adds no buttons or dropdowns. Use [self-roles](/docs/scnx/guilds/message-editor) on a bot message for those.
- Discord limits how many different reactions one message can have.

## Troubleshooting {#troubleshooting}

- **The bot does not respond to reactions**: Make sure the bot has "View Channel" and "Read Message History" permissions in the channel. Also verify that the message link in the configuration points to the message you are reacting to.
- **Roles are not being assigned**: Ensure the bot has the "Manage Roles" permission and that the bot's highest role is positioned above the roles it needs to assign. Double-check that the roles in the configuration are correct.
- **Custom emojis are not working**: Pick the emoji with the emoji picker. It has to be an emoji of a server the bot can use, otherwise the bot cannot add the reaction.
- **Consider using Button Roles instead**: For a better user experience, consider using Button-Roles and Self-Role-Elements available in the Login-As-Bot feature on SCNX, which provide a more modern interface.
