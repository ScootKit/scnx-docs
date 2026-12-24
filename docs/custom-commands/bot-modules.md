---
sidebar_position: 5.65
title: "Flows for bot modules"
description: "Let flows react to and control the built-in modules of your bot, such as levels, tickets, moderation or the seasonal events. Which modules are supported, what you can build and what is new in December."
sidebar_label: "Bot modules"
---

# Flows for bot modules

:::note Needs the beta version of your bot
Flow support for Guess the number, Secret Santa, the Halloween Event, Winter Holidays and Staff goals isn't part of the stable bot version yet. Switch your bot to the [public beta](/docs/scnx/guilds/bots#beta) to use it.
:::

Flows do not only react to Discord events. They can also react to and control the built-in modules of your bot. You can reward the winner of a number game with a role, thank a member when a boss fight is won, or post a weekly report in your own words, all from the flow editor.

## How it works {#how-it-works}

In the step and trigger picker, every module with flow support appears under a category of its own, named like the module. Each module offers up to three kinds of building blocks:

- **Triggers** start a flow when something happens in the module, for example **Game won** in Guess the number.
- **Read steps** look something up and hand the result to the next steps, for example **Get game** or **List leaderboard**. They never change anything.
- **Action steps** change something in the module, for example **Start game** or **Give candy**.

The module has to be enabled on your server for its steps to work. A step on a module that is switched off fails with the error **Module disabled** (`MODULE_DISABLED`, see [Value types](./value-types.md)) that you can catch with **Try**, and the flow check shows a warning on the step or trigger. Read steps fail the same way, also in test runs. Test runs do not change anything for action steps.

## Supported modules {#modules}

These modules have triggers and steps. Open the reference pages for the exact inputs, outputs and limits of every trigger and step.

