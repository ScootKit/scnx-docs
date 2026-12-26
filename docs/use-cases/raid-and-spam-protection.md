---
title: "Raid and spam protection: first-hour setup"
sidebar_label: "Raid and spam protection"
description: "A setup recipe against raids, scam links, spam and nukes: recommended values, honeypot, lockdown, logging and how to test without harm."
---

# Protect your server from raids, scams and spam

For a new server, or one that was just attacked. In about an hour you have filters for spam and scam links, rules for suspicious joins, a way to lock the server and an alarm for destructive actions.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- The bot's role near the top of the role list, with **Manage Roles**, **Kick Members**, **Ban Members**, **Moderate Members**, **Manage Channels**, **Manage Messages** and **View Audit Log**.
- A private `#mod-log` channel and a role "Quarantine" that sees nothing.

No bot can act against the server owner or against members whose role is above the bot's role.

## Set it up {#setup}

### 1. Moderation basics {#basics}

Enable [Moderation & Security](https://scnx.app/glink?page=bot/modules?query=moderation). Set **Log-Channel** and **Quarantine-Role**, then create [moderation levels](/docs/custom-bot/modules/moderation#configuration-modlevels) for your team. Give trusted levels **Bypass automod**.

### 2. Links and words {#links}

In the module configuration:

| Field                        | Start value                                                               |
| ---------------------------- | ------------------------------------------------------------------------- |
| Action on Scam-Link          | mute. The default is "none"                                               |
| Level of Scam-Link-Detection | confirmed                                                                 |
| Action on invite             | mute is the default. delete only removes the message, none allows invites |

### 3. Spam {#spam}

Anti-Spam is on by default and mutes. In **Anti-Spam-Configuration**, turn on **Automatically delete detected spam messages** and **Enable link spam detection**. To stop newcomers from pasting links, also turn on **Enable new-member restrictions** and set **Link restriction age** to `1d`. It counts from the day someone joined your server, not from the age of their account.

### 4. A honeypot channel {#honeypot}

Create `#do-not-post-here`, visible and writable for everyone. In **Honeypot**, add it and choose **Softban member**, which also removes their recent messages. Spam bots post in every channel, real members read the notice the bot keeps there. Add your staff roles under **Ignored roles**.

### 5. Suspicious joins {#joins}

Both systems are on by default with strict values. Adjust them:

| System         | Field                      | Default | Start value for an open community |
| -------------- | -------------------------- | ------- | --------------------------------- |
| Join Gate      | Minimum account age        | 3 days  | 3 days                            |
| Join Gate      | Require profile picture    | On      | Off                               |
| Anti-Join-Raid | Maximal count of new users | 3       | 10                                |
| Anti-Join-Raid | Timeframe (in minutes)     | 5       | 1                                 |

Both use the action quarantine, which fails if no **Quarantine-Role** is set. Before an announced event that brings many joins, raise the raid limit. To require a check from every newcomer, add [verification](/docs/use-cases/member-onboarding).

![Anti-Join-Raid-Configuration set to at most 10 new users within 1 minute, with the action quarantine](@site/docs/assets/use-cases/anti-join-raid-en.png)

### 6. Lockdown {#lockdown}

In **Lockdown Configuration**, turn on **Enable lockdown system?**. Your team can then run `/moderate lockdown enable:True` to stop members from writing and disconnect them from voice channels, and `enable:False` to restore the channel permissions. **Auto-lockdown on join raid?** is a good start. Leave the join-gate trigger off, because one new account would lock the whole server.

### 7. Nuke protection and logs {#nuke}

Enable [Anti-Nuke Protection](/docs/custom-bot/modules/moderation/anti-nuke), set its **Log Channel**, and add only the owner and one or two trusted people to **Exempt Users**. Read its [limitations](/docs/custom-bot/modules/moderation/anti-nuke#considerations) first. Enable [Logging](/docs/custom-bot/modules/administration/logging) for messages, members, roles and channels.

In Discord, also require two-factor authentication for moderators and remove **Administrator** from roles that do not need it.

## Questions people ask {#questions}

**Will this stop every raid?** No. These filters slow attackers down and catch common patterns. Someone on your team should still check `#mod-log` and know how to start a lockdown.

## Test it with a second account {#test}

Tell your team first. Use an account without staff roles.

1. Send the same message five times within five seconds. The account should be muted and logged. The default mute lasts 14 days, so lift it with `/moderate unmute` afterwards.
2. Post a Discord invite link to another server and check the action.
3. Post in the honeypot channel. With Softban, the test account is removed from the server and has to join again.
4. Join with an account without a profile picture, if you kept that rule on.
5. Run a lockdown for one minute and lift it.

Do not test scam protection by posting real malicious links, and do not test anti-nuke by deleting channels you want to keep.

## What usually goes wrong {#problems}

**Nothing is detected.** The account has a role with **Bypass automod**, the channel is whitelisted, or the **Message Content** intent was switched off in the Discord Developer Portal.

**Real members are quarantined after a shout-out.** The raid limit is too low for your normal traffic.

**The mute or ban fails.** The bot's role is below the member's role, or a permission is missing. Check the **Issues** page.

**Scam links stay.** **Action on Scam-Link** is still "none".

## What to add next {#next}

- A [backup](/docs/use-cases/before-big-changes) of your channels and roles. Anti-nuke undo is not a backup.

## Related pages {#related}

- [Moderation and Security reference](/docs/custom-bot/modules/moderation)
- [New members](/docs/use-cases/member-onboarding)
