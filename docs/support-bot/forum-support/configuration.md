---
sidebar_position: 2
title: "Forum Support configuration: all settings"
description: "Reference for every Forum Support setting: AI auto-answers, queue and SLA, wait time, messages, blocklist, forum channels, team notification and close DM."
sidebar_label: "Configuration"
---

# Forum Support Configuration

This page walks through every Forum Support setting in plain language. You'll find them all under **Forum Support** in your [Support Bot dashboard](https://scnx.app/glink?page=support-system/manage). You don't have to set up everything at once - the only things you truly need to get started are a [forum channel](#forum-channels) and at least one [staff member role](#main).

:::tip No code required
Everything here is configured with toggles and dropdowns in the dashboard. You never edit files or write code.
:::

## Before you start {#before-you-start}

You'll need:

- A **public forum channel** in your Discord server (Discord's "Forum" channel type). This is where members will post.
- A **text channel** for the staff queue panel (where your team claims threads).
- At least one **role** that identifies your support team.

If you don't have a forum channel yet, create one in Discord first (**Create Channel → Forum**), then come back to the dashboard.

## Configuration page {#main}

The main **Configuration** page holds your overall settings. The most important ones:

| Setting                                | What it does                                                                                                                                                            |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Enable Forum Support**               | Turns the whole system on or off. While off, the bot ignores your forum channels and the `/forum` commands are hidden.                                                  |
| **Maintenance mode**                   | Temporarily pauses handling of new threads without fully disabling the system.                                                                                          |
| **Staff panel channel**                | The text channel where the live queue panel is posted. Your team claims and picks up threads from here. If left empty, the panel is posted in the forum channel itself. |
| **Staff member roles**                 | Anyone with one of these roles is treated as support staff - they can claim threads, use the buttons, and run the `/forum` commands.                                    |
| **No reminders outside opening hours** | When on, staff/inactivity reminders are only sent during your [opening hours](/docs/support-bot/general/opening-hours), so your team isn't pinged overnight.            |
| **Enable transcripts**                 | When on, a full transcript of each closed thread is saved to [modmail.net](/docs/support-bot/general/modmail-net) and can be attached to the log channel and close DM.  |

### AI auto-answers {#ai}

If AI is available for your server, you can let the bot try to answer a new thread before a human gets involved. The member is then asked whether the answer helped - "yes" closes the thread, "no" hands it to your team. This is a great way to deflect common, repeat questions.

| Setting                    | What it does                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Enable AI auto-answers** | Lets the bot post an AI first response on new threads.                                                                               |
| **AI summary on claim**    | When a staff member claims a thread, the bot DMs them a short AI summary of the conversation so far, so they can catch up instantly. |

:::info AI usage
AI answers and summaries use your server's AI Coins. The AI section only appears when AI is available for your server.
:::

### Queue & SLA {#queue}

Keep threads moving and close out the ones that have gone quiet.

| Setting                                                       | What it does                                                                                                                                                                                             |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Unanswered claimed reminder**                               | If a staff member claims a thread but doesn't reply within this time, they get a nudge. Example: `24h`.                                                                                                  |
| **Unclaimed thread reminder**                                 | If a new thread sits in the queue unclaimed for this long, your team is reminded. Example: `6h`.                                                                                                         |
| **Auto-close**                                                | When on, threads with no activity are closed automatically.                                                                                                                                              |
| **Notification before close**                                 | How long of silence before the member gets a "this will close soon" warning. Example: `24h`.                                                                                                             |
| **Auto-close timeframe**                                      | How long of silence before the thread is actually closed. Example: `48h`.                                                                                                                                |
| **Allow staff to turn off auto-close for individual threads** | When on, staff can use `/forum autoclose` to keep a thread from being closed due to inactivity.                                                                                                          |
| **Allow staff to put threads on hold**                        | When on (default), staff can pause a thread's auto-close and reminders with `/forum hold` and continue with `/forum resume`. The messages posted in the thread are editable under [Messages](#messages). |
| **Notify the team about new threads**                         | Optionally ping your staff roles in a channel whenever a new thread opens. See [Team notification](#team-notification).                                                                                  |

:::tip Time values
Time fields accept friendly values like `30m`, `6h`, or `48h` (minutes, hours, days).
:::

### Wait time (ETA) {#wait-time}

Show members an estimated wait time in their thread, so they know what to expect. The estimate adapts automatically based on how quickly your team has been resolving recent threads. Learn more in [Estimated wait time](/docs/support-bot/general/estimated-wait-time).

| Setting                        | What it does                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------- |
| **Enable ETA messages**        | Posts an estimated wait time in new threads.                                     |
| **Refresh interval (minutes)** | How often (in minutes) the wait-time message is updated after it's first posted. |
| **Cushion minutes**            | Extra minutes added to the estimate so you under-promise and over-deliver.       |
| **Maximum ETA (hours)**        | A cap so the estimate never shows an unhelpfully large number.                   |

### Messages {#messages}

Every message the bot posts is fully customizable with our message editor - text, embeds, colors and [placeholders](/docs/support-bot/general/global-placeholders) like the member's name. The forum messages you can edit include:

- **Default welcome message** - posted and pinned when a thread opens.
- **Claimed message** - posted when a staff member claims the thread.
- **Handed-back message** - posted when a staff member returns a thread to the queue.
- **ETA message** - the estimated wait shown to the member.
- **AI answer - accepted** and **AI answer - still need help** - the acknowledgements for the yes/no buttons.
- **Inactivity warning** - the warning sent before an inactive thread auto-closes.
- **Closed-hours notice** - shown when a member posts outside your opening hours (see below).
- **Feedback request** - the message asking the member to rate their experience.

### Closed-hours notice {#closed-notice}

Turn on **Send closed-hours notice** to automatically let members know when they post outside your [opening hours](/docs/support-bot/general/opening-hours). The message can include your opening hours so people know when to expect a reply. Your team still sees the thread - this just sets expectations.

### Open post limit {#open-thread-limit}

Keep a single member from filling your forum with posts. When the limit is on, the bot counts how many posts that member already has open in the same forum channel and turns away anything above your maximum.

Discord gives bots no way to stop a post from being created, so the bot acts right after the post appears. The count is live - as soon as one of the member's posts is closed, whether the member presses **Mark as solved**, your team closes it, or it auto-closes, a slot frees up again. There is no reset schedule and no counter to clear.

| Setting                          | What it does                                                                                                                                                                                                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Limit open posts per member**  | Turns the limit on. Off by default.                                                                                                                                                                                                                                                                                 |
| **Maximum open posts**           | How many posts one member may have open at the same time in the same forum channel. `1` or higher, `3` by default.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Limit open posts per member" is enabled._</blockquote></details></small>                                       |
| **Count posts that are on hold** | When on, posts your team has put on hold still count against the member. Off by default, so a post on hold doesn't stop them from asking something else.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Limit open posts per member" is enabled._</blockquote></details></small> |
| **Exempt roles**                 | Members with any of these roles are never limited.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Limit open posts per member" is enabled._</blockquote></details></small>                                                                                                       |
| **When the limit is reached**    | Whether the post that went over the limit is archived or deleted - see below.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Limit open posts per member" is enabled._</blockquote></details></small>                                                                            |
| **Limit reached message**        | The notice the member gets when they hit the limit. Fully customizable with the message editor - text, embeds, colors and images.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if "Limit open posts per member" is enabled._</blockquote></details></small>                        |

**When the limit is reached** decides what happens to the post:

- **Archive the post** (default) - the bot posts your notice in the new post, then locks and archives it. The member keeps everything they wrote and can read why their post was turned away.
- **Delete the post** - the bot DMs the member your notice together with a copy of what they wrote, then deletes the post. If the DM can't be delivered because the member has DMs closed, the bot archives the post instead, so nobody ever loses their text.

:::tip Different limits per forum
Each forum channel can set its own **Maximum open posts (override)** on the [Forum Channels](#forum-channels) page - leave it blank to use the global number, or set it to `0` to switch the limit off for that one channel.
:::

#### Placeholders {#thread-limit-placeholders}

These three placeholders work in the **Limit reached message** only:

| Placeholder        | What it becomes                                                                     |
| ------------------ | ----------------------------------------------------------------------------------- |
| `%openThreads%`    | How many posts the member currently has open.                                       |
| `%threadLimit%`    | The maximum you configured.                                                         |
| `%openThreadList%` | A clickable list of the member's open posts, each with how long ago it was created. |

All the standard [global placeholders](/docs/support-bot/general/global-placeholders) (bot identity, timestamps, opening hours, etc.) work here too.

### Blocklist {#blocklist}

Members on your bot's blocklist can be stopped from using Forum Support.

| Setting                            | What it does                                                         |
| ---------------------------------- | -------------------------------------------------------------------- |
| **Close blocklisted user threads** | When a blocked member opens a thread, automatically close it.        |
| **Blocklist notice**               | The message shown to a blocked member before their thread is closed. |

### Keep threads to the asker & staff only {#thread-writing}

By default anyone can comment in a public thread. If you'd rather keep each thread focused on the person who opened it, turn on **Restrict writing to OP and staff**. Other members' messages are then removed automatically.

| Setting                                       | What it does                                                                                                         |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Restrict writing to OP and staff**          | Removes messages from anyone who isn't the original poster or a staff member, keeping the thread clean and on-topic. |
| **Notify user when their message is deleted** | When on, the bot DMs the member whose message was removed, explaining they should open their own thread for help.    |
| **Deleted message notice**                    | The DM text sent to that member.                                                                                     |

## Forum Channels page {#forum-channels}

The [Forum Channels](https://scnx.app/glink?page=support-system/forum-support/channels) page is where you add the forum channels the bot should manage. Each forum channel can be customized on its own, so you can run several support forums with different rules.

For **each** forum channel you can set:

| Setting                                    | What it does                                                                                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Forum channel**                          | The Discord forum channel to manage.                                                                                                             |
| **Welcome message (override)**             | A welcome message just for this channel (otherwise the global one is used).                                                                      |
| **Closed message (override)**              | A message posted in the thread when it's closed.                                                                                                 |
| **Log channel (override)**                 | Send this channel's close summaries to a specific log channel instead of the [default](#log-channel).                                            |
| **Close DM message (override)**            | A custom [close DM](#close-dm) message for this channel.                                                                                         |
| **Solved tag**                             | A forum tag automatically applied to threads when they're marked solved.                                                                         |
| **Lock until claimed**                     | Locks a new thread so the member can't add more until a staff member claims it. Claiming unlocks it automatically.                               |
| **Lock on close**                          | Locks the thread when it's closed.                                                                                                               |
| **Restrict writing (override)**            | Same as the global option, but just for this channel.                                                                                            |
| **Maximum open posts (override)**          | A different [open post limit](#open-thread-limit) for this channel. Leave blank to use the global number, or set `0` to turn the limit off here. |
| **Staff member roles (override)**          | Use different staff roles for this channel.                                                                                                      |
| **Enable priority** ([details](#priority)) | Treat threads as high-priority based on the asker's roles or a chosen forum tag, with an optional priority welcome message.                      |

### Default log channel {#log-channel}

At the top of the Forum Channels page you can pick a **Default log channel**. When a thread closes, the bot posts a tidy summary there - who asked, who handled it, how long it took, the close reason, message count, and more - plus the full transcript as a file (when [transcripts](#main) are on). Each forum channel can override this with its own log channel.

### Priority threads {#priority}

Give certain threads VIP treatment - priority threads are sorted ahead of everyone else in the staff queue. There are two ways to make a thread priority:

- **By topic** - mark a [topic](/docs/support-bot/forum-support/topics) as priority, and any thread carrying that topic's forum tag jumps the queue.
- **Per forum channel** - in a forum channel's **Priority** section, treat a thread as priority when the person who opened it has one of your chosen **priority roles**, or when the thread carries a chosen **priority tag**. You can set a dedicated **priority welcome message** for these threads, and the priority tag is applied automatically so they're easy to filter.

Great for paying customers, partners, or urgent categories.

## Topics & Feedback {#topics-and-feedback}

Two areas have their own pages:

- **[Topics](/docs/support-bot/forum-support/topics)** - map your forum tags to per-tag welcome messages and priority.
- **[Support Feedback](/docs/support-bot/forum-support/support-feedback)** - ask members to rate their experience after a thread closes, and view the reviews in your dashboard.

## Team notification {#team-notification}

Want your team pinged the moment a thread opens? Turn on **Notify the team about new threads** (in [Queue & SLA](#queue)), choose a channel, and the bot will post there - mentioning your staff roles - with a link to the new thread every time one is created. The message is fully customizable.

## Close DM {#close-dm}

Turn on **Message the asker when their thread closes** (in [Messages](#messages)) and the bot will DM the member once their thread is resolved, with a link back to the thread and - when [transcripts](#main) are enabled - the conversation log attached. The message is customizable, and each forum channel can use its own version.

:::caution Close reason in DMs
If your close DM uses the close-reason placeholder, remember the close reason is the internal note your staff entered - only include it if your close reasons are safe for members to read.
:::
