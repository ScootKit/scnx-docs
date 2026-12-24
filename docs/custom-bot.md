---
title: "Custom Discord bot setup: token and invite"
sidebar_label: "Set up your Custom-Bot"
description: "Set up your own Discord bot for free, without coding: create the application, copy the token, invite the bot, switch on modules and keep it online 24/7."
inline_guides: [create-discord-bot]
---

# Set up your Custom-Bot

You can create your own Discord bot on SCNX for free and without writing code. You need a server you own (or are a Co-Owner trusted admin on) and a few minutes: create an application in the Discord Developer Portal, paste its token into SCNX, invite the bot and switch on the modules you want. SCNX hosts it for you.

:::tip Step-by-step guide
Want the whole path with what to set up first? Read our [guide to creating a Discord bot](https://scnx.xyz/guides/create-discord-bot).
:::

<IncludedInPlan data={{PROFESSIONAL: true, UNLIMITED: true, STARTER: true}} additionalDetails={{
STARTER: "Hosted 24/7, needs to be extended every week by watching an ad.",
UNLIMITED: "Hosted 24/7, as long as your plan is active.",
PROFESSIONAL: "Hosted 24/7, as long as your plan is active."}} />

## 0. Pre-Flight-Checklist 🛫 {#step-0}

Before you can create your Custom-Bot on SCNX, please make sure that

- you have [added your Server to SCNX](/docs/setup).
- you are the owner of the server, or a [trusted admin with the Co-Owner permission](/docs/scnx/guilds/trusted-admins).
- you've got a few minutes time (our estimate is that this takes around two minutes to finish on a computer, on mobile
  it may take
  a bit longer) to finish this guide - don't stop in the middle; your progress won't be saved.

## 1. Create your Discord-Application & -Bot 🤖 {#step-1}

:::caution
Do **not reuse** an existing application. You'll need a new application for your Custom-Bot. SCNX does not support
running Modmail and Custom-Bot and another, third-party Bot (like txadmin) with the same token / application - please
create a new one for each bot.
:::

