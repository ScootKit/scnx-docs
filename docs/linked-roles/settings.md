---
sidebar_position: 6
description: Explore configuration options for your Linked Roles like authorization page themes.
title: "Linked Roles configuration: page and auth data"
sidebar_label: "Linked Roles Configuration"
---

# Linked Roles Configuration

At SCNX, we're always about offering as many configuration options as possible. Naturally, you can adjust the
[authorization page](#authorization-page) and other Linked Roles configuration.

## Authorization page {#authorization-page}

The authorization page is the page that users need to open when [claiming their role](/docs/linked-roles/claim-roles)
before being
redirected to Discord. The page features a short explainer, your server name and image.

You can configure the following attributes of your authorization page:

- The displayed server name and image on your authorization page.
- Adjust the theme of your authorization page. You can choose one of over 30 different themes for the authorization
  page - you can pick and browse using the live preview feature on
  your [Linked Roles configuration page](https://scnx.app/glink?page=linked-roles/configuration).
- Hide the short SCNX advertisement on your authorization page. This option is available with
  our [Professional plan](/docs/scnx/guilds/plans). On other plans the message stays on the page.

The authorization page will be automatically translated into the local language of the user who is
accessing the page based on their browser settings. The following languages are available:

- Officially supported languages: English, German.
- Machine-translated languages: Bengali, Croatian, Czech, Dutch, French, Hungarian, Italian, Japanese, Portuguese,
  Russian, Spanish, Turkish.

To adjust these fields and see a live preview of themes and changes,
open [the Linked Roles configuration page](https://scnx.app/glink?page=linked-roles/configuration) of your dashboard and
adjust the fields there.

![Authorization page themes](@site/docs/assets/linked-roles/authentification-page.jpg)

## Authentication details {#authentification-details}

You can review the authentication details used by your Linked Roles to communicate with Discord on
your [Linked Roles configuration page](https://scnx.app/glink?page=linked-roles/configuration). These values are helpful
if you missed a step during [setup](/docs/linked-roles). You won't be able to see entered tokens or secrets for security
reasons.

You can always [reset the details](#reset-auth-details) if you want to change your token or OAuth2 secret.

### Reset details {#reset-auth-details}

To reset the authentication details of your Linked Roles, visit
your [Linked Roles configuration page](https://scnx.app/glink?page=linked-roles/configuration). There, click on "Reset
authentication details". While resetting them does not
delete your Linked Roles and role assignments, you'll need to redo the [setup steps](/docs/linked-roles). If you use a
different bot after resetting, you'll need to remove the old bot from your server and instruct your members
to [claim their roles](/docs/linked-roles/claim-roles) again.

![Authentication details card with the Reset authentication details button marked](@site/docs/assets/linked-roles/reset.png)

### Disable Linked Roles {#disable-linked-roles}

:::warning Danger!
This cannot be undone.
:::

Unhappy with Linked Roles? You can always choose to disable them and delete all associated data.

To delete all Linked Role data, open
the [Linked Roles configuration page](https://scnx.app/glink?page=linked-roles/configuration) and click on "Disable
Linked-Roles". This will delete all data from SCNX regarding your Linked Roles. Claimed roles from Discord might not be
removed (as that data isn't stored at SCNX), you'll need to do this manually.

## Linked roles in custom command flows {#custom-bot-flows}

Flows built with Custom Commands V3 can read and change linked roles once you allow it on the Linked Roles
configuration page. Learn more in [Linked roles in your flows](/docs/custom-commands/scnx-linked-roles).
