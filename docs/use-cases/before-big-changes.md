---
title: "Big server changes: backups and staff rights"
sidebar_label: "Big server changes"
description: "A recipe before restructuring a server: backup, dashboard rights, anti-nuke whitelist, a restore test and what a backup does not save."
---

# Keep your server safe before a big change

For owners who are about to rebuild channels and roles, clean up members or hand work to new admins. At the end, you have a current backup, only the right people can change things, and your protection does not stop your own helpers.

## What you need {#requirements}

- Your own [bot on SCNX](/docs/custom-bot) that is online, on a current version and a Next-Gen host. See the [backup requirements](/docs/scnx/guilds/backups#requirements).
- The bot has **Administrator** and its role is above all other roles.
- You are the owner or a co-owner with [two-factor authentication](/docs/scnx/account-and-billing/account-security), for restoring.

## Set it up {#setup}

### 1. Take a backup {#backup}

Open the [backup page](https://scnx.app/glink?page=backups), click **Create backup** and choose what to include. **Member roles** and **Open forum posts** need our Professional plan or Backup+, saved **Messages** need our Unlimited plan or higher or Backup+. To save member roles, turn them on and restart your bot first.

Keep this backup: it is a manual one, so automatic backups never replace it.

A backup does not contain nicknames, threads in text channels, invites or webhooks. Attachments are kept as links only. Note anything you cannot lose.

### 2. Turn on automatic backups {#automatic}

With our Unlimited plan or higher, or Backup+, switch on **Create backups automatically**. This also covers the day you forget.

### 3. Limit dashboard access {#access}

Review your [Trusted Admins](/docs/scnx/guilds/trusted-admins). Someone who only builds channels and roles in Discord needs Discord permissions, but no dashboard access. If a helper needs the dashboard, give only what the work needs, with an expiry:

| Person                          | Permission                                                    | Expiry |
| ------------------------------- | ------------------------------------------------------------- | ------ |
| Helper changing module settings | Custom-Bot: Change and Reload Configuration & Custom-Commands | 1 week |
| Backup helper                   | Manage Backups                                                | 1 week |

Someone who can change the configuration can also change or switch off your protection modules, including Anti-Nuke. Restoring and exporting stay with the owner and co-owners. Do not give **Co-Owner** for a single task.

### 4. Tell Anti-Nuke about planned work {#anti-nuke}

If [Anti-Nuke](/docs/custom-bot/modules/moderation/anti-nuke) is on, mass deletions trigger it. A person on its **Exempt Users** list runs:

`/anti-nuke whitelist add user:@Helper duration:2h reason:Channel rebuild`

Also check **Anti-Grief** if your moderators remove many members at once.

### 5. Do the change in steps {#change}

Tell members, lock the affected channels with `/moderate lock`, change one section, check it with a test account, then continue. Archive old channels before you delete them.

### 6. Afterwards {#after}

Remove the helper's access or let it expire, run `/anti-nuke whitelist remove` if the work finished early, and take a new backup of the new state.

## Questions people ask {#questions}

**Can a backup undo my change exactly?** Not exactly. **Only add what's missing** brings back what was deleted, but keeps the channels and roles you added. It does overwrite some things, such as server settings, channel permissions and, if you include member roles, the roles of members. **Replace everything in this section** deletes the current items, including their messages. See [restoring](/docs/scnx/guilds/backups#restore).

**How long is a backup kept?** One year. You get a notification a week before it expires.

**Can a Trusted Admin restore for me?** No. Restoring and exporting stay with the owner and co-owners, even for people who may manage backups.

## Test it with a second account {#test}

1. Check the backup under **What's in this backup**. Nothing you need should be **Not included**.
2. If you added a helper with **Manage Backups**, ask them to open the backup page: they should not be able to restore.
3. Join with a member account and walk through the new channels.
4. To practise a restore, use a second server that you own on SCNX with its own bot: choose **Restore to a different server**. Never practise with **Replace everything in this section** on your live server.

## What usually goes wrong {#problems}

**A part is missing from the backup.** The bot lacked **Administrator** or a role was above it. For messages, the Message Content Intent was off.

**A restore leaves roles unchanged.** The bot cannot change roles above its own.

**Anti-Nuke stripped your helper's roles.** They were not whitelisted. The alert has an **Undo** button for exempt users.

**Messages appear twice after a restore.** Restoring messages posts them again. Use **Only add what's missing** only for the parts you need.

## What to add next {#next}

- [Raid and spam protection](/docs/use-cases/raid-and-spam-protection) after the rebuild, because new channels need the right permissions and whitelists.
- [Logging](/docs/custom-bot/modules/administration/logging) to see who changed what.

## Related pages {#related}

- [Server Backups](/docs/scnx/guilds/backups#restore)
- [Trusted Admins](/docs/scnx/guilds/trusted-admins#permissions)
