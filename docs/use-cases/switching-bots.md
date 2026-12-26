---
title: "Moving from another bot: order and checks"
sidebar_label: "Moving from another bot"
description: "A recipe for replacing other bots step by step: what carries over, what does not, the order of modules and how to avoid double actions."
---

# Move from another bot without downtime

For servers that use one or more other bots and want to switch to their own SCNX bot. Both run side by side while you move one feature at a time, so members never lose tickets, roles or moderation.

## What you need {#requirements}

- A new Discord application for your [Custom-Bot](/docs/custom-bot). Do not reuse the token of a bot that is still running.
- An hour to write down what your current bots do.

## What carries over {#carries-over}

| Data                         | What happens                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| Channels, roles, permissions | Stay. They belong to your server, not to a bot                                                            |
| Levels and XP                | No import. Set values by hand, see [below](#levels)                                                       |
| Warnings and mod history     | No import from other bots. Keep the old log channel                                                       |
| Ticket transcripts           | Stay in the old bot. Export them there first                                                              |
| Buttons of the old bot       | Belong to the old bot and stop working when it leaves                                                     |
| Reaction role messages       | The message can stay, SCNX can attach [reaction roles](/docs/custom-bot/modules/bot/reaction-roles) to it |
| Custom commands              | Rebuild them with [Custom Commands](/docs/custom-commands/intro)                                          |

## Move in this order {#order}

### 1. Make a backup {#backup}

Create a [server backup](/docs/scnx/guilds/backups#manual) before you change roles or channels.

### 2. Add your bot and place its role {#invite}

Set up your bot and move its role above the roles it should manage, including the level and self-roles of the old bot. Do not enable any module yet.

### 3. Quiet features first {#quiet}

Start with things that cannot double up: [Staff-List](/docs/custom-bot/modules/administration/team-list), [Channel-Stats](/docs/custom-bot/modules/administration/channel-stats), [Logging](/docs/custom-bot/modules/administration/logging) into a new channel. Enable them on the [Modules page](https://scnx.app/glink?page=bot/modules).

### 4. Then one visible feature at a time {#switch}

For each of welcome messages, self-roles, notifications and moderation:

1. Configure the SCNX module in a hidden test channel.
2. Test it with a second account.
3. Turn the feature **off in the old bot**.
4. Point the SCNX module at the real channel and reload.

Moderation has no test channel: once the module is enabled, its protections act on the whole server. Turn off anti-spam and raid protection in the old bot right before you enable it.

Never leave both running for welcome messages, anti-spam, raid protection or auto-roles. You get double messages and double punishments.

### 5. Tickets and applications last {#tickets}

Post the new ticket button in a new channel and remove the old one. Let the old bot keep running until its open tickets are closed.

### 6. Levels {#levels}

Turn on [Levels](/docs/custom-bot/modules/community/levels) when you are ready. To give active members their XP back, enable the **Cheats** option, run `/manage-levels edit-xp set user:@name value:5000` for each, then turn the option off again. For a large server, you can start fresh and give a role to old regulars instead.

### 7. Commands and clean up {#cleanup}

Members see the commands of both bots. Turn off SCNX commands you do not want yet on the [Commands page](/docs/custom-bot/commands), and restrict others in [Discord's command permissions](/docs/custom-bot/slash-commands). When everything works, remove the old bot.

## Questions people ask {#questions}

**Can SCNX import data from my old bot?** There is no importer for levels, warnings, tickets or settings of other bots. Plan to set up the features again and to keep the old logs where they are.

**Can both bots stay in the server for good?** Yes, if each feature runs in only one of them. Watch for commands with the same name, members pick the wrong one easily.

**What if something goes wrong halfway?** Switch the feature off in SCNX on the Modules page and turn it back on in the old bot. That works as long as you have not removed the old bot, so remove it last.

**Do members have to do anything?** Usually not. Tell them which commands and channels are new, and ask them to click the new role and ticket buttons.

## Test it with a second account {#test}

1. Join the server: exactly one welcome message, the right roles.
2. Click the role buttons.
3. Trigger one anti-spam rule: exactly one punishment.
4. Open and close a ticket.
5. Check the bot's **Issues** page.

## What usually goes wrong {#problems}

**Roles cannot be given.** The new bot's role is below them.

**Two welcome messages.** The feature is still on in the old bot.

**Old buttons say "This interaction failed".** They belong to the bot you removed. Post new messages.

**New members are suddenly quarantined.** Enabling moderation also turns on Join Gate and Anti-Join-Raid. See [Raid and spam protection](/docs/use-cases/raid-and-spam-protection#joins).

## What to add next {#next}

- [New members](/docs/use-cases/member-onboarding) with verification.
- If you moved from a ticket bot and need claiming, topics or AI answers, look at the [Support Bot](/docs/use-cases/product-support). It needs our Unlimited plan or higher.

## Related pages {#related}

- [All modules](/docs/custom-bot/modules)
- [Custom-Bot troubleshooting](/docs/custom-bot/troubleshooting)
