---
sidebar_position: 5.8
title: "Support bot in flows: tickets, modmail and forum support"
description: "Open, close and answer support tickets from a flow, react to customer replies and waiting tickets, and read ticket data. Permissions, ticket fields and limits."
sidebar_label: "Support bot in flows"
---

# Support bot in flows

:::note Needs the beta version of your bot
Steps and triggers for SCNX services aren't part of the stable bot version yet. Switch your bot to the [public beta](/docs/scnx/guilds/bots#beta) to use them.
:::

Flows can react to tickets of the [support bot](/docs/support-bot/intro) and control them. This page is part of [SCNX services in flows](./scnx-services.md); the other products are [Voice support](./scnx-voice.md), [Linked roles](./scnx-linked-roles.md) and [Sites](./scnx-sites.md).

## What you can build {#use-cases}

- **Onboarding ticket:** when a member gets your onboarding role, open a ticket for them. The starter template **Open a ticket for an onboarding role** does exactly this.
- **Notifications:** post in a team channel when a customer replied, or when a ticket is waiting for a response.
- **Weekly statistics:** on a schedule, get the support statistics and post them.
- **Housekeeping:** put tickets on hold, move them to another topic, add a team note or close tickets that match a search.

## Ticket types {#types}

Every trigger and step lets you pick which ticket types it covers: **Modmail**, **Ticket system** and **Forum support**. Leave the list empty to cover all of them. Some steps only work for some types, for example holding a ticket (ticket system and forum support only) or adding a member to a ticket channel (ticket system only). The step description in the [reference](#reference) says which.

## Permissions {#permissions}

First switch on **Custom bot flows** in the settings of the support bot. Below it, each permission is switchable on its own:

| Permission              | Needed for                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------- |
| Open tickets            | Opening a ticket                                                                   |
| Close and claim tickets | Closing, claiming, holding, taking off hold and moving tickets, and priority steps |
| Reply and add notes     | Replying to the customer and adding team notes                                     |
| Admin actions           | Renaming a ticket, adding or removing members, blacklisting members                |
| Transcript staff        | Transcript links with the staff view                                               |

A step without its permission fails with a message that names the switch. See [SCNX services in flows](./scnx-services.md#control) for the control model and the [limits](./limits-and-safety.md) that apply to flows.

## Ticket fields {#ticket-fields}

A ticket in a flow comes as a ticket handle. A handle comes from a support trigger or from a step that opens, finds or reads a ticket, and you wire it into the next support step. You cannot type one in or build it from text, so a member cannot address someone else's ticket by typing a number.

You can read these fields of a ticket: **Number**, **Type**, **Status**, **Topic**, **Channel**, **Customer**, **Opened by**, **Claimed by** and **Custom name**. Members and channels come ready to use in **Send message** and other steps.

### Storage usage {#storage}

To keep these fields readable, the bot remembers them encrypted until 14 days after a ticket was closed, or 30 days after its last event while it is still open. They are deleted earlier when:

- the support service has been switched off for an hour,
- its data is erased, for example when a ticket or member is deleted in the support bot,
- the bot leaves your server.

A field can be empty, for example for a ticket the bot has never seen. Use the **Get a support ticket** step to read it again.

## Safe by default {#safe}

- Form answers and ticket messages cannot be wired straight into a member, topic or ticket input. Look the value up with a step or use a fixed value.
- A topic that members cannot open themselves works only when you type it into the flow, not when you connect it.
- Support triggers have **Include events from flows**, off by default.
- Events that arrive late carry **Arrived late** and **Event age**, so you can skip old ones.

## Limits when opening tickets {#limits}

A flow that opens tickets too fast, for example in a loop, hits the ticket limits. Its **Open a support ticket** steps are then paused for a short while and an issue is shown on the flow. Fix the loop or add a condition so it only opens a ticket when needed.

## Triggers and steps {#reference}

The full lists with all inputs and outputs are generated from the bot:

- [Support bot triggers](./reference/triggers/scnx-services/scnx-support.md), for example [Support ticket opened](./reference/triggers/scnx-services/scnx-support.md#sx-support--ticket-opened), [Customer replied](./reference/triggers/scnx-services/scnx-support.md#sx-support--customer-replied), [Waiting for a response](./reference/triggers/scnx-services/scnx-support.md#sx-support--waiting-for-response) and [Support form submitted](./reference/triggers/scnx-services/scnx-support.md#sx-support--form-submitted)
- [Support bot steps](./reference/actions/scnx-services/scnx-support.md), for example [Open a support ticket](./reference/actions/scnx-services/scnx-support.md#sx-support--open-ticket), [Reply to the customer](./reference/actions/scnx-services/scnx-support.md#sx-support--reply-to-customer), [Get a support ticket](./reference/actions/scnx-services/scnx-support.md#sx-support--get-ticket) and [Get support statistics](./reference/actions/scnx-services/scnx-support.md#sx-support--get-analytics)
