---
sidebar_position: 5.7
title: "SCNX services in flows: support bot, voice support, linked roles and sites"
description: "Let flows react to and control the other SCNX products of your server: tickets, voice support, linked roles and your site. What you can build, how you stay in control and what to expect."
sidebar_label: "SCNX services"
---

# SCNX services in flows

:::note Needs the beta version of your bot
Steps and triggers for SCNX services aren't part of the stable bot version yet. Switch your bot to the [public beta](/docs/scnx/guilds/bots#beta) to use them.
:::

Flows can work with the other SCNX products your server runs. In the step and trigger picker, the **SCNX** category has one section per product. You can open a ticket when a member gets a role, tell your team when a customer replies, hand out a linked role after a purchase or publish a site post on a schedule, all without leaving the flow editor.

## The four products {#products}

| Product                                                | What you can build                                                                                         | Page                                            |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Support bot](/docs/support-bot/intro)                 | Open a ticket for a new member, ping a team channel when a customer replies, post weekly ticket statistics | [Support bot in flows](./scnx-support.md)       |
| [Voice support](/docs/support-bot/voice-support/intro) | Announce callers in a team channel, pull the next caller automatically, end calls, add notes               | [Voice support in flows](./scnx-voice.md)       |
| Linked roles                                           | Grant or revoke a linked role and react when a member links or unlinks their account                       | [Linked roles in flows](./scnx-linked-roles.md) |
| Sites                                                  | Create site posts as draft, published or scheduled, and react to submitted site forms                      | [Sites in flows](./scnx-sites.md)               |

## Availability {#availability}

All integrations are available to everyone on every plan, including the SCNX services. Plan limits such as activity units and storage still apply. SCNX steps cost activity units like other Discord steps. They cannot be used in marketplace apps yet.

## You stay in control {#control}

A flow can only act on a product after you allow it:

- Switch on **Allow custom bot flows** in the settings of the product. For the support bot, the switch is called **Custom bot flows**.
- Below it, each permission can be switched on its own, for example **Open tickets** or **Reply and add notes**. Give a flow only what it needs.
- A step without its permission fails. The message names the switch you have to turn on.

## Safer by default {#safe}

- Text written by members or website visitors, such as form answers and ticket messages, cannot be wired straight into a member, role, topic or ticket input. The flow check warns you and asks you to look the value up or use a fixed value instead.
- Support triggers have **Include events from flows**, off by default. Without it, a flow does not start from what flows did themselves.
- Test runs never touch real tickets, messages, roles or posts for SCNX steps. They return realistic example results.

## Errors and late events {#errors}

- A failed SCNX step says in the run history what happened and what to do, in your bot language, instead of showing a code.
- If your bot was offline, events are delivered afterwards with their original time. Use the **Arrived late** and **Event age** outputs of the trigger to skip old ones, for example with an **If** at the start of the flow.

## Starter template {#template}

The starter template **Open a ticket for an onboarding role** opens a ticket when a member gets your onboarding role. Use it as a base for your own onboarding flow.

## Related pages {#related}

- [Integrations](./integrations.md)
- [Limits and safety](./limits-and-safety.md)
- [Executions and run history](./executions.md)
