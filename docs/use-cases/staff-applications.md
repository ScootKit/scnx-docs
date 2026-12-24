---
title: "Staff applications: from form to role"
sidebar_label: "Staff applications"
description: "A setup recipe for recruiting moderators: application panel, review channel, automatic role, moderation rights, staff list and follow-up."
---

# Staff applications, from form to role

For servers that look for moderators or helpers and want one fair process. At the end, members apply with a button, your leads approve or deny in a private channel, approved people get the role, and your staff list updates by itself.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- A role "Trial Moderator", a private channel `#applications` for your leads and a public channel `#apply`.
- The number of application categories depends on your plan, see [plan restrictions](/docs/scnx/guilds/plans#features).

## Set it up {#setup}

### 1. Create the category {#category}

Enable [Applications](https://scnx.app/glink?page=bot/modules?query=applications) and open **Application-Categories** in the configuration.

| Field                               | Example value                                |
| ----------------------------------- | -------------------------------------------- |
| Application Category Name           | Moderator                                    |
| Notification Channel                | #applications                                |
| Questions                           | See below                                    |
| Roles                               | Trial Moderator                              |
| Require role to apply?              | On, with your "Member" or a level role       |
| Require role to process application? | On, with your "Team Lead" role              |

Questions that separate good answers from weak ones: your time zone and hours per week; "A member posts insults and another member asks you to ban them. What do you do?"; "What would you change on this server?".

Do not rename the category after applications came in.

### 2. Choose chat or form {#form}

By default, the bot asks the questions one by one in direct messages. Applicants need open direct messages from the server, and they can stop with `!cancel`. With **Use a Discord form instead of DM chat**, a popup opens in Discord, with at most 5 text questions of up to 700 characters each.

### 3. Post a panel {#panel}

Open **Application-Panels**, select `#apply`, write a message that says what you expect and when you answer, and pick the categories. By default members choose from a drop-down; set **Style** to buttons for one button per category. Reload the configuration. Members can also use `/apply`.

### 4. Set cooldown and reasons {#rules}

In the module **Configuration**, turn on **Enable cooldown between applications?** with `30d`, and **Require Team- Approve / Deny reason**. Write the **Denied-Message** with `%reason%`, so people know why.

### 5. Give the new moderator their rights {#rights}

The role alone does not give moderation commands. In [Moderation Levels](/docs/custom-bot/modules/moderation#configuration-modlevels), add a level "Trial" for the role "Trial Moderator" with only **Warn members** and **Mute members**. Also allow the role to use `/moderate` in Discord under **Server Settings > Integrations**. Give Ban and Kick to a higher level later.

### 6. Show your team {#staff-list}

Enable [Staff-List](/docs/custom-bot/modules/administration/team-list), pick a channel and list "Trial Moderator" with your other staff roles. The list refreshes every 15 minutes.

## Questions people ask {#questions}

**Can applicants see each other's answers?** No. Applications arrive in the notification channel, so only people with access to that channel read them. Keep it limited to your leads.

**Can I recruit for several roles at once?** Yes, with one category per role, as far as your plan allows. Each category has its own questions, review channel and roles. Members can only have one open application at a time.

## Test it with a second account {#test}

1. With an account that has the required role, click the button in `#apply` and answer all questions.
2. Check the message in `#applications`.
3. With your lead account, click **Approve**. Give a reason.
4. Check that the applicant got the role and a direct message.
5. Run `/moderate warn` on a test member with the new account. `/moderate ban` should be refused.
6. Deny a second test application. Note that the cooldown then blocks an immediate retry.

## What usually goes wrong {#problems}

**The bot says it could not send the applicant a direct message.** With the DM chat, the applicant has direct messages closed. Switch to a Discord form or ask them to open them.

**The bot says there is already an open application.** Approve or deny the old one first.

**Approve does not work for a lead.** Their role is not in **Roles that can process applications**.

**The role is not assigned.** The bot needs **Manage Roles**, and its role must be above "Trial Moderator".

**The panel is missing.** Check that the bot can send messages and embeds in `#apply`, then reload the configuration.

**A moderator gets "no permissions" on `/moderate`.** Their role is in no moderation level with that capability.

## What to add next {#next}

- Track shifts, promotions and leave with [Staff Management](/docs/custom-bot/modules/moderation/staff-management). It is made for community teams, not for employment.
- If your leads should change bot settings, add them as [Trusted Admins](/docs/scnx/guilds/trusted-admins) with only the rights they need.

## Related pages {#related}

- [Applications module reference](/docs/custom-bot/modules/support/applications)
- [Moderation and Security](/docs/custom-bot/modules/moderation)
- [Raid and spam protection](/docs/use-cases/raid-and-spam-protection)
