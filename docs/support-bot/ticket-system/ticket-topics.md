---
sidebar_position: 4
title: "Ticket System topics: settings and commands"
description: Categorize Discord support tickets with topics, set per-topic limits, require forms, customize buttons, and route tickets to specific teams.
sidebar_label: "Ticket Topics"
---

# Ticket Topics

## Features {#features}

- Create different ticket topics to better categorize different kinds of requests.
- Transfer a ticket to another category if a user selected the wrong one.
- Override globally configured settings such as ticket roles, category for new tickets, ticket message, and much more for each individual ticket topic.
- Change the channel name format to recognize ticket topics at a glance (for example, by using different emojis).
- Decide whether users must submit a configured [form](/docs/support-bot/general/forms) before creating a ticket for a specific topic.

## Setup {#setup}

_If you want to override (certain) settings:_

- _Create a category for new tickets on your Discord server._
- _Create the required roles for team members on your Discord server that should have access to tickets._
- _Create a private text channel on your Discord server that you want to use as the log channel._

<br/>

- Visit the [Ticket topics](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) page in your dashboard.
- <a href="#main-configuration">Configure</a> the available options.
- Create a new ticket topic by clicking the "Add Ticket Topic" button.
- <a href="#manage-ticket-topics">Configure</a> the available options for the respective ticket topic.

## Commands {#commands}

<SlashCommandExplanation />

| Command            | Description                                                                                                                                                                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/ticket transfer` | Moves a ticket to the selected topic.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Staff can transfer tickets to another topic" is <a href="#main-configuration">enabled</a>._</blockquote></details></small> |

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                                             | Description                                                                                                                     |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Enable Ticket-Topics                              | Turns topics on. Restart your Support Bot after changing this.                                                                  |
| Staff can transfer tickets to another topic       | Adds `/ticket transfer`, which changes the topic and can move the channel to another category.                                  |
| Display Ticket Transfer button?                   | Shows a transfer button below the ticket opening message. Members see it too, but can't use it. Only with transfers on.         |
| Remove assigned staff when transferring a ticket? | Unassigns the team member on transfer and sends a new claiming notification with the new topic's roles. Only with transfers on. |
| Transfer button content                           | Content of the transfer button. Only with the transfer button on.                                                               |

### Manage ticket topics {#manage-ticket-topics}

Every topic needs a name and a description. Some fields only appear if related features are on.

| Field                                                                            | Description                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Topic name                                                                       | Shown to members.                                                                                                                                                                                           |
| Topic description                                                                | Shown to members.                                                                                                                                                                                           |
| Topic emoji                                                                      | Shown with the topic.                                                                                                                                                                                       |
| Category                                                                         | New tickets of this topic are created here.                                                                                                                                                                 |
| Limit the number of tickets a user can have open at the same time in this topic? | Limits open tickets per member in this topic. Only applies while "Only allow one ticket per user in total" is off in the [main settings](/docs/support-bot/ticket-system/configuration#main-configuration). |
| Limit of simultaneously open tickets                                             | The number for the limit above.                                                                                                                                                                             |
| Users can open tickets with this topic                                           | If off, members can't pick this topic.                                                                                                                                                                      |
| Serve as FAQ-Entry                                                               | Members get the configured message and no ticket is created.                                                                                                                                                |
| AI gatekeeper for this topic                                                     | Choose whether the [AI gatekeeper](/docs/support-bot/ai-faq/pre-ticket-gatekeeper) screens this topic.                                                                                                      |
| Info message button style                                                        | Button color in the opening message.                                                                                                                                                                        |
| Ticket message / FAQ Message                                                     | The message in the new ticket, or the FAQ answer.                                                                                                                                                           |
| Ticket open confirmation message                                                 | Shown to the member after the ticket was created.                                                                                                                                                           |
| Required roles to open tickets                                                   | Only members with one of the "Required roles" can open a ticket in this topic.                                                                                                                              |
| Role required error message                                                      | Shown to members without a required role.                                                                                                                                                                   |
| Require form-submission before open                                              | Members fill out a [form](/docs/support-bot/general/forms) first. Select it under "Form to fill out".                                                                                                       |
| Send Transfer-Message                                                            | Sends the "Transfer-Message" when a ticket is moved to this topic.                                                                                                                                          |
| Escalation target                                                                | Topic used when a ticket of this topic is [escalated](/docs/support-bot/general/escalation).                                                                                                                |
| Assistance role                                                                  | Role pinged when your team asks for [assistance](/docs/support-bot/general/escalation).                                                                                                                     |
| Overwrite Staff Roles                                                            | Only these roles count as team for this topic. Empty means your [configured staff roles](/docs/support-bot/ticket-system/configuration#main-configuration).                                                 |
| Priority in queue                                                                | Order of this topic in the [ticket queue](/docs/support-bot/general/ticket-queue).                                                                                                                          |
| Log-Channel-Overwrite                                                            | Separate log channel for this topic.                                                                                                                                                                        |
| Overwrite ticket channel name?                                                   | Use an own "Channel name format" for this topic.                                                                                                                                                            |

## Archive and delete topics {#delete-topics}

Members can't see archived topics. You can restore an archived topic at any time or [delete it permanently](/docs/support-bot/general/ticket-deletion#delete-topics). Tickets from a deleted topic are kept.

## Common problems {#common-problems}

- **A topic does not show up:** It needs a name and description, "Users can open tickets with this topic" has to be on, and the opening message may be limited to certain topics. Save and reload your bot.
- **Topics don't appear at all:** Restart your Support Bot after turning topics on.
- **`/ticket transfer` is missing:** Turn on transfers in the main configuration, then reload your bot.
