---
title: "Creator server: live alerts and giveaways"
sidebar_label: "Creator community"
description: "A setup recipe for streamers and video creators: Twitch and YouTube alerts, ping roles, a live role, giveaways, levels and suggestions."
---

# Creator or streamer community

For Twitch streamers, YouTube creators and their communities. At the end, fans choose which alerts ping them, go-live messages post by themselves, and giveaways reward the people who take part.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- Channels `#live`, `#videos`, `#roles`, `#giveaways` and `#ideas`, and the roles "Stream ping", "Video ping" and "Live".
- The number of YouTube channels you can watch depends on your plan, see [plan restrictions](/docs/scnx/guilds/plans#features).

## Set it up {#setup}

### 1. Ping roles first {#ping-roles}

On the [Bot Log-In page](/docs/custom-bot/login-as-bot), send a message to `#roles` with **Self-Role Buttons** for "Stream ping" and "Video ping". This way you never need @everyone.

### 2. Twitch live messages {#twitch}

Enable [Twitch-Notifications](https://scnx.app/glink?page=bot/modules?query=twitch) and add a streamer:

| Field         | Example value                                                       |
| ------------- | ------------------------------------------------------------------- |
| Streamer      | your login name from `twitch.tv/name`, not a link                   |
| Channel       | #live                                                               |
| Live-Messages | "@Stream ping `%streamer%` is live: `%title%` (`%game%`) `%url%`" |
| Use Live-Role | On, with your Discord user ID and the role "Live"                   |

Pick the role mention in the message editor. The bot checks every three minutes.

### 3. YouTube uploads {#youtube}

Enable [YouTube-Notifications](/docs/custom-bot/modules/integrations/youtube-notifications). Add your @-handle for videos and, in the second file, for livestreams. You can turn on **Ignore shorts?**. Only videos from the last 24 hours are announced.

### 4. Giveaways that are fair {#giveaways}

Enable [Giveaways](/docs/custom-bot/modules/community/giveaways). Start one like this:

`/gmanage start channel:#giveaways prize:Game key duration:3d winner-count:2 required-messages:20`

- `required-messages` counts messages written after the start, so lurkers who join only for prizes do not enter at once.
- Set **Message-Count-Mode** to count only real chat channels, or people spam to qualify.
- **Multiple Entries** can give subscriber or booster roles extra chances.
- Requirements are checked again at the draw. Say the rules in your prize text or channel.

Do not reward invites with entries. It breaks Discord's rules and our terms.

### 5. Levels and ideas {#levels}

Enable [Levels](/docs/custom-bot/modules/community/levels) and give a role at level 5 or 10, for example access to `#regulars`. Enable [Suggestions](/docs/custom-bot/modules/administration/suggestions) for `#ideas`, so fans vote on your next stream topics.

## Questions people ask {#questions}

**Can the bot announce TikTok, Reddit or blog posts too?** There are separate modules for [TikTok](/docs/custom-bot/modules/integrations/tiktok-notifications), [Reddit](/docs/custom-bot/modules/integrations/reddit-notifications) and [RSS feeds](/docs/custom-bot/modules/integrations/rss-notifications). Set them up one at a time and send each to the channel and ping role that fits.

**Can it watch more than one streamer?** Yes. Add one entry per streamer in the Twitch settings. Each entry has its own message, channel and, if you want, live role.

**Is the live message instant?** No. The bot checks every few minutes, so expect a short delay after you start your stream.

**Can I draw a giveaway again if a winner does not answer?** Yes, with `/gmanage reroll` and the message ID of the giveaway. Turn on `prevent-duplicates` so earlier winners are not drawn again. Win roles stay on the earlier winner, remove them yourself.

**Who may start giveaways?** By default, members with **Manage Messages**. Change this for your moderators in Discord's command permissions.

**Do I need one alert channel per platform?** No, that is your choice. One shared channel is enough for a small community. If you post often, split streams and videos, so members can mute each channel on its own.

## Test it with a second account {#test}

1. Click both ping buttons and check the roles.
2. Start a short stream or wait for your next one, then check the message and the "Live" role.
3. Start a giveaway with `duration:5m` and `required-messages:3`, enter with the second account and check the draw.
4. Run `/profile` after a few messages.
5. Use `/suggestion` and vote on it.

## What usually goes wrong {#problems}

**No live message.** You entered a link instead of the login name, or the bot lacks **Send Messages** or **Embed Links** in `#live`. Wait at least three minutes.

**The role is not pinged.** The role is not mentionable and the bot lacks the permission to mention roles.

**The "Live" role is not given.** The bot's role must be above it, the user ID must be right and you must be on the server.

**A fan cannot enter the giveaway.** They have not written enough messages in counted channels. `/gmessages` shows their progress.

## What to add next {#next}

- [Automatic Messages](/docs/custom-bot/modules/tools/auto-messager) for a weekly stream schedule.
- Commands for your own rewards, such as a quote list or a request queue, with [Custom Commands](/docs/custom-commands/intro).

## Related pages {#related}

- [New members](/docs/use-cases/member-onboarding)
- [Raid and spam protection](/docs/use-cases/raid-and-spam-protection)
- [Temp channels](/docs/custom-bot/modules/community/temp-channels)
