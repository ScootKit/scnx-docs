---
title: "Releases and outages: keep users informed"
sidebar_label: "Releases and outages"
description: "A setup recipe for software vendors: ping roles, release feeds, status page updates, publishing to follower servers and support answers during outages."
---

# Announce releases and outages

For teams that run the Discord server of a software product, an API or a hosted service. At the end, new releases appear by themselves, users choose what pings them, and during an outage they find one clear answer.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- Channels `#announcements` (a Discord announcement channel), `#changelog` and `#status`.
- **View Channel**, **Send Messages** and **Embed Links** for the bot in all three.
- Running SCNX for a commercial purpose needs our Professional plan, see [commercial usage](/docs/scnx/guilds/faq#commercial-usage).

Make all three channels read-only for members, so updates are not buried in replies.

## Set it up {#setup}

### 1. Let users choose their pings {#ping-roles}

On the [Bot Log-In page](/docs/custom-bot/login-as-bot), post a message with one **Self-Role Button** each for "Releases" and "Incidents", each toggling its role. The bot needs **Manage Roles** and its role must be above both.

### 2. Post releases automatically {#release-feed}

Enable [RSS-Notifications](/docs/custom-bot/modules/integrations/rss-notifications) and add a feed. For releases of a public GitHub repository, the feed address is `https://github.com/OWNER/REPOSITORY/releases.atom`.

| Field               | Example value                                                |
| ------------------- | ------------------------------------------------------------ |
| Channel             | #changelog                                                   |
| RSS / Atom Feed URL | your release or changelog feed                               |
| Message             | `<@&ROLE_ID> New release: %title% %url%`                     |

Put the role mention in the message text, not in an embed. The bot checks every fifteen minutes and only announces items published within the last thirty minutes. How many feeds you can add depends on your plan.

### 3. Announce big releases yourself {#announcements}

Write release notes for `#announcements` in Bot Log-In and [schedule them](/docs/custom-bot/login-as-bot#scheduling) for the minute your release goes live.

Enable [Automatic Publishing](/docs/custom-bot/modules/tools/auto-publisher), so customers who follow your channel get the posts on their own servers. Turn **Ignore bots?** off, because these posts come from your bot.

### 4. Show incidents in `#status` {#status}

If your status page offers an RSS or Atom feed, add it as a second feed with `#status` as channel and the "Incidents" role in the message. The module announces new feed items. A later change to an item it already posted is not posted again, so post follow-ups yourself in Bot Log-In.

A feed is no monitoring: it only shows what your status page publishes, a few minutes later.

### 5. Answer "is it down?" {#support}

During an incident, post the current state in `#status` and point to it. If you use our [Support Bot](/docs/support-bot) with [AI FAQ](/docs/support-bot/ai-faq/intro) (in beta, needs our Unlimited plan or higher and AI credits):

1. Add an [FAQ entry](/docs/support-bot/ai-faq/faq-entries) "Current incident" that says what is affected, what users can do and where updates appear.
2. With the [pre-ticket gatekeeper](/docs/support-bot/ai-faq/pre-ticket-gatekeeper), users with a topic ticket see the answer first and can still open the ticket.
3. Archive the entry when the incident is over.

The full ticket setup is in [Product support](/docs/use-cases/product-support).

### 6. Optional: connect your tools directly {#flows}

With [Custom Commands V3](/docs/custom-commands/intro), which is in beta, a flow can start when [GitHub reports a release](/docs/custom-commands/reference/triggers/bot-integrations/collection-github#github-release-changed), without waiting for the feed. There are also [Statuspage actions](/docs/custom-commands/reference/actions/bot-integrations/collection-statuspage), for example to list unresolved incidents in a slash command. Which external hosts flows may call depends on your plan, see [allowed services](/docs/custom-commands/integrations#allowed-services).

If you use both a flow and a feed for releases, turn one off so nothing is posted twice.

## What users see {#users}

Two buttons to choose pings, release posts in `#changelog`, your notes in `#announcements` (also on servers that follow it) and incidents in `#status`.

## Test it before you rely on it {#test}

1. Click the role buttons with a second account.
2. Check the status line above each feed on the configuration page: it says whether the feed is monitored and names problems.
3. Schedule a test note for a private announcement channel and check that it is published.
4. Ask your bot the incident question in the **Test chat** of the AI FAQ.

## What usually goes wrong {#problems}

**Nothing appears after you add a feed.** Older items are not sent. Wait for the next new item.

**The role is not pinged.** The mention is inside an embed, or the role is not mentionable and the bot may not mention all roles.

**Followers do not get the posts.** **Ignore bots?** is on, the channel is not an announcement channel, or Discord's publishing limit was reached.

**A feed stays empty.** The feed needs a login, is only reachable in your network or blocks data centers.

## Related pages {#related}

- [Game community](/docs/use-cases/game-studio)
- [Product support](/docs/use-cases/product-support)
- [RSS-Notifications reference](/docs/custom-bot/modules/integrations/rss-notifications)
