---
title: "Community events: dates, polls and giveaways"
sidebar_label: "Community events"
description: "A setup recipe for regular community events: ping role, date poll, sign-up button, scheduled reminders, voice rooms and a prize draw for attendees."
---

# Run community events

For servers that host game nights, tournaments, watch parties or meetups. At the end, members choose whether to get event pings, vote on the date, sign up with one click, get reminded on time and can win a prize.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- Channels `#events` and `#roles`, and the roles "Event ping" and "Attending".
- **Manage Roles** for the bot, with the bot's role above both roles. For voice rooms also **Manage Channels** and **Move Members**.

This recipe does not create Discord's own server events. You can create those in Discord as usual and use it next to them.

## Set it up {#setup}

### 1. A ping role members choose {#ping-role}

On the [Bot Log-In page](/docs/custom-bot/login-as-bot), send a message to `#roles` with a **Self-Role Button** for "Event ping" that toggles the role. Only members who want event news get pinged.

### 2. Find a date with a poll {#poll}

Enable [Polls](/docs/custom-bot/modules/community/polls) and run:

`/poll create description:When do we play? channel:#events option1:Friday option2:Saturday duration:2d max-selections:2`

Who may create polls is set in Discord's command permissions. By default it needs **Manage Messages**.

### 3. Announce it with a sign-up button {#sign-up}

In Bot Log-In, write the announcement for `#events`: what happens, when, and a mention of "Event ping". Add a **Self-Role Button** for "Attending", labelled "I'm in", that toggles the role. Members who have the role are your list of sign-ups, and clicking again removes it.

Write the time as a Discord timestamp such as `<t:1798826400:F>`. Discord then shows it in each reader's own time zone.

### 4. Schedule the reminder {#reminder}

Write a short reminder that mentions "Attending" and [schedule it](/docs/custom-bot/login-as-bot#scheduling) for an hour before the start. For a fixed weekly event, let the scheduled message repeat weekly. The number of pending scheduled messages depends on your plan, see [limits](/docs/custom-bot/login-as-bot#scheduling-limits).

Members who want their own reminder use `/remind-me` from the [Reminders](/docs/custom-bot/modules/community/reminders) module.

### 5. Voice rooms on the night {#voice}

Enable [Temporary channels](/docs/custom-bot/modules/community/temp-channels), so each group opens its own voice room from one join-to-create channel:

| Field            | Example value         |
| ---------------- | --------------------- |
| Channel          | ➕ Create team room   |
| Category         | Events                |
| Channel name     | `%nickname%'s team`   |
| Deletion timeout | `60` (seconds)        |

### 6. A prize for attendees {#prize}

Enable [Giveaways](/docs/custom-bot/modules/community/giveaways) and limit entry to people who signed up:

`/gmanage start channel:#events prize:Game key duration:2h winner-count:1 required-role:@Attending`

The "Attending" role only shows who signed up, not who showed up. If only people present should win, start the giveaway during the event with a short duration and post it where participants are.

### 7. Reset the list {#reset}

Before the next event, remove "Attending" from everyone with the [Massrole module](/docs/custom-bot/modules/tools/massrole): `/massrole remove role:@Attending target:humans`. Add your event team's role to **Admin Roles** in the module settings first. Discord itself shows the command only to members with **Administrator** unless you change that in the command permissions.

## What members see {#members}

A role button in `#roles`, a poll with a menu below it, an announcement with "I'm in", one reminder, their own voice room during the event and a giveaway button.

## Common questions {#questions}

**Can I limit sign-ups to a number of places?** Not with a role button. For limited places or a form with questions, use an [application](/docs/custom-bot/modules/support/applications) category and approve people yourself, or build your own flow with [Custom Commands](/docs/custom-commands/intro).

**Can the reminder go to each person by direct message?** Not with this recipe. A scheduled message posts in a channel and notifies the people you mention there.

**How do I handle a tournament bracket?** SCNX has no bracket module. Use an external bracket tool and link it in your announcement.

## Test it with a second account {#test}

1. Click both role buttons and check the roles. Click "I'm in" again to remove the role.
2. Schedule a reminder a few minutes ahead and check that it arrives and pings.
3. Create a poll with `duration:5m` and vote.
4. Join the creation channel and check your voice room.
5. Start a giveaway with `duration:5m`. An account without "Attending" should not be able to enter.

## What usually goes wrong {#problems}

**A button gives no role.** The bot's role is below that role, or **Manage Roles** is missing.

**The role mention does not notify anyone.** The role is not mentionable and the bot may not mention all roles, or the mention sits inside an embed.

**The reminder was not sent.** The bot was offline at that time. Missed scheduled messages are skipped.

**The voice room is not created.** Check **Manage Channels** and **Move Members** for the bot in the event category.

## What to add next {#next}

- [Levels](/docs/custom-bot/modules/community/levels) to reward regulars.
- [Suggestions](/docs/custom-bot/modules/administration/suggestions) to collect ideas for the next event.

## Related pages {#related}

- [Creator community](/docs/use-cases/creator-community)
- [New members](/docs/use-cases/member-onboarding)
- [Bot Log-In](/docs/custom-bot/login-as-bot)
