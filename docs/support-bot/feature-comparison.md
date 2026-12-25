---
sidebar_position: 2
title: "Support Bot systems: feature comparison table"
description: Compare every SCNX Support Bot system - Modmail, Ticket System, Forum Support and Voice Support - side by side to find the best fit for your server.
sidebar_label: "Feature Comparison"
---

# Feature Comparison

The SCNX Support Bot offers four support systems. You can enable any combination of them - they share the same bot, blocklist, opening hours, and analytics. Use the tables below to find the right fit.

## At a glance {#at-a-glance}

|                                | Modmail               | Ticket System              | Forum Support            | Voice Support         |
| ------------------------------ | --------------------- | -------------------------- | ------------------------ | --------------------- |
| **How members reach you**      | DM the bot            | Click a button             | Post in a public forum   | Join a voice channel  |
| **Visibility**                 | Private               | Private channel            | **Public thread**        | Private voice         |
| **Conversation style**         | Text (relayed)        | Text (in a channel)        | Text (in the open)       | Live voice            |
| **Built-in AI first answer**   | ➖ (via AI FAQ)       | ➖ (via AI FAQ)            | ✅                       | ❌                    |
| **Shared queue & claiming**    | ✅                    | ✅                         | ✅                       | ✅ (pull next)        |
| **Auto-close & SLA reminders** | ✅                    | ✅                         | ✅                       | ➖                    |
| **Feedback & star ratings**    | ✅                    | ✅                         | ✅                       | ✅                    |
| **Analytics & wait-time**      | ✅                    | ✅                         | ✅                       | ✅                    |
| **Best for**                   | Private 1:1 help      | Structured private tickets | Public, reusable answers | Real-time voice help  |
| **Availability**               | All Support Bot plans | All Support Bot plans      | Early-access preview     | All Support Bot plans |

:::info Legend
✅ supported &nbsp;·&nbsp; ❌ not supported &nbsp;·&nbsp; ➖ not applicable to how this system works
:::

The detailed tables below compare the three **text-based** systems in depth. **Voice Support** is a live-voice flow rather than a text-ticket flow, so it's covered in the at-a-glance table above and its own [introduction](/docs/support-bot/voice-support/intro) rather than row-by-row here.

:::info AI FAQ
[AI FAQ](/docs/support-bot/ai-faq/intro) is a beta feature, open to every server, that layers across Modmail and the Ticket System (Forum Support has its own [built-in AI answers](/docs/support-bot/forum-support/ai-deflection)). It uses a staff-authored knowledge base to answer questions and deflect easy ones before a ticket is opened, so it isn't a competing system - see the [AI FAQ introduction](/docs/support-bot/ai-faq/intro).
:::

## Which support system should I use? {#which-system}

| Your situation                                                       | Use                                                                   | Why                                                                |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Members have private questions and should not need to find a channel | [Modmail](/docs/support-bot/modmail/intro)                            | They send your bot a DM. This needs open direct messages           |
| You want one channel per request, with buttons or a menu to open it  | [Ticket System](/docs/support-bot/ticket-system/intro)                | The member and your team write in the same channel                 |
| The same questions come up again and others should find the answers  | [Forum Support](/docs/support-bot/forum-support/intro) (early access) | Threads are public and searchable. Not for anything confidential   |
| Problems are easier to solve by talking                              | [Voice Support](/docs/support-bot/voice-support/intro)                | Members wait in a voice queue and your team pulls them into a call |

You can combine them, for example the Ticket System for account problems, Forum Support for how-to questions and Voice Support at set hours. To reduce repeat questions in any of them, add the [AI FAQ](/docs/support-bot/ai-faq/intro).

## How members start support

|                                                | Modmail | Ticket System | Forum Support |
| ---------------------------------------------- | :-----: | :-----------: | :-----------: |
| Post in a public forum channel                 |   ❌    |      ❌       |      ✅       |
| Create tickets via DM                          |   ✅    |      ❌       |      ➖       |
| Create tickets in a channel (buttons/dropdown) |   ✅    |      ✅       |      ➖       |
| Open tickets via slash command                 |   ❌    |      ✅       |      ❌       |
| Staff can open tickets on behalf of users      |   ✅    |      ✅       |      ❌       |
| Staff-specific welcome message                 |   ✅    |      ❌       |      ❌       |

## Messaging & communication

|                                                   | Modmail | Ticket System | Forum Support |
| ------------------------------------------------- | :-----: | :-----------: | :-----------: |
| Conversation happens directly in a channel/thread |   ❌    |      ✅       |      ✅       |
| Messages relayed via DM                           |   ✅    |      ❌       |      ➖       |
| Anonymous staff messages                          |   ✅    |      ❌       |      ❌       |
| Snippets (reusable quick responses)               |   ✅    |      ❌       |      ❌       |
| Customizable bot messages (welcome, close, etc.)  |   ✅    |      ✅       |      ✅       |
| Keep the thread to the asker & staff only         |   ❌    |      ➖       |      ✅       |
| View past tickets button                          |   ✅    |      ❌       |      ❌       |

## Ticket management

