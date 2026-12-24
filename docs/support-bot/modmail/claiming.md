---
sidebar_position: 5
title: "Modmail ticket claiming: commands and settings"
description: Assign Modmail tickets to team members, auto-assign on first response, and control visibility of claimed tickets.
sidebar_label: "Ticket Claiming"
---

# Ticket Claiming

## Features {#features}

- Enable claiming of tickets to prevent tickets from being worked on twice.
- Automatically assign the first team member who responds to a ticket.
- Require a claim before anyone can reply.
- Configure whether non-assigned team members can view or write in claimed tickets.

:::tip
Do you want your staff to work through tickets in order? Use the [ticket queue](/docs/support-bot/general/ticket-queue).
:::

## Setup {#setup}

- Visit the [Ticket Claiming](https://scnx.app/glink?page=support-system/modmail/claiming) page in your dashboard.
- [Configure](#configuration) the available options.

## Commands {#commands}

<SlashCommandExplanation />

| Command                       | Description                                           |
| ----------------------------- | ----------------------------------------------------- |
| `/modmail claim`              | Claims the current ticket and assigns it to you.      |
| `/modmail remove-claim`       | Removes your assignment from the current ticket.      |
| `/modmail assign user:<User>` | Assigns a specific team member to the current ticket. |

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                                                       | Description                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enable Ticket-Claiming?                                     | Enables or disables the claiming feature for your Modmail system.                                                                                                                                                                                                                   |
| Require Ticket-Claiming?                                    | If enabled, team members must claim a ticket before they can respond to it.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small>                                                  |
| Claimed Tickets visible to all staff members                | If enabled, all team members can see claimed ticket channels. If disabled, only the assigned team member can see them.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small>       |
| Not assigned staff members can write in claimed Tickets     | If enabled, non-assigned team members can write in claimed ticket channels (messages will not be transmitted to the user).<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small>   |
| Remove assigned users on /transfer usage                    | If enabled, the assigned team member is removed when transferring the ticket to another topic.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small>                               |
| Automatically assign first staff member who sends a message | If enabled, the first team member to respond in the ticket channel is automatically assigned as the responsible team member.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small> |

### Advanced message configuration {#advanced-message-configuration}

| Field                                                                   | Description                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Send message to user if a staff member gets assigned to their ticket    | If enabled, a message is sent to the user when a team member is assigned.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small>                                                     |
| Assignment Message                                                      | This message is sent to the user when a team member is assigned to their ticket.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send message to user if a staff member gets assigned to their ticket" is enabled._</blockquote></details></small> |
| Send message to user if a staff member gets un-assigned to their ticket | If enabled, a message is sent to the user when a team member is removed from the ticket.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Enable Ticket-Claiming?" is enabled._</blockquote></details></small>                                      |
| Un-Assignment Message                                                   | This message is sent to the user when the assignment is removed.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send message to user if a staff member gets un-assigned to their ticket" is enabled._</blockquote></details></small>              |
| Send message to user if no staff member is assigned                     | If enabled, a message is sent to the user while no team member has been assigned yet.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Require Ticket-Claiming?" is enabled._</blockquote></details></small>                                        |
| Pending Assignment Message                                              | This message is sent while the ticket is waiting for a team member to claim it.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Send message to user if no staff member is assigned" is enabled._</blockquote></details></small>                   |
