---
title: "Automatic Publishing: modes and channel lists"
sidebar_label: "Automatic Publishing"
description: "Lists the publishing modes all, whitelist and blacklist, the Ignore bots option, required permissions and checks for messages that were not published."
---

# Automatic Publishing

Publishes messages in announcement channels

<ModuleOverview moduleName="auto-publisher" />

## When is it useful? {#use-case}

Other servers follow your announcement channel, and your team forgets to press "Publish". The bot does it for every new message.

For release and incident posts of a software product, see [Announce releases and outages](/docs/use-cases/release-announcements).

## Features {#features}

- Automatically publish messages sent in announcement channels in your server.
- Whitelist or blacklist channels from automatic publishing.
- Ignore messages sent by bots (optional).

## Setup {#setup}

1. Make sure the bot has the "View Channel", "Send Messages", "Manage Messages", "Read Message History" and "Add Reactions"
   permissions in all announcement channels it should publish in.
2. [Configure](#configuration) the module.
3. Reload your configuration to apply changes.

## Usage {#usage}

Messages sent in eligible announcement channels (based on your [configuration](#configuration)) will be published to all
servers that follow your channel automatically.
When the module has processed a message, the bot reacts with `✅` and removes the reaction again after a few seconds. The
reaction is not proof that Discord accepted the publication, so check the message if in doubt.

Messages that start with your bot's prefix (`!` by default) are never published.

## Configuration {#configuration}

Without any configuration, your bot will publish every message sent in announcement channels. Using the configuration,
you can fine-tune this behavior for your use-case.
Open [this file in your Dashboard](https://scnx.app/glink?page=bot/configuration?file=auto-publisher|config).

| Field                   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Message Publishing Mode | This will determine in which announcement channels the module should publish new messages. The following options are available: <ul><li><code>all</code>: This is the default behavior. Messages sent in all announcement channels will be published automatically.</li><li><code>whitelist</code>: If this option is set, only messages sent in channels that are added to the "whitelist" field will be published automatically.</li><li><code>blacklist</code>: If this option is set, only messages sent in channels that are not added to the "blacklist" field will be published automatically.</li></ul> |
| Blacklist               | _This will only work if you set "Message Publishing Mode" to "blacklist"._<br/>Messages sent in channels configured in this field won't be published.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Whitelist               | _This will only work if you set "Message Publishing Mode" to "whitelist"._<br/>Messages sent in channels configured in this field will be published automatically.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Ignore bots?            | If enabled, messages sent by bots won't be published automatically.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

## Example setup {#example}

Publish only your news channel, including posts from feed bots:

| Setting                 | Value       |
| ----------------------- | ----------- |
| Message Publishing Mode | `whitelist` |
| Whitelist               | `#news`     |
| Ignore bots?            | Disabled    |

This also publishes what other modules post there, for example [YouTube](/docs/custom-bot/modules/integrations/youtube-notifications) or [Twitch notifications](/docs/custom-bot/modules/integrations/twitch-notifications).

## What can it not do? {#limits}

- It cannot publish old messages, only new ones.
- It does not check the content before publishing. There is no approval step.
- It cannot get around Discord's own limit for publishing.

## Troubleshooting {#troubleshooting}

If you believe the bot is not publishing messages automatically, please make sure that

- the current channel is added to the Whitelist field if "Message Publishing Mode" is set to `whitelist` in
  your [configuration](#configuration).
- the current channel is NOT added to the Blacklist field if "Message Publishing Mode" is set to `blacklist` in
  your [configuration](#configuration).
- the bot has the "View Channel", "Send Messages" and "Manage Messages" permissions in the current channel.
- the message does not start with your bot's prefix (`!` by default).
- the message that you want published hasn't been sent by a bot (unless you have "Ignore bots?" disabled in
  your [configuration](#configuration)).
- the message was sent in an announcement channel and hasn't been published before.
- the number of messages sent in the announcement channel is relatively low (Discord only allows a limited number of
  messages to be published).