|                                          | Modmail | Ticket System | Forum Support |
| ---------------------------------------- | :-----: | :-----------: | :-----------: |
| Topics / categories                      |   ✅    |      ✅       |      ✅       |
| Claiming / assignment                    |   ✅    |      ✅       |      ✅       |
| Hand a claimed item back to the queue    |   ➖    |      ➖       |      ✅       |
| Hold / pause                             |   ❌    |      ✅       |      ✅       |
| Rename                                   |   ✅    |      ✅       |      ➖       |
| Additional members                       |   ❌    |      ✅       |      ➖       |
| Scheduled closing                        |   ❌    |      ✅       |      ❌       |
| Close requests (user/staff confirmation) |   ❌    |      ✅       |      ❌       |
| Close reasons (custom & predefined)      |   ✅    |      ✅       |      ❌       |
| One ticket per user limit                |   ✅    |      ✅       |      ✅       |
| Per-topic priority                       |   ✅¹    |      ✅¹       |      ✅       |
| Priority by member role                  |   ✅¹    |      ✅¹       |      ✅       |
| Close / "mark solved" button             |   ✅    |      ✅       |      ✅       |
| Apply a "solved" tag on close            |   ➖    |      ➖       |      ✅       |
| Archive on close                         |   ✅    |      ❌       |      ✅       |
| Reopen closed items                      |   ✅    |      ❌       |      ❌       |
| DM confirmation on close                 |   ✅    |      ✅       |      ✅       |
| Attach transcript to close DM            |   ✅    |      ✅       |      ✅       |

¹ With the [ticket queue](/docs/support-bot/general/ticket-queue) turned on.

### Modmail or Ticket System: claiming and auto-close {#claiming-autoclose-differences}

|                                        | Modmail                                                                       | Ticket System                                                                    |
| -------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Assign another team member             | `/modmail assign`                                                             | `/ticket assign`, if turned on                                                   |
| Unassigned staff typing                | Optional. Their messages aren't sent to the member.                           | No such option. You can hide claimed tickets from them.                          |
| Assignee when the topic changes        | Removed if "Remove assigned users on /transfer usage" is on                   | Removed if "Remove assigned staff when transferring a ticket?" is on in the topic |
| Claim on first reply                   | Optional                                                                      | No                                                                               |
| Lock the channel until claimed, rename | No                                                                            | Optional                                                                         |
| Stop auto-close for one ticket         | `/modmail autoclose`, if allowed                                              | `/ticket autoclose`, if allowed, or put it on hold with `/ticket hold`           |
| Reopen a closed ticket                 | Possible with "Allow reopen?" when the channel is kept                        | No                                                                               |

## Automation

|                                       | Modmail | Ticket System | Forum Support |
| ------------------------------------- | :-----: | :-----------: | :-----------: |
| Auto-close on inactivity              |   ✅    |      ✅       |      ✅       |
| Auto-close when user leaves server    |   ✅    |      ✅       |      ❌       |
| Inactivity warning before auto-close  |   ✅    |      ✅       |      ✅       |
| Team member inactivity reminders      |   ✅    |      ✅       |      ✅       |
| Unassigned / unclaimed reminders      |   ✅    |      ✅       |      ✅       |
| Only remind inside opening hours      |   ✅    |      ✅       |      ✅       |
| Opening hours                         |   ✅    |      ✅       |      ✅       |
| Closed-hours notice to the member     |   ✅    |      ➖       |      ✅       |
| Team notification on new items        |   ➖    |      ✅       |      ✅       |
| Built-in AI first answer / deflection |   ❌    |      ❌       |      ✅       |
| Holiday detection & custom holidays   |   ✅    |      ✅       |      ✅       |

## Feedback, analytics & monitoring

|                                          | Modmail | Ticket System | Forum Support |
| ---------------------------------------- | :-----: | :-----------: | :-----------: |
| Support feedback / star ratings          |   ✅    |      ✅       |      ✅       |
| Custom feedback questions                |   ✅    |      ✅       |      ✅       |
| Anonymous feedback                       |   ✅    |      ✅       |      ✅       |
| Reviews visible in the dashboard         |   ✅    |      ✅       |      ✅       |
| Analytics dashboard                      |   ✅    |      ✅       |      ✅       |
| Analytics slash command                  |   ✅    |      ✅       |      ✅       |
| Statistics channels                      |   ✅    |      ✅       |      ❌       |
| Ticket utilization (capacity monitoring) |   ✅    |      ✅       |      ✅       |
| Estimated wait time                      |   ✅    |      ✅       |      ✅       |
| AI summaries                             |   ✅    |      ✅       |      ✅       |

## Other features

|                                      | Modmail | Ticket System | Forum Support |
| ------------------------------------ | :-----: | :-----------: | :-----------: |
| Custom forms / modal dialogs         |   ✅    |      ✅       |      ❌       |
| Blocklist (with duration & reason)   |   ✅    |      ✅       |      ✅       |
| modmail.net transcript integration   |   ✅    |      ✅       |      ✅       |
| Per-item log channel                 |   ➖    |      ➖       |      ✅       |
| Custom bot branding (footer & image) |   ✅    |      ✅       |      ✅       |
| Maintenance mode                     |   ✅    |      ✅       |      ✅       |
| Multiple channels / surfaces         |   ➖    |      ➖       |      ✅       |
| Non-server-member support            |   ✅    |      ❌       |      ❌       |
