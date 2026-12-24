---
sidebar_position: 5.9
title: "Voice support in flows: queue, callers and calls"
description: "Follow the voice support queue from a flow, announce callers to your team, pull the next caller, end calls and add notes."
sidebar_label: "Voice support in flows"
---

# Voice support in flows

:::note Needs the beta version of your bot
Steps and triggers for SCNX services aren't part of the stable bot version yet. Switch your bot to the [public beta](/docs/scnx/guilds/bots#beta) to use them.
:::

Flows can follow the queue of [voice support](/docs/support-bot/voice-support/intro) and manage callers and calls. This page is part of [SCNX services in flows](./scnx-services.md); the other products are [Support bot](./scnx-support.md), [Linked roles](./scnx-linked-roles.md) and [Sites](./scnx-sites.md).

## What you can build {#use-cases}

- **Announce callers:** post in a team channel when a caller joins the queue, so your team knows someone is waiting.
- **Pull the next caller automatically:** when a staff member joins a support channel, pull the next waiting caller into their call.
- **End calls:** end a call from a flow, for example after a time limit.
- **Notes and priorities:** add a note to a call, or give a waiting caller priority, for example for members with a certain role.

## Control and safety {#control}

Voice steps work only after you switch on **Custom bot flows** in the support bot settings, and each permission below it is switchable on its own. Most voice steps need **Close and claim tickets**; disconnecting a caller from the queue channel also needs **Admin actions**. A step without its permission fails with a message that names the switch. See [SCNX services in flows](./scnx-services.md#control).

A voice call is handled through a handle, like a ticket: it comes from a voice trigger or step and is wired into the next voice step. It cannot be typed in or built from text. The block list of the support bot is shared with voice support, so blacklisting a member in the [support bot steps](./scnx-support.md) blocks them here too.

Events that arrive late carry **Arrived late** and **Event age**, so you can skip old ones.

## Triggers and steps {#reference}

- [Voice support triggers](./reference/triggers/scnx-services/scnx-voice.md), for example [Voice caller joined the queue](./reference/triggers/scnx-services/scnx-voice.md#sx-voice--user-queued), [Voice call started](./reference/triggers/scnx-services/scnx-voice.md#sx-voice--call-started) and [Voice call ended](./reference/triggers/scnx-services/scnx-voice.md#sx-voice--call-ended)
- [Voice support steps](./reference/actions/scnx-services/scnx-voice.md), for example [Get the voice queue](./reference/actions/scnx-services/scnx-voice.md#sx-voice--get-queue), [Pull the next voice caller](./reference/actions/scnx-services/scnx-voice.md#sx-voice--pull-next), [End a voice support call](./reference/actions/scnx-services/scnx-voice.md#sx-voice--end-call) and [Add a voice support note](./reference/actions/scnx-services/scnx-voice.md#sx-voice--add-note)
