---
title: "Several servers: bots, plans and access"
sidebar_label: "Several servers"
description: "How to run SCNX on more than one Discord server: one bot per server, plan pricing for extra servers, team access and what you can reuse."
---

# Run several Discord servers

For owners with more than one server, for example a public community and a separate staff or partner server, or one server per language or game. This page shows what you set up per server, what you can reuse and what is not possible.

## What is separate on each server? {#separate}

| Per server                                              | Note                                                    |
| ------------------------------------------------------- | ------------------------------------------------------- |
| Custom-Bot and Support Bot                              | At most one of each, each works only on its own server  |
| Modules, settings and custom commands                   | Changing them on one server changes nothing on another  |
| Levels, warnings, tickets and other data your bot stores | Not shared between servers                             |
| Plan                                                    | A paid plan applies to one server                       |
| Trusted Admins                                          | Granted server by server                                |
| [File library](/docs/scnx/guilds/files) and backups     | Belong to the server                                    |

Your SCNX login is the same for all of them. You switch between servers in the dashboard.

## Set up the second server {#setup}

1. [Add the server to SCNX](/docs/setup). You need to own it or have **Administrator**.
2. [Set up its own Custom-Bot](/docs/custom-bot). Creating the bot needs the owner or a co-owner. Create a new Discord application for it and do not reuse the token of your first bot. You can give both bots the same name and picture.
3. Enable and configure the modules you need there.
4. Add your helpers as [Trusted Admins](/docs/scnx/guilds/trusted-admins#permissions) on this server too.

## Plans for several servers {#plans}

Each server has its own plan. Your servers do not all need the same one, and a small server can stay on our Starter plan.

When you upgrade, you can add [additional servers](/docs/scnx/guilds/plans#additional-servers) to the subscription at a reduced price. [Lifetime-Plans](/docs/scnx/guilds/plans#lifetime) belong to your account and can be moved between servers.

To remove a server from a shared subscription or to move a plan, [contact us](https://scnx.app/help) before you cancel or delete anything.

## What can you reuse? {#reuse}

- **Message designs:** in the message editor, use [Share message](/docs/scnx/guilds/message-editor#share), open the link and copy the message there. Then use **Paste message** in the editor on your other server and check the channels and roles in it. It is a copy, later changes are not synced.
- **Module messages:** with a marketplace organization you can save the messages of a module's configuration file as a [configuration template](/docs/scnx-api/marketplace/shared-content#configuration-templates) and apply it to your other server. It overwrites those messages there and changes no other settings.
- **Module settings with an AI assistant:** connect [your AI assistant](/docs/custom-commands/mcp#bot-modules) and allow it to use the bot modules of both servers. It can read the settings on one server and set them on the other. Tell it which channels and roles to use there. Messages with embeds or buttons stay in the editor.
- **Your own automations:** with [Custom Commands V3](/docs/custom-commands/intro) (beta), you can [publish a module](/docs/custom-commands/sharing) and install it on your other server with its share link. Publishing needs an organization, see the steps there.
- **Channels and roles:** [restore a backup on another server](/docs/scnx/guilds/backups#restore-other-server) that you own. It needs its own bot that is running and taking backups. A backup copies the Discord server, not your bot settings. Read what gets overwritten before you restore.
- **Announcements:** let the other server follow your announcement channel in Discord. [Automatic Publishing](/docs/custom-bot/modules/tools/auto-publisher) sends new posts to followers.

There is no sync that keeps module settings the same on two servers. Plan some time for setting up and later changes.

## What is not possible {#limits}

- **One bot on two servers.** A bot works only on the server it was created for.
- **Shared levels, warnings or economy across servers.** Each bot keeps its own data.
- **Moderation actions that carry over.** A ban on one server does not ban the person on your other server.
- **One ticket team across two servers with one Support Bot.** Each server has its own Support Bot and its own tickets.

If you want to **move** to a new server instead of running both, see [transferring data](/docs/scnx/guilds/faq#transfer). Read it before you set up the new server's settings, because a full transfer overwrites them. For requirements beyond this, ask about our [Enterprise plan](/docs/scnx/guilds/plans#enterprise).

## Check the second server {#test}

1. Open the dashboard and check that the right server is selected before you save.
2. Join the new server with a second account and test each enabled module.
3. Ask a helper to log in and confirm they see only what you granted.

## What usually goes wrong {#problems}

**Your first bot does not work on the second server.** It was created for the first one. Set up a new bot on the second server.

**A paid feature is missing on one server.** The plan is on another server. Check the pricing page of this server.

**A helper cannot see the new server.** Trusted Admin access was only granted on the first one.

## Related pages {#related}

- [Bots on SCNX](/docs/scnx/guilds/bots#invite-bot)
- [Plans and subscriptions](/docs/scnx/guilds/plans)
- [Big server changes](/docs/use-cases/before-big-changes)
