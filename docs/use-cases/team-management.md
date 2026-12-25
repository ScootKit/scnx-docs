---
title: "Team management: shifts, leave and goals"
sidebar_label: "Larger team"
description: "A setup recipe for a larger volunteer team: access levels, shifts with quotas, leave requests, activity checks, weekly goals, reviews and a staff list."
---

# Run a larger staff team

For community servers with a volunteer team that has grown past what you can keep in your head. At the end, team members clock their shifts and ask for leave with commands, your leads see who is active, and your staff list updates by itself.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- Three roles, for example "Staff", "Team Lead" and "Management", plus "On duty" and "On leave".
- Private channels, for example `#team-log`, `#leave-requests` and `#team-news`.
- **Manage Roles** for the bot, and the bot's role above "On duty" and "On leave".

The [Staff Management System](/docs/custom-bot/modules/moderation/staff-management) is made for community teams, not for employment. It stores records about individual people, so tell your team what you record.

Recruiting is covered in [Staff applications](/docs/use-cases/staff-applications).

## Which part gives which rights? {#layers}

Three settings are independent. A new lead often needs all of them:

| What the person should do                  | Where you set it                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Warn, mute, kick or ban members            | [Moderation levels](/docs/custom-bot/modules/moderation#configuration-modlevels)                      |
| Approve leave, issue infractions to staff  | **Supervisor Roles** of the Staff Management System                                                   |
| Change bot settings in the SCNX dashboard  | [Trusted Admins](/docs/scnx/guilds/trusted-admins#permissions)                                        |

## Set it up {#setup}

### 1. Define your team levels {#levels}

Enable [Staff Management System](https://scnx.app/glink?page=bot/modules?query=staff-management-system) and open its **General Configuration**:

| Field               | Example value |
| ------------------- | ------------- |
| Staff Roles         | Staff         |
| Supervisor Roles    | Team Lead     |
| Management Roles    | Management    |
| General Log Channel | #team-log     |

Members with **Administrator** count as all three. Then open **Server Settings > Integrations > your bot** in Discord and allow `/duty`, `/staff-status` and `/staff-management` for your three team roles only.

Several parts of the module are on as soon as you enable it, including shifts, infractions, suspensions, staff reviews and activity checks. Turn off what you do not want.

### 2. Shifts and quotas {#shifts}

In the **Shift Management** file:

| Field                | Example value                 | Effect                                      |
| -------------------- | ----------------------------- | ------------------------------------------- |
| Enable Shifts        | On                            | Unlocks `/duty`                             |
| On-Duty Role         | On duty                       | Everyone sees who is available              |
| Duty Types           | Moderation, Events            | Time is tracked per type                    |
| Enable Quota System  | On                            | Shows members whether they met their target |
| Quota Timeframe      | Weekly                        |                                             |
| Role Quotas          | Staff: 3 hours, Team Lead: 2  | The highest listed role of a member counts  |

Leave **Minimum Shift Duration (minutes)** at `0` to start. Shifts shorter than this value are deleted for good.

A team member runs `/duty manage`, starts the shift, pauses for breaks and ends it. They get a report by direct message. `/duty time` shows their hours and the quota status, `/duty active` shows who is on duty.

### 3. Leave and reduced activity {#leave}

Open the **LoA & RA Status** file. LoA means leave of absence, RA means reduced activity. Both are off until you turn on **Enable Status System**.

| Field                        | Example value   |
| ---------------------------- | --------------- |
| LoA Role                     | On leave        |
| Maximum LoA Duration (days)  | 60              |
| Require Approval for LoA?    | On              |
| Status Request Channel       | #leave-requests |

Set the **Status Request Channel** if you require approval. Requests arrive there with buttons to approve or deny. A team member asks with `/staff-status loa request duration:2w reason:Exams`.

### 4. Activity checks {#activity-checks}

In the **Activity Checks** file, set **Default Sending Channel** to `#team-news` and **Results Channel** to `#team-log`. Turn on **Automated Checks** with a biweekly interval, or start one with `/staff-management activity-check start`. Team members confirm with a button. With **Exceptions Rule** left at its default, people on LoA or RA are exempt.

### 5. Weekly message and voice goals {#goals}

Shifts measure time on duty. If you also want to see activity in chat and voice channels, enable [Staff-Goals](/docs/custom-bot/modules/administration/team-goals). Set **Staff Roles** and a **Weekly Message Goal**, and turn on **Enable Voice Activity Goal** if voice work counts too. Each member gets a weekly result by direct message, or in a channel if you prefer. Check progress with `/team-goals progress`.

### 6. Quality and development {#quality}

- **Staff Reviews** let members rate a team member from 1 to 5 stars with `/staff-management review submit`. Set a **Reviews Log Channel**. To offer this without giving members `/staff-management`, turn on the [`Submit Review` context command](/docs/custom-bot/modules/moderation/staff-management#context-menu-actions).
- **Infractions** and **Promotions** keep a history per team member. Keep **Auto-Add New Role?** off and give roles by hand.
- If your team answers tickets with our [Support Bot](/docs/support-bot), which needs our Unlimited plan or higher, you also get [ratings per ticket](/docs/support-bot/ticket-system/support-feedback) and [analytics](/docs/support-bot/general/analytics). See [Support team workflow](/docs/use-cases/support-team-workflow).

Count quality and activity together. A goal that only counts messages rewards many short messages.

### 7. Publish your team list {#staff-list}

Enable [Staff-List](/docs/custom-bot/modules/administration/team-list), choose a channel and the roles to show. The bot keeps the message up to date.

## What team members and members see {#members}

Team members see the duty panel, their own hours, their leave status and their weekly goal. They can view their own records. Infractions, promotions, reviews and profiles of others are limited to your Supervisor Roles and Management Roles. Regular members see the staff list and, if you allow it, can submit reviews.

## Test it with a second account {#test}

1. Give the account the "Staff" role. Run `/duty manage`, start and end a short shift and check the "On duty" role, the log and the report.
2. Run `/duty time` and check the quota line.
3. Request leave, approve it with your own account and check the "On leave" role.
4. Start an activity check and confirm it with only one of your accounts, then run `/staff-management activity-check end` and read the results.
5. With the second account, run `/staff-management panel` and pick your main account. It should be refused.

## What usually goes wrong {#problems}

**The `/duty` or `/staff-status` commands are missing.** The feature is off, or the commands did not update yet. Reload the configuration, restart the bot and restart your Discord app.

**Leave requests never show up.** No **Status Request Channel** is set, or the bot cannot write there.

**The On duty role is not given.** The bot lacks **Manage Roles**, or its role is below "On duty".

**Short shifts disappear.** **Minimum Shift Duration (minutes)** is higher than `0`.

**A lead cannot approve.** Their role is not in **Supervisor Roles** or **Management Roles**.

## Related pages {#related}

- [Staff Management System reference](/docs/custom-bot/modules/moderation/staff-management)
- [Staff-Goals reference](/docs/custom-bot/modules/administration/team-goals)
- [Staff applications](/docs/use-cases/staff-applications)
- [Big server changes](/docs/use-cases/before-big-changes)
