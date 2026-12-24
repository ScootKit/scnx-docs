---
sidebar_position: 4
description: "Explains the Linked Roles user page in the SCNX dashboard: add a user by ID, change their roles and tagline, or delete the user. Public roles are excluded."
title: "Linked Roles users: assign, edit, remove roles"
sidebar_label: "Manage member's Linked Roles"
---

# Manage member's Linked Roles

In contrast to native roles on Discord, Linked Roles need to be assigned manually using the SCNX Dashboard.
Additionally, roles need to be [claimed by the users](/docs/linked-roles/claim-roles) before the role is given to the user.

:::success Give your admins access!
Your admins can also manage Linked Roles of users! Add them as a [Trusted Admin](/docs/scnx/guilds/trusted-admins) and
share this guide with them to allow them to edit users!
:::

## Add Linked Role {#add-role}

Before assigning a role to a user, make sure you've [created the Linked Role](/docs/linked-roles/role-management#create-linked-scnx-role).
You'll also need the User-ID of the user you want to add. To get this user ID,
follow [this guide from Discord](https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID).

Once you have copied the User-ID, open the [Linked Roles user page](https://scnx.app/glink?page=linked-roles/users).
Click on
"Add User" to add another user.

Next, enter the User-ID you previously copied, enter an optional tagline and select which roles the user should receive.
Please note that [public roles](/docs/linked-roles/role-management#public-roles) can't be assigned or removed, as these roles can be
claimed by any user.

![Form for a new user with the User-ID field, the Linked Role Staff member switched on and a tagline](@site/docs/assets/linked-roles/add-role.png)

Once you have saved the changes, the user will be able to [claim the role](/docs/linked-roles/claim-roles). You can send the user a link
to our guide, so they know what to do:
[`https://scootk.it/claim-linked-roles`](https://scootk.it/claim-linked-roles).

## Manage user roles {#remove-role}

:::info Public roles can't be removed
Any [public roles](/docs/linked-roles/role-management#public-roles) can't be removed from users, as they can be claimed by any user.
:::

To manage the Linked Roles of a user, open the [Linked Roles user page](https://scnx.app/glink?page=linked-roles/users)
of your dashboard. There, you can search for the user you want to edit by their username or ID. Alternatively, you can
filter by roles to find the desired user.

Once you have located the user, click on their dashboard entry to view the user management interface. There, you can
edit their roles and tagline.

While removed roles will be removed from the user within a few minutes, new roles need to
be [claimed manually](/docs/linked-roles/claim-roles). You can send the user a link to our guide, so they know what to do:
[`https://scootk.it/claim-linked-roles`](https://scootk.it/claim-linked-roles).

## Remove Linked Role user {#delete-user}

To remove a Linked Role user, open the [Linked Roles user page](https://scnx.app/glink?page=linked-roles/users)
of your dashboard. There, you can search for the user you want to delete by their username or ID. Alternatively, you can
filter by roles to find the desired user.

Once you have located the user, click on their dashboard entry to view the user management interface. There, you can
click on "Delete user" to delete the user data. Deleting the user will result in all of their roles being removed and
them needing to re-authorize if they plan to claim roles again. Please note that this won't prevent users from
re-claiming [public roles](/docs/linked-roles/role-management#public-roles) at any time.