| Module             | What you can build                                                                                                                    | Reference                                                                                                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Activity Streaks   | React to streaks that grow, break or hit a milestone; add, remove, restore or reset streaks and read the leaderboard.                 | [Triggers](./reference/triggers/builtin-modules/bot-module-activity-streak.md), [Steps](./reference/actions/builtin-modules/bot-module-activity-streak.md)                 |
| Admin Tools        | Change member roles, including temporary ones, and react when a role change is scheduled or due.                                      | [Triggers](./reference/triggers/builtin-modules/bot-module-admin-tools.md), [Steps](./reference/actions/builtin-modules/bot-module-admin-tools.md)                         |
| AFK System         | React when members go AFK or come back; set, clear and look up AFK status.                                                            | [Triggers](./reference/triggers/builtin-modules/bot-module-afk-system.md), [Steps](./reference/actions/builtin-modules/bot-module-afk-system.md)                           |
| Anti-Nuke          | React to detected nuke attempts, read the events and whitelist, and undo a nuke event.                                                | [Triggers](./reference/triggers/builtin-modules/bot-module-anti-nuke.md), [Steps](./reference/actions/builtin-modules/bot-module-anti-nuke.md)                             |
| Applications       | React to submitted, approved and denied applications; decide them, post panels and look applications up.                              | [Triggers](./reference/triggers/builtin-modules/bot-module-applications.md), [Steps](./reference/actions/builtin-modules/bot-module-applications.md)                       |
| Birthdays          | Announce birthdays today or coming up; set, remove and look up birthdays.                                                             | [Triggers](./reference/triggers/builtin-modules/bot-module-birthday.md), [Steps](./reference/actions/builtin-modules/bot-module-birthday.md)                               |
| Economy            | React to balance changes, rewards, robberies and shop purchases; change balances, transfer money and manage the shop.                 | [Triggers](./reference/triggers/builtin-modules/bot-module-economy-system.md), [Steps](./reference/actions/builtin-modules/bot-module-economy-system.md)                   |
| Giveaways          | React to created, ended, rerolled and entered giveaways; create, end and reroll giveaways and manage entries.                         | [Triggers](./reference/triggers/builtin-modules/bot-module-giveaways.md), [Steps](./reference/actions/builtin-modules/bot-module-giveaways.md)                             |
| Guess the number   | React when a number game starts, is won or is cancelled; start and end games and read the leaderboard.                                | [Triggers](./reference/triggers/builtin-modules/bot-module-guess-the-number.md), [Steps](./reference/actions/builtin-modules/bot-module-guess-the-number.md)               |
| Halloween Event    | React to candy, pumpkins, shop purchases and boss fights; give or take candy, drop pumpkins and buy shop items.                       | [Triggers](./reference/triggers/builtin-modules/bot-module-halloween.md), [Steps](./reference/actions/builtin-modules/bot-module-halloween.md)                             |
| Winter Holidays    | React to daily gifts, advent doors, purchases and boss fights; give or take event currency and open advent doors.                     | [Triggers](./reference/triggers/builtin-modules/bot-module-holidays.md), [Steps](./reference/actions/builtin-modules/bot-module-holidays.md)                               |
| Hunt the code      | React when codes are redeemed or a hunt is completed; create codes, redeem them and end a hunt.                                       | [Triggers](./reference/triggers/builtin-modules/bot-module-hunt-the-code.md), [Steps](./reference/actions/builtin-modules/bot-module-hunt-the-code.md)                     |
| Invite tracking    | React to tracked joins and leaves; look up who invited a member and how many people someone invited.                                  | [Triggers](./reference/triggers/builtin-modules/bot-module-invite-tracking.md), [Steps](./reference/actions/builtin-modules/bot-module-invite-tracking.md)                 |
| Levels             | React to level-ups, XP gains and resets; read profiles and the leaderboard, grant or change XP and levels.                            | [Triggers](./reference/triggers/builtin-modules/bot-module-levels.md), [Steps](./reference/actions/builtin-modules/bot-module-levels.md)                                   |
| Moderation         | React to cases, raids, lockdowns, reports and spam; warn, mute, ban, quarantine and manage cases and notes.                           | [Triggers](./reference/triggers/builtin-modules/bot-module-moderation.md), [Steps](./reference/actions/builtin-modules/bot-module-moderation.md)                           |
| Partner list       | React when partners are added or removed; add, edit, remove and list partners.                                                        | [Triggers](./reference/triggers/builtin-modules/bot-module-partner-list.md), [Steps](./reference/actions/builtin-modules/bot-module-partner-list.md)                       |
| Ping protection    | React to protected pings and punishments; read ping counts, pause protection and delete ping data.                                    | [Triggers](./reference/triggers/builtin-modules/bot-module-ping-protection.md), [Steps](./reference/actions/builtin-modules/bot-module-ping-protection.md)                 |
| Polls              | React to created, closed and voted polls; create menu polls, close polls and read voters.                                             | [Triggers](./reference/triggers/builtin-modules/bot-module-polls.md), [Steps](./reference/actions/builtin-modules/bot-module-polls.md)                                     |
| Reminders          | React when a reminder fires; create, delete and list reminders.                                                                       | [Triggers](./reference/triggers/builtin-modules/bot-module-reminders.md), [Steps](./reference/actions/builtin-modules/bot-module-reminders.md)                             |
| Staff Management   | React to infractions, promotions, reviews, duty shifts and status requests; issue infractions, promote, run duty and activity checks. | [Triggers](./reference/triggers/builtin-modules/bot-module-staff-management-system.md), [Steps](./reference/actions/builtin-modules/bot-module-staff-management-system.md) |
| Starboard          | React when messages reach or leave the starboard; star messages, remove them and read entries.                                        | [Triggers](./reference/triggers/builtin-modules/bot-module-starboard.md), [Steps](./reference/actions/builtin-modules/bot-module-starboard.md)                             |
| Suggestions        | React to new and decided suggestions; create and decide suggestions and look them up.                                                 | [Triggers](./reference/triggers/builtin-modules/bot-module-suggestions.md), [Steps](./reference/actions/builtin-modules/bot-module-suggestions.md)                         |
| Staff goals        | Congratulate members who reach their weekly goal, post weekly reports and read or change progress.                                    | [Triggers](./reference/triggers/builtin-modules/bot-module-team-goals.md), [Steps](./reference/actions/builtin-modules/bot-module-team-goals.md)                           |
| Temporary channels | React when temporary channels are created, archived or deleted; look them up and add or remove members.                               | [Triggers](./reference/triggers/builtin-modules/bot-module-temp-channels.md), [Steps](./reference/actions/builtin-modules/bot-module-temp-channels.md)                     |
| Tickets            | React to created and closed tickets; create and close tickets and look them up.                                                       | [Triggers](./reference/triggers/builtin-modules/bot-module-tickets.md), [Steps](./reference/actions/builtin-modules/bot-module-tickets.md)                                 |
| Weekly Activity    | React when the weekly run completes; read weekly scores and the leaderboard and add points.                                           | [Triggers](./reference/triggers/builtin-modules/bot-module-weekly-activity.md), [Steps](./reference/actions/builtin-modules/bot-module-weekly-activity.md)                 |
| Secret Santa       | React to the sign-up, the draw and gifts; sign members up, start, draw and cancel a round.                                            | [Triggers](./reference/triggers/builtin-modules/bot-module-wichteln.md), [Steps](./reference/actions/builtin-modules/bot-module-wichteln.md)                               |

## New in December {#new-in-december}