First, visit the [Discord Developer Portal](https://discord.com/developers/applications). There, create a new
application by clicking on "New Application" on the upper-right side of your Developer Portal. A modal will open. Enter
the name of the application (you can change this later), read & accept
the [Discord Developer Terms of Service](https://discord.com/developers/docs/policies-and-agreements/terms-of-service)
and the [Discord Developer Policy](https://discord.com/developers/docs/policies-and-agreements/developer-policy) (these
policies also apply to your use of the Discord API as part of SCNX) and create your bot by confirming with "Create".

![](@site/docs/assets/setup/custom-bot-1.png)

Next, open the "Bot"-Settings in the navigation bar on the left-hand side.
There, you can configure the avatar and username - you don't need to,
as you can also [do this directly on SCNX](/docs/scnx/guilds/bots#change-profile) and get prompted to do so when your bot
got created.

The final step in the Developer Dashboard is to generate a token and copy it. To do so, open the "Bot" page of your
application
and click on "Reset token" (still on the Bot page) and confirm your request in the modal. You might get asked
to enter a 2FA-Code for your Discord-Account.

Once done, please **copy the token of your bot**. You'll need it in the next step.

![Reset and copy the bot token on the Bot page of the Discord Developer Portal](@site/docs/assets/setup/custom-bot-3.png)

:::danger
**Only** paste your token in the Dashboard. **Never** send a token to another user, trusted-admins or a member
of our staff. Treat tokens like a password - users with access to your token are able to use your bot to perform
harmful actions.
:::

## 2. Create your Bot on SCNX 🚀 {#step-2}

Open the [SCNX Dashboard](https://scnx.app/user/guilds/) and select the server you want to create the bot for. Next,
select "Discord-Bot" in the sidebar.

![Server dashboard with "Discord-Bot" highlighted in the sidebar](@site/docs/assets/setup/custom-bot-4.png)

You'll find a video showing how you should create the Discord-Bot. If you've followed this guide, you can confidently
skip this using the "I have created a bot"-button. Next, you'll be asked to enter the token you obtained
in [step 1](#step-1). Do this, tick the box to agree to the Bot Hosting Service Agreement and click on "Check my token & create bot". SCNX will now verify your token, configure the
Discord-Bot for you and set up hosting at SCNX - this might take a few seconds.

![Both steps of the bot setup: "Create Application & Bot" and "Enter Bot-Token" with the agreement checkbox](@site/docs/assets/setup/custom-bot-5.png)

Once SCNX has set up your bot, you'll need to invite your bot to your server. To do this, you only need to click on
the "Add the bot to your Discord"-Button. This will open Discord's OAuth2 Grant Screen
(that's how nerds call the screen below 🤓). SCNX already selected your server for you. Simply click "Continue" and
"Authorize" to finish the process. If you want, you can remove the "Administrator" permission, but this will make it
more
difficult to use the bot down the line, as SCNX is not yet able (the nerds are still working on this 🤓) to show
which feature needs what permissions and handle permission-related error correctly.

![](@site/docs/assets/setup/custom-bot-6.png)

Once this is done, your bot is fully ready to use SCNX. Return to the setup flow to edit the bot
profile with "Edit Bot Profile" ([you can also do this later](/docs/scnx/guilds/bots#change-profile)), click
"Enable modules" to continue with [step 4](#step-4) or click "Take me to my dashboard".

!["Your bot is ready!" page with buttons to invite the bot, edit its profile, enable modules and open the dashboard](@site/docs/assets/setup/custom-bot-7.png)

:::tip Running into issues?
We have a [troubleshooting guide for Custom-Bots](/docs/custom-bot/troubleshooting) ready for you. If that didn't help,
we're always happy to help, just
visit [scnx.app/help](https://scnx.app/help).
:::

## 3. Celebrate your new Bot 🎉 {#done}

If you did everything right, your bot should now be online on Discord. Pat yourself on the back. You did a great job and
are now ready to explore the universe of a highly-customizable Discord-Bot for your community - not just a Discord-Bot,
_your_ Discord-Bot[.](https://cdn.scderox.de/IUopj39jjiOPASDioh/7xpodw.jpg)

## 4. Choose modules and configure them {#step-4}

Your bot starts with few features. You switch on what you need, one module at a time.

1. Open [Modules](https://scnx.app/glink?page=bot/modules), switch on the modules you want and save. Your bot reloads once
   and the changes apply. A good start is [Welcome and Boosts](/docs/custom-bot/modules/administration/welcomer),
   [Moderation](/docs/custom-bot/modules/moderation) or [Tickets](/docs/custom-bot/modules/support/tickets). All modules
   are listed in the [module documentation](/docs/custom-bot/modules).
2. Open [Configuration](https://scnx.app/glink?page=bot/configuration), pick a module and set the required fields, for
   example the channel it should post in.
3. Save. When the dashboard asks "Do you want to reload your configuration?", click "Reload configuration now". Without a
   reload your bot keeps using the old settings. For the core bot settings it asks to restart the bot instead.
4. Try it in Discord. New commands show up when you type `/`. If they don't, restart your Discord app.
5. Look at the "Issues" page of your bot. It lists missing permissions, channels and roles, and tells you how to fix
   them.

Commands use Discord's own permissions. To limit who can use them, read
[Slash command permissions](/docs/custom-bot/slash-commands).

## 5. Keep your bot online {#keep-online}

On our Starter plan your bot needs a short video ad from time to time, usually every 7 days:

1. Open the [pricing page](https://scnx.app/glink?page=pricing) of your server, or your bot's dashboard.
2. Click the button to extend your free plan and watch the ad. You can watch two ads in a row to stock up to 14 days.
3. Under "Manage Free-Plan" -> "Manage notifications", choose a channel. Your bot reminds you there 24 hours before the
   time runs out.

If the time runs out, your bot stops. Nothing is deleted. Extend the plan again and click "Start bot" if it is still
stopped. Paid plans run without ads. Compare them in [Plans & Subscriptions](/docs/scnx/guilds/plans).

## Is a Discord bot on SCNX free? {#is-it-free}

Yes. On our Starter plan the bot is hosted for free and you extend it regularly by watching a short ad, see [Keep your bot online](#keep-online). Paid plans run without ads, see [Plans & Subscriptions](/docs/scnx/guilds/plans).

## Do I need to code or host the bot myself? {#no-coding}

No. You set everything up in the dashboard and SCNX runs the bot on its servers, so your PC can be off. Your own features are built without code as [Custom Commands](/docs/custom-bot/custom-commands).

## Where to go next {#next}

- [Create Custom Commands](/docs/custom-bot/custom-commands).
- Use [Bot Log-In](/docs/custom-bot/login-as-bot) to send messages with self-roles as your bot.
- Let [trusted admins](/docs/scnx/guilds/trusted-admins) help you manage the bot.
- Something not working? See [Troubleshooting](/docs/custom-bot/troubleshooting).
- Browse the [Custom-Bot documentation](/docs/custom-bot/intro).

## Use case {#use-cases}

- [Moving from another bot](/docs/use-cases/switching-bots)
