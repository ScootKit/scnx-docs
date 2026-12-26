---
title: "Game community: bug reports and playtests"
sidebar_label: "Game community"
description: "A setup recipe for a game studio server: a bug report forum, announcements, playtest applications, ping roles and private tickets."
---

# Game community server

For studios and teams that run the Discord server of a game. At the end, players report bugs in a forum, announcements reach the right people, playtesters apply with a form, and private cases go into tickets.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot). All modules below work with it.
- A forum channel for bugs, an announcement channel, a private channel for applications and a role "Playtester".
- The number of application categories depends on your plan, see [plan restrictions](/docs/scnx/guilds/plans#features). Commercial use of SCNX needs our Professional plan, see [commercial usage](/docs/scnx/guilds/faq#commercial-usage).

Switch modules on under [Modules](https://scnx.app/glink?page=bot/modules) and set them up under [Configuration](https://scnx.app/glink?page=bot/configuration). Reload the configuration after you save.

## Set it up {#setup}

### 1. Bug reports in a forum {#bugs}

1. Create a forum channel `#bug-reports`. Add the tags "Fixed", "Confirmed" and "Duplicate".
2. Enable the [Forum Support](/docs/custom-bot/modules/support/forum-support) module and add the channel under **Forum Channels**.

| Field                 | Example value                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| Post Creation message | "Thanks %userMention%. Please add: platform, game version, steps to reproduce, a screenshot or video." |
| Add close button?     | On                                                                                                     |
| Staff-Roles           | Developer, Community manager                                                                           |
| Add tag when closing? | On                                                                                                     |
| Closed Tag            | Fixed                                                                                                  |

The bot posts your message as the first reply and pins it. Your team closes a post with the button or with **Apps > Close Thread**.

This module is not the Forum Support of the Support Bot, which adds claiming and a queue and is in early access.

### 2. Announcements {#announcements}

1. Make `#announcements` an announcement channel and enable [Automatic Publishing](/docs/custom-bot/modules/tools/auto-publisher). Servers that follow your channel then get every post.
2. Write patch notes on the [Bot Log-In page](/docs/custom-bot/login-as-bot). You can [schedule them](/docs/custom-bot/login-as-bot#scheduling) for your release time.

Messages sent by bots are only published if **Ignore bots?** is off. Turn it off if you write announcements as your bot.

### 3. Ping roles {#ping-roles}

Post a message with **Self-Role Buttons** in `#roles` on the Bot Log-In page, one button per role: "Patch notes", "Events", "Playtest news". Mention the matching role in your announcements. Players choose what pings them. See [the message editor](/docs/scnx/guilds/message-editor).

The bot needs **Manage Roles**, and its role must be above these roles.

### 4. Playtest applications {#playtests}

Enable [Applications](/docs/custom-bot/modules/support/applications) and create a category:

| Field                                 | Example value                                                 |
| ------------------------------------- | ------------------------------------------------------------- |
| Application Category Name             | Playtest                                                      |
| Notification Channel                  | #playtest-applications                                        |
| Use a Discord form instead of DM chat | On                                                            |
| Application form                      | Platform, hours per week, hardware, what did you test before? |
| Roles                                 | Playtester                                                    |

Add an [application panel](/docs/custom-bot/modules/support/applications#configuration-panels) in `#playtest`, so players can apply with one click. When a team member clicks **Approve**, the player gets the role. Make a private channel that only this role can see.

A Discord form has at most 5 text questions. Longer applications work with the DM chat.

### 5. Private cases {#private}

Accounts, payments and harassment reports do not belong in a public forum. Use the [Tickets module](/docs/custom-bot/modules/support/tickets) with one category "Account help", or the [Support Bot](/docs/use-cases/product-support) if you need topics, AI answers and reports.

## Common questions {#questions}

**Can players also report bugs privately?** Yes, with the ticket category from step 5. This makes sense for security issues or if screenshots show personal data. Add that hint to your forum template too.

**Can the bot copy bugs into our issue tracker automatically?** Not with the forum module. You build your own flow for that, see [What to add next](#next).

## Test it with a second account {#test}

1. Create a bug post. The bot should reply with your template and a close button.
2. Close it and check that the "Fixed" tag is added.
3. Click a ping role button twice and watch the role being added and removed.
4. Send a playtest application, approve it with your own account, and check the role and the private channel.
5. Post in `#announcements` and check that the message was published.

## What usually goes wrong {#problems}

**Forum Support switches itself off after a close.** The tag in **Closed Tag** does not exist in the forum. Create it with exactly that name, then enable the module again.

**No reply in new posts.** The channel is not added under **Forum Channels**, or the bot lacks **Send Messages in Threads** there.

**An approved player gets no role.** The bot's role is below "Playtester".

**Announcements are not published.** Discord limits how often you can publish. Messages from bots are skipped while **Ignore bots?** is on.

## What to add next {#next}

- [Suggestions](/docs/custom-bot/modules/administration/suggestions) for feature ideas with votes.
- To create issues in your tracker from a bug post, build a flow with Custom Commands, for example with the [Jira](/docs/custom-commands/reference/actions/bot-integrations/collection-jira) or [GitHub](/docs/custom-commands/reference/actions/bot-integrations/collection-github) actions.

## Related pages {#related}

- [Raid and spam protection](/docs/use-cases/raid-and-spam-protection)
- [New members](/docs/use-cases/member-onboarding)
- [Automatic Messages](/docs/custom-bot/modules/tools/auto-messager)