Five more modules got triggers and steps in December.

### Guess the number {#guess-the-number}

- **Use cases:** reward the winner with a role or XP, or start a game every day.
- **Triggers:** [Game started](./reference/triggers/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--game-started), [Game won](./reference/triggers/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--game-won) and [Game cancelled](./reference/triggers/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--game-cancelled).
- **Steps:** Get game, List games, List finished games, Get number game stats, List leaderboard, [Start game](./reference/actions/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--start-game) and [End game](./reference/actions/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--end-game).
- **Good to know:** the secret number of a running game is never given to a flow. It is only part of the result once the game is over.

### Secret Santa {#secret-santa}

- **Use cases:** welcome members who join, announce the draw, thank people when gifts arrive.
- **Triggers:** Secret Santa sign-up opened, Secret Santa member joined, Secret Santa member left, Secret Santa drawn, Secret Santa round cancelled, Secret Santa round finished, Secret Santa gift sent, Secret Santa gift received and Secret Santa gift message saved.
- **Steps:** Get Secret Santa round, Get Secret Santa participation, List Secret Santa participants, Sign up for Secret Santa, Remove from Secret Santa, Start Secret Santa, Draw Secret Santa and Cancel Secret Santa.
- **Good to know:** who gifts whom, letters and gift messages are never available to flows. Removing, drawing and cancelling count as destructive steps for the [flow limits](./limits-and-safety.md).

### Halloween Event {#halloween-event}

- **Use cases:** thank a member when a boss fight is won, reward a role on purchase, post a custom pumpkin drop on a schedule.
- **Triggers:** Candy earned, Candy lost, Trick-or-treat claimed, Pumpkin claimed, Candy event item purchased, Candy event boss resolved, Candy event season finale and Candy stolen.
- **Read steps:** Get candy event status, Get candy event player, List candy event leaderboard, List candy event shop items, List candy event purchases and Get candy event boss.
- **Action steps:** Give candy, Take candy, Set candy, Transfer candy, Drop pumpkin, Refresh candy event leaderboard, Reset candy event player, Buy candy event shop item and Claim trick-or-treat.

### Winter Holidays {#winter-holidays}

- **Use cases:** react to daily gifts and opened advent doors, reward event purchases, give out currency from a command.
- **Triggers:** Event currency earned, Event currency lost, Daily gift claimed, Gift claimed, Winter event item purchased, Winter event boss resolved, Winter event season finale and Advent door opened.
- **Read steps:** Get winter event status, Get winter event player, List winter event leaderboard, List winter event shop items, List winter event purchases, Get winter event boss and Get advent progress.
- **Action steps:** Give event currency, Take event currency, Set event currency, Transfer event currency, Drop gift, Refresh winter event leaderboard, Reset winter event player, Buy winter event shop item, Claim daily gift and Open advent door.
- **Good to know:** giving currency works during the live phase from December 1 to 26. Taking currency, the shop and resets also work during the wind-down from December 27 to January 2.

### Staff goals {#staff-goals}

- **Use cases:** congratulate members when they reach their goal, post a custom weekly report.
- **Triggers:** [Goal reached](./reference/triggers/builtin-modules/bot-module-team-goals.md#bm-team-goals--goal-reached) (a member's weekly counter crosses the goal) and [Weekly summary completed](./reference/triggers/builtin-modules/bot-module-team-goals.md#bm-team-goals--weekly-summary-completed) (who passed and who did not, also when the bot catches up a missed week).
- **Steps:** Get member progress, List member status, Get member history, Add member progress, Remove member progress and Reset goal progress.
- **Good to know:** **Reset goal progress** cannot be undone.

## Example: reward the Guess the number winner with a role {#example}

This flow gives the winner of every number game a role.

1. Create a new flow and choose the trigger **Game won** in the category **Guess the number**.
2. Add the step **Fetch member by ID**. Set **User ID** to the trigger value **Winner**. The trigger only gives you the ID of the winner, this step turns it into a server member.
3. Add the step **Add role to member**. Set **Member** to the **Member** output of the previous step and **Role** to the role you want to hand out.
4. Optional: add an **If** step before the role step that checks that **Member** is not empty, for example when the winner left the server in the meantime.
5. Save the flow and turn it on. The Guess the number module has to be enabled.

The trigger also gives you the **Number**, the amount of **Guesses** and **Winner wins**, so you can thank the winner in a message or hand out the role only from a certain number of wins.

## Related pages {#related}

- [Flows](./flows.md)
- [Triggers](./triggers.md)
- [Limits and safety](./limits-and-safety.md)
- [Modules](./modules.md)
- [SCNX services in flows](./scnx-services.md)
