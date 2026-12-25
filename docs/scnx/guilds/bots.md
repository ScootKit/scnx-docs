---
sidebar_position: 1
title: "Discord bot name, avatar, token and updates"
sidebar_label: "Bots on SCNX"
description: "Change your SCNX bot's name, profile picture or token, invite it, update or delete it, switch host and language and share logs. Custom Bot and Support-Bot."
---

# Bots on SCNX

This page contains guides applicable for both the [Custom Bot](/docs/custom-bot/intro) and
the [Support-Bot](/docs/support-bot/intro) - if you want to set up these bots, follow
the [Get started with Custom Bot](/docs/custom-bot) or the [Get started with Support-Bot](/docs/support-bot) guides.

## Troubleshooting {#troubleshooting}

The steps to troubleshoot are different between the two bots. Please continue in the two different troubleshooting
guides:

- [Custom Bot](/docs/custom-bot/troubleshooting)
- [Support Bot](/docs/support-bot/troubleshooting)

## The Basics {#basics}

Each bot on SCNX is its own process running on a real, physical server. You can manage the process in your
Bot-Status-Panel of your [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.

Here's an example of a Custom-Bot-Status-Panel:

![Status panel of a Custom-Bot with branch, version, server, language and the reload, restart and stop buttons](@site/docs/assets/scnx/guilds/bots/bot-status-example.png)

As you can see, there are quite a few things you can do here. Here are the main ones you are going to need to know
about:

- The tag and profile picture of your bot (only visible if your bot is online). To change the profile of your bot,
  simply click on this or follow [this guide](#change-profile).
- "Reload configuration": When you reload your configuration, your bot will automatically apply all changes you have
  made to your configuration files (including Module-Changes) without any downtime. Generally speaking, you should use
  this rather than restarting your bot.
- "Restart bot": This restarts the process of your bot. This might take multiple minutes and involve a high downtime, in
  which your bot is unreachable. You should only restart your bot if you get asked to do this, are experiencing weird
  issues or want to [apply an update](#bot-updates).
- "Stop bot": This shuts down the process of your bot. It won't be reachable on Discord. It might take up to five
  minutes for your bot to be displayed as offline in Discord.
- "Log" / "Error log": In these Logs-Files your bot
  documents what it's doing and writes down the reason for failures or issues. Our staff (and technical experts) need
  these logs to diagnose
  problems and offer your solutions - or if they are bugs in the bot themselves - to fix them. You might get asked
  to [share them](#sharing-logs).
- Language: This is the (human) language your bot will use for any default-configuration-values and messages that can't
  be configured. Your Support-Bot might, in some cases, use the language of the user that is executing a command instead of this
  value. You can always [change the language](#bot-language) of your bot.
- Server: This is the physical server - also called Bot-Host - your bot is being hosted on. You
  can [change the Bot-Host](#bot-host) if you want.
- Branch (only available for Custom-Bots): The branch is a completely different code base for your bot. You should leave
  this on "v3" (Stable version), but can change it to the "beta"-Branch (Public beta; might be unstable).
- Version (only visible for Custom-Bots): This is a unique number identifying a published code-version. Depending on
  your version, your bot might not be able to use certain new features or take advanced of newly published releases. If
  your version is not up-to-date, you'll find a warning indicating this. Your Support-Bot is always up-to-date. Learn more
  about [Updates & Versions](#bot-updates).
- RAM / CPU Values: These are right below the "Online"-Status. You can safely ignore them, they are only there as a
  gimmick and show the RAM / CPU Usage of your Bot. These are irrelevant as SCNX is automatically optimizing your bot if
  it is eatin[g](https://www.linuxatemyram.com/) more RAM than it should.

### Bot-Updates {#bot-updates}

<Tabs groupId="scnx-bot-type-k">
    <TabItem value="customBot" label="Custom Bot">
        <ul>
            <li>We publish regular updates for Custom-Bots - we usually bundle a bunch of features into one release for the public version. For the <a href="#beta">beta version</a>, there are a bunch of releases, sometimes even multiple ones a day.</li>
            <li>Your Bot will send a message in your Bot-Log-Channel (if configured) when a new update is available.</li>
            <li>We'll announce every update on our <a href="https://scootk.it/dc">Discord-Server</a> and post a link to the changelog there.</li>
            <li>You can find all changelogs in your <a href="https://scnx.app/glink?page=bot/manage">Bot-Dashboard</a> and on our <a href="https://scnx.app/changelogs?branch=v3&type=CUSTOM_BOT">Changelog page</a>.</li>
            <li>When a new version is ready for your bot, click "Update bot" in your <a href="https://scnx.app/glink?page=bot/manage">Bot-Dashboard</a>. Your bot restarts and is briefly offline. Your configuration and data stay unchanged. Updates are always free of charge.</li>
            <li>You won't be able to use certain features if your bot is not on the latest version until you upgrade to a newer version.</li>
            <li><b>"Version ... is currently held back on your server":</b> the update is not applied for now and your bot is not restarted. It keeps running its current version. Try again later, or <a href="https://scnx.app/help">ask us</a>.</li>
        </ul>
    </TabItem>
    <TabItem value="supportBot" label="Support-Bot">
        <ul>
          <li>We publish regular updates for Support-Bot, sometimes even multiple versions a day. All updates are free of charge.</li>
          <li>Your Support-Bot is always running the newest version available for it.</li>
          <li>When there's a new version available, your Support-Bot will automatically restart to apply it.</li>
          <li>We'll announce big updates on our <a href="https://scootk.it/dc">Discord-Server</a> and post a link to the changelog there.</li>
          <li>Some small updates and bug-fixes won't be announced - your Support-Bot simply applies them without any commotion.</li>
          <li>You can find all changelogs in your <a href="https://scnx.app/glink?page=support-system/manage">Bot-Dashboard</a> and on our <a href="https://scnx.app/changelogs?type=MODMAIL">Changelog page</a>.</li>
          <li>When updating, your Support-Bot might be offline for a short period of time while applying database changes. This takes less than a minute and startup will continue as usual afterward.</li>
        </ul>
    </TabItem>
</Tabs>

### Participate in Public Beta {#beta}

<Tabs groupId="scnx-bot-type-k">
    <TabItem value="customBot" label="Custom Bot">
        Before joining the public beta please keep in mind:
        <ul>
          <li>Public Beta Releases might be unstable. This means that your bot might crash or certain features might stop working without any reason.</li>
          <li>New features in Public Beta Releases might be untranslated. This means that your bot might speak English instead of a configured language in new features.</li>
          <li>While you can leave the Public Beta anytime, it might break your bot when the Beta-Version is on a higher release number than the older version. Additionally, configuration files might be corrupted after switching back and need to be reset, leading to data-loss.</li>
        </ul>
        Here are the steps to join the Custom-Bot beta:
        <ol>
          <li>Open the <a href="https://scnx.app/glink?page=bot/manage">Bot-Dashboard</a>.</li>
          <li>In the Status-Panel, click on "Change" next to the "Branch"-Setting.</li>
          <li>Select "Public Beta (might be unstable)".</li>
          <li>Confirm your change by clicking "Confirm".</li>
          <li>To receive update-notifications about Beta-Releases on our <a href="https://scootk.it/dc">Discord</a>, opt-in to the Beta-Channels in #beta.</li>
        </ol>
        Switching back is not always possible: the dashboard warns you before an irreversible switch and can block the way back to the stable version.
        Here are the steps to leave the Custom-Bot beta, if the dashboard offers it:
        <ol>
          <li>Open the <a href="https://scnx.app/glink?page=bot/manage">Bot-Dashboard</a>.</li>
          <li>In the Status-Panel, click on "Change" next to the "Branch"-Setting.</li>
          <li>Select "Stable Version (recommended)".</li>
          <li>Confirm your change by clicking "Confirm".</li>
        </ol>
    </TabItem>
    <TabItem value="supportBot" label="Support-Bot">There's no public Beta version available for Support-Bot at this time. Selected users might receive access to a private beta, but generally speaking, all new features all available for everyone. Compared to Custom-Bot, we do a way more detailed testing series and ensure that each release is fully stable when released to Support-Bot.</TabItem>
</Tabs>

### Change Bot-Host {#bot-host}

The Bot-Host is the physical server your bot is running on. We offer several Bot-Hosts running in different regions of
the world. Here's how to switch a Bot-Host:

1. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Next, click "Change" next to "Server" in the "Status"-Section.
3. Select the Bot-Host you want to switch to.
4. Save the changes.

<details>
  <summary>What is the difference between a Bot-Host labeled "Premium" and other Bot-Hosts?</summary>
  <ul>
    <li>Most of these Bot-Hosts are located in North America and have a faster connection to Discord's infrastructure.</li>
    <li>Premium Hosting infrastructure (higher reliability, higher bandwidth, ...).</li>
    <li>Each Bot is allocated more resources.</li>
    <li>Premium Bot-Hosts are configured to take twice as many backups and store them offsite than other Bot-Hosts.</li>
  </ul>
</details>

<details>
  <summary>Which Bot-Host is the best? / Which Bot-Host should I choose?</summary>

Ultimately, it doesn't matter (except for the Premium-Servers). Each Bot-Host is designed to host bots, just like yours.
We have high-quality standards for each of the hosts and can guarantee the same experience on each of them. We might
even move your bots around if you do not have a paid plan to distribute resources.

</details>

<details>
    <summary>What does moving my bot outside the EU mean for data protection?</summary>

    When you move your bot to a Bot-Host outside the European Union, your bot's data (like levels, configuration and the hosting of your bot) is stored outside the EU. The data protection law of that country applies to it as well. If the GDPR applies to you, it still applies after the move, and you may have to inform your members about the transfer.

    You can move your bot back to a Bot-Host inside the EU later, as long as one is available.

</details>

### Change Bot-Language {#bot-language}

The (human) language your bot will be used for any default-configuration-values and messages that can't
be configured. Your Support-Bot might, in some cases, use the language of the user that is executing a command instead of this
value.

:::info
Changing your Bot-Language will not re-generate already generated or configured configuration files - you'll need to
either reset these files or translate fields yourself.
:::

To change the language of your bot, please

1. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Next, click "Change" next to "Language" in the "Status"-Section.
3. Select the new language you want to switch to.
4. Save the changes. Your bot will automatically restart to apply the changes.

![Dialog to change the bot language with English and German to choose from and the buttons Cancel and Confirm](@site/docs/assets/scnx/guilds/bots/change-language.png)

<details>
    <summary>The language of my server is not supported</summary>

    Besides English and German, many more languages are available, some of them machine or community translated. The language
    selector in the dashboard shows what you can pick and how complete it is. Untranslated texts fall back to English. If your
    language is missing and you want to help translating, <a href="https://scnx.app/help">contact our team</a>.

</details>

## Remove mentions of SCNX {#offbrand}

<IncludedInPlan data={{STARTER: false, UNLIMITED: false, PROFESSIONAL: true}} />

You can always edit the footer of every editable message on SCNX, but you can also overwrite the default value used by
every message that is missing a configuration field or where you did not set a different footer manually.

To remove the "Powered by scnx.xyz ⚡" from _every_ embed of your bot, please follow these instructions:

<Tabs groupId="scnx-bot-type-k">
    <TabItem value="customBot" label="Custom Bot">
        <ol>
            <li>Open the <a href="https://scnx.app/glink?page=bot/configuration?file=bot%7Cstrings">Messages & Appearance</a> configuration file of your bot's built in configuration.</li>
            <li>Change the "Embed-Footer" and "Embed-Footer-Image-URL" value to your liking. You can obtain an image URL in your <a href="https://scnx.app/user/files">files panel</a> - simply upload a file and click on "Copy public URL".</li>
            <li>Save the changes & restart your bot to apply these changes.</li>
        </ol>
    </TabItem>
     <TabItem value="supportBot" label="Support-Bot">
        <ol>
            <li>Open the <a href="https://scnx.app/glink?page=support-system/bot-configuration?show=branding">Bot Branding</a> section of your Support-Bot's bot configuration.</li>
            <li>Change the "Default Embed-Footer" and "Default Embed-Footer-Image" value to your liking. You can simply upload an image if you like or remove it if not needed.</li>
            <li>Save the changes & reload the configuration your bot to apply these changes.</li>
        </ol>
    </TabItem>
</Tabs>

## How do I change my bot's name, About Me or profile picture? {#change-profile}

:::info Before you continue

- For this to work, your bot needs to be online on SCNX. If your bot is not online in SCNX, please visit
  the [troubleshooting guide](#troubleshooting).
- If you are not the owner of the server, you'll need "Manage
  Bot" [Trusted-Admin permissions](/docs/scnx/guilds/trusted-admins#permissions) on the product you want to edit.

:::

You can change the Profile-Picture and username of your bot without ever leaving SCNX:

1. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage?showEditProfile=true)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage?showEditProfile=true) Dashboard.
2. Next, click on the username of your bot in the Bot-Status-Panel (if you used the links above you can skip this steps,
   the modal will open automatically).
3. Enter the details you want to change and upload a new Profile-Picture. You'll find a live-preview of your bot's
   profile.
4. Save the changes.
5. It might take a few minutes for the changes to propagate to Discord, so please be patient.

![Dialog to customize the bot user with fields for name, profile picture, banner and About Me, next to a live preview](@site/docs/assets/scnx/guilds/bots/edit-profile.png)

<details>
    <summary>An issue occurred when I tried changing my bot's profile</summary>
    <ul>
        <li>Please make sure your bot is online and running without issues. Refer to the <a href="#troubleshooting">troubleshooting guides</a> if this is not the case.</li>
        <li>Some usernames are reserved or over-used and can not be used for your bot. Try another, less common username.</li>
        <li>Uploading your image to SCNX uses your account's storage spaces. Please open your <a href="https://scnx.app/user/files">Files-Dashboard</a> and check if there's enough space left for the new Profile-Picture.</li>
        <li>You (or your bot) might be rate-limited. Please try again in 1-4 hours.</li>
        <li>You'll find the exact reason for this issue in your Bot's log. Please <a href="#sharing-logs">share your logs</a> and try finding the issue in them. If you are unsuccessful, please <a href="https://scnx.app/help">contact our staff</a>.</li>
    </ul>
</details>

## How do I invite my bot to my server? {#invite-bot}

:::info Before you continue

- For this to work, your bot needs to be online on SCNX. If your bot is not online in SCNX, please open the "The Bot is
  not on my sever" section in the right [troubleshooting guide](#troubleshooting).

:::

:::caution
Your bot **will not work on other servers** than the server it was created for. If you want to switch to another
server, please follow the [transfer SCNX data guide](/docs/scnx/guilds/faq#transfer) in our FAQ. If you want a bot for another
server, please first [add your server to SCNX](/docs/setup) and then [set up the Custom-Bot](/docs/custom-bot).
:::

1. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. If your bot is not on your server yet, the "Status"-Section shows "Your bot is running, but it is not on your server yet".
   Click "Invite the bot" there. If you only see "See how to fix this", click it and then "Invite the bot" on the page that opens.
3. Discord opens in a new tab. Select your server and confirm. The notice disappears on its own once the bot has joined.

## Get notified when your bot goes offline {#notifications}

SCNX can alert you when your Custom Bot or Support Bot goes down. On the bot's dashboard, click "Change" next to "Notifications" in the status panel, add a channel, switch on "Enable failure notifications" and save.

- **Where alerts can go:** Discord webhook, email, Telegram, ntfy and the bell in the dashboard. Pushover needs our Professional plan.
- **What you can be told about:** "Bot went down", "Bot recovered" and "Plan expired".
- Some channels only start once the recipient has confirmed them.

If the page says "Not available on this host", your bot doesn't run on our latest hosting generation yet, so alerts can't be set up for it.

## Sharing Logs {#sharing-logs}

Before we start, a quick explanation about Logs and why you might get asked to share them. Each bot is its own process
on SCNX, hosted on a real, physical server. As such process, it generates log files. In these logs files your bot
documents what it's doing and writes down the reason for failures or issues. Our staff needs these logs to diagnose
problems and offer your solutions - or if they are bugs in the bot themselves - to fix them.

:::info
Sharing your logs is a "one-time-capture" of them - they won't get updated as your bot writes new lines. Shared logs
expire after 7 days. Logs don't usually contain any sensitive information, but please check them before
publishing logs publicly.
:::

:::caution
Please don't waste the time of our staff if you find something in your log. It's normal that your bot sometimes logs
issue, and we get these reported automatically. Only share them if you are experiencing an actual issue using your bot.
:::

Here's how you can share the logs of your bot:

1. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Next, click on "More options" in the Bot-Status-Panel.
3. Click on "Share your bot's logs" and then press the button "Share logs". Your Bot-Host will now upload the logs of
   your bot to [paste.scootkit.com](https://paste.scootkit.com). This might take a few seconds.
4. Copy **both** the log URL and error log and send them **both** to our staff to investigate. If you have technical
   experience, you might also be able to use the logs to diagnose the issue yourself.

![Advanced options of the bot with Share your bot's logs opened and the Share logs button marked](@site/docs/assets/scnx/guilds/bots/share-logs.png)

## How do I change my bot token? {#change-token}

:::danger
You can **only** change your token in the Dashboard. **Never** send a token to another user, trusted-admins or a member
of our staff. Treat tokens like a password - users with access to your token are able to use your bot to perform
harmful actions.
:::

:::caution

- Only the server owner and [co-owners](/docs/scnx/guilds/trusted-admins#permissions) can change the Bot-Token.
- Changing your bot's token will **not solve any issues** you are experiencing. Please use
  the [troubleshooting guide](#troubleshooting) to diagnose and fix them like the Pro you are :wink:
- If you want to change the username or profile picture of your bot, follow [this guide](#change-profile).
- Changing your Bot's token might create new issues or complications. Please avoid changing your token if possible.

:::

You can change the token of your Bot easily without needing to delete your Bot from SCNX. Please follow these steps:

1. Open the [Discord Developer Panel](https://discord.com/developers/applications) and obtain a new token: First select
   your application, go to
   the "Bot"-Site and then click on "Regenerate token", and copy the result.
2. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.
3. Click on "More options" in the "Status"-Panel of your bot.
4. Click on "Change Bot-Token".
5. Enter your new Bot-Token and confirm it by pressing "Change token".
6. Your token will be saved and your bot will restart to apply the changes.

![Advanced options of the bot with Change Bot-Token opened, the field for the new token and the Change token button marked](@site/docs/assets/scnx/guilds/bots/change-token.png)

Use a new token from the same application. SCNX switches the privileged intents on when a bot is set up, not when you change the token. If you enter the token of a different application, switch on **Presence Intent**, **Server Members Intent** and **Message Content Intent** for it yourself in the Discord Developer Portal ("Bot" page), restart your bot and invite the new application to your server.

**"Your bot's token was changed, but restarting the bot failed":** the new token is saved. Don't enter it again, restart your bot manually to finish.

If your bot is not working afterward, please follow the [troubleshooting guide](#troubleshooting).

## How do I delete my bot? {#delete-bot}

:::danger

Deleting your Bot is irreversible and does not only delete your configuration, it also removes data (like
Leveling-Stats, or Ticket-Data).

:::

:::caution

- Only the server owner and [co-owners](/docs/scnx/guilds/trusted-admins#permissions) can delete a bot.
- A bot can only be deleted once every 48 hours.
- Deleting your bot will, most likely, **not solve any issues** you are experiencing. Please use
  the [troubleshooting guide](#troubleshooting) to diagnose and fix them like the Pro you are :wink:
- If you want to change the username or profile picture of your bot, follow [this guide](#change-profile).

:::

We're sorry that you want to leave SCNX - if you are only experiencing an issue with SCNX, we
are [happy to help](https://scnx.app/help) on our [Discord](https://scootk.it/dc).

To permanently delete your bot, please follow these instructions:

1. Open the [Support-Bot-](https://scnx.app/glink?page=support-system/manage)
   or [CustomBot-](https://scnx.app/glink?page=bot/manage) Dashboard.
2. Next, click on "More options" in the Bot-Status-Panel.
3. Select "Delete bot".
4. If asked, click "Confirm with Discord". You are signed out and back in, so we know you still have access to the server.
5. Optionally select a reason, type the name of your server to confirm and click "Initiate Bot-Deletion request". If your
   server has [backups](/docs/scnx/guilds/backups) that only this bot can open, the dialog warns you. Export them first if
   you want to keep them.
6. A progress page shows the deletion. It runs in the background, so you don't need to keep it open.

### Does deleting the bot cancel my subscription? {#delete-bot-subscription}

No. Plans belong to your server, not to the bot, so your subscription keeps running and you keep being charged. To stop paying, [cancel the subscription](/docs/scnx/account-and-billing/faq#manage-subscription) on your [payment page](https://scnx.app/user/payments).

### Is my data deleted when I kick the bot from my server? {#kick-bot}

No. Kicking the bot only removes it from Discord. Your configuration and stored data stay, and the dashboard shows "Your bot was removed from your server" until you invite it again. To delete the data, delete the bot as described above, or [remove your server from SCNX](/docs/scnx/guilds/faq#deletion). Neither kicking nor deleting the bot cancels a subscription.
