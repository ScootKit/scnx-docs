---
sidebar_position: 5.7
title: "Linked roles in flows: grant, revoke and react"
description: "Use SCNX linked roles in a flow: grant or revoke a linked role as a reward, set a member's tagline and react when a member links or unlinks their account."
sidebar_label: "Linked roles"
---

# Linked roles in flows

:::note Needs the beta version of your bot
Steps and triggers for SCNX services aren't part of the stable bot version yet. Switch your bot to the [public beta](/docs/scnx/guilds/bots#beta) to use them.
:::

Flows can work with the [linked roles](/docs/linked-roles/intro) of your server. Linked roles are the roles members get in Discord after they link an account on the SCNX linked roles page. With flows, you can hand them out and take them away as part of your own commands and automations, and react when a member links or unlinks their account.

## What you can build {#use-cases}

- **A linked role as a reward.** Grant a linked role when a member wins an event, reaches a level or buys something, and revoke it when the reward ends.
- **A personal tagline.** Set the short text shown beside a member's linked roles, for example their rank in a season.
- **A welcome after linking.** When a member links their account, send a thank-you message, grant a normal Discord role or log it for your team.
- **A clean-up after unlinking.** When an account link ends, remove the roles that depended on it.
- **A look-up.** Read which linked roles a member holds and whether they have linked their account yet.

## Grant a linked role before the member has linked {#grant-before-linking}

**Grant a linked role** works even if the member has not linked their account yet. The role is kept for them and applied as soon as they link. In that case the output **Prepared before linking** is true. Up to 500 members per server can be waiting at the same time. After that, the step ends with the error **Too many members waiting to link**. **Set a member's linked roles tagline** works the same way.

Two roles cannot be granted or revoked by a flow: the roles everyone gets automatically, and a role that is not one of your server's linked roles. A member who holds no linked role at all cannot link, so setting a tagline for them ends with **Member cannot link**.

## You decide what flows may do {#permissions}

A flow can only act on linked roles after you allow it. Switch on **Allow custom bot flows** in the settings of the product, then switch on each permission below it separately. The permissions are, for example, granting and revoking roles, removing account links and reading linked roles. A step without its permission fails with a message that names the switch to turn on. See the [overview of SCNX services in flows](./scnx-services.md) for how this works across all products.

Triggers for linked roles have the setting **Include events from flows**. It is off by default, so a flow does not start from what flows did themselves.

## Triggers and steps {#triggers-and-steps}

**Triggers**

| Trigger                                                                                                                   | Fires when                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Linked roles account linked](./reference/triggers/scnx-services/scnx-linkedroles.md#sx-linkedroles--user-linked)         | A member finishes linking their account.                                                                                                                                    |
| [Linked roles changed for a member](./reference/triggers/scnx-services/scnx-linkedroles.md#sx-linkedroles--roles-changed) | The linked roles of one member change in the dashboard or through a flow.                                                                                                   |
| [Linked roles account unlinked](./reference/triggers/scnx-services/scnx-linkedroles.md#sx-linkedroles--user-unlinked)     | An admin or a flow removes the link, or a member left the server and your settings remove their roles. It does not fire when the member disconnects the app inside Discord. |

**Steps**

| Step                                                                                                                     | What it does                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| [Grant a linked role](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--grant-role)                  | Gives a member a linked role.                                 |
| [Revoke a linked role](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--revoke-role)                | Takes a linked role away from a member.                       |
| [Set a member's linked roles tagline](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--set-tagline) | Sets or clears the short text beside a member's linked roles. |
| [Remove a member's account link](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--remove-link)      | Removes the link, so the member has to link again.            |
| [Get a member's linked roles](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--get-user)            | Reads the roles, link state and tagline of one member.        |
| [List the linked roles](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--list-roles)                | Lists the linked roles of your server.                        |

All inputs, outputs and error cases are in the generated reference: [triggers](./reference/triggers/scnx-services/scnx-linkedroles.md) and [steps](./reference/actions/scnx-services/scnx-linkedroles.md).
