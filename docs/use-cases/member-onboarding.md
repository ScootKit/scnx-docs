---
title: "New members: welcome, verification and roles"
sidebar_label: "New members"
description: "A setup recipe for onboarding: channel permissions, verification, a welcome message, self-roles and a test with a new account."
---

# Onboarding and verification for new members

For servers that want new members to read the rules and prove they are human before they can chat. At the end, a newcomer sees one channel, verifies, gets the member role, is welcomed and picks interest roles.

## What you need {#requirements}

- A [Custom-Bot](/docs/custom-bot).
- The bot permissions **Manage Roles**, **Moderate Members** and **Kick Members**, and a bot role above the roles below. In `#verify`, the bot also needs to send, read and pin messages (**Manage Messages** or **Pin Messages**).
- A role "Member", a channel `#verify`, a private log channel and, if you use quarantine, a role "Quarantine".

## Set it up {#setup}

### 1. Lock the server with Discord permissions {#permissions}

In Discord, take **View Channel** away from @everyone on all member channels and grant it to "Member". Let @everyone see `#verify` and your rules channel, and nothing else. Without this step, verification changes a role but protects nothing.

If you use quarantine, deny **View Channel** to "Quarantine" on every channel, **including `#verify`** and the rules channel.

On a server that already has members, give all of them "Member" **before** you change the channel permissions, for example with the [Massrole module](/docs/custom-bot/modules/tools/massrole). Otherwise they suddenly see nothing.

### 2. Turn on moderation and check its defaults {#moderation}

Enable [Moderation & Security](https://scnx.app/glink?page=bot/modules?query=moderation). Set the **Log-Channel** and the **Quarantine-Role** in its configuration.

Three protections are on as soon as you enable the module:

- **Join Gate** puts accounts that are up to 3 days old, or have no profile picture, into quarantine.
- **Anti-Join-Raid** acts on 3 joins within 5 minutes.
- **Anti-Spam** mutes fast or repeated posting.

Change **Minimum account age**, **Require profile picture** and **Maximal count of new users** to fit your server, or turn these off. See [Raid and spam protection](/docs/use-cases/raid-and-spam-protection) for values.

### 3. Set up verification {#verification}

Open **Verification-Configuration**:

| Field                                  | Example value                        |
| -------------------------------------- | ------------------------------------ |
| Enabled?                               | On                                   |
| Role for users that passed verification | Member                              |
| Type of verification                   | Button click, or Image Captcha       |
| Verification Channel                   | #verify                              |
| Verification Log Channel               | #mod-log                             |
| Action on failure of verification      | kick                                 |

Use an empty channel for `#verify`. The bot posts and pins a message with a **Verify Me** button after the reload. **Button** only asks for one click. **Image Captcha** stops simple automated accounts. **Manual** lets your staff approve each person.

![Verification-Configuration with verification turned on, button click as type, the channels for verification and its log, and Member as the role for verified users](@site/docs/assets/use-cases/verification-settings-en.png)

### 4. Welcome message {#welcome}

Enable [Welcome and Boosts](/docs/custom-bot/modules/administration/welcomer). In **Channels**, add an entry with Channel-Type `join`, your channel, a message with `%mention%` and, if you like, the welcome button.

Do not put "Member" into **Give roles on join**. Those roles are given right at the join, so the person would skip verification.

The message is sent at the join, so pick a channel that members see after verifying. A mention of a newcomer in a channel they cannot see yet does not notify them.

![One entry in the Channels configuration of Welcome and Boosts with the channel welcome and the Channel-Type join](@site/docs/assets/use-cases/welcome-channel-en.png)

### 5. Self-roles {#self-roles}

In a channel for members, send a message with **Self-Role Buttons** or a **Self-Role Dropdown** from the [Bot Log-In page](/docs/custom-bot/login-as-bot): interests, languages, ping roles. You can also use [reaction roles](/docs/custom-bot/modules/bot/reaction-roles) on an existing message.

## Questions people ask {#questions}

**Does this work with Discord's own onboarding?** You can keep both. Discord's questions and rules screening come from your server settings. If you also use join roles, test that the two do not remove each other's roles.

**What happens to members who never verify?** They stay without the member role and only see the channels you left open. After a failed attempt, the action you set, for example kick, applies.

## Test it with a second account {#test}

1. Leave and join with the second account. Check that you only see `#verify` and the rules.
2. Click **Verify Me**. You should get "Member" and see the server.
3. Check the welcome message and the log channel.
4. Pick a self-role and remove it again.
5. Join only once or twice while testing. A third join within 5 minutes triggers the default raid protection.

## What usually goes wrong {#problems}

**Test accounts land in quarantine.** The account is new or has no profile picture, or too many joins happened in a short time. Remove the quarantine with `/moderate unquarantine` and adjust the settings.

**Members stay without the role.** The bot's role is below "Member", or the field **Role for users that passed verification** is empty.

**No Verify Me message.** The channel is not set or not a text channel, or the bot cannot write there.

**A module is disabled.** An intent was switched off in the Discord Developer Portal. The **Issues** page of your bot names it: switch it on again there and restart the bot.

## What to add next {#next}

- [Logging](/docs/custom-bot/modules/administration/logging) for joins and leaves.
- [Levels](/docs/custom-bot/modules/community/levels) with role rewards, so trusted members get more rights over time.
- To show roles next to names that members claim themselves, see [Linked Roles](/docs/linked-roles/intro).

## Related pages {#related}

- [Moderation and Security](/docs/custom-bot/modules/moderation#verification)
- [Staff applications](/docs/use-cases/staff-applications)
