---
slug: secret-santa-event
title: "Secret Santa for your Discord server"
description:
  "The new Secret Santa module runs the whole gift exchange on your server: sign-ups, a random draw, private messages
  with the giftee, and anonymous gift messages that the bot delivers for you."
date: 2026-11-29T10:00
authors:
  - scderox
tags:
  - Custom Bot
  - Modules
  - Events
image: ./assets/29-11-2026-wichteln-event/en.jpeg
---

We built a Secret Santa module. It's called **[Secret Santa](/docs/custom-bot/modules/fun/wichteln)** (**Wichteln** in
German), and it runs the whole gift exchange on your server. Your members sign up, the bot draws who gifts whom, and
everyone gets their giftee in a private message.

You decide when it starts, when the draw happens and when the gifts are delivered. After that, the bot does the rest.

![Discord Secret Santa: Anonymous gifts, automated in the bot](@site/blog/assets/29-11-2026-wichteln-event/en.jpeg)

<!-- truncate -->

## How a round works

You start a round with `/secret-santa start`, or you set a start date and the bot opens the sign-up on its own. Until
then, it shows a "starts at" message with a live countdown.

Members join with a button and write a short letter: wishes, hobbies, things to avoid. They can change it until the
draw. Nobody else sees it.

At the draw, every member gets exactly one giftee, and nobody draws themselves. Each Secret Santa receives a private
message with the giftee and their letter. You can set a budget that is shown in the messages, and the draw needs at
least three people.

## Gift messages

A Secret Santa can send their giftee an anonymous message through the bot, and optionally a file. The bot holds it and
delivers it to the giftee on the day you chose. The giftee can't answer through the bot, and they never see who it was
from.

This is the default. Your members don't have to ship anything.

If your members actually exchange gifts, you can switch the **handover mode** instead:

- **Only gift message** is the default: anonymous messages only.
- **Gift message and off-platform** adds "Gift sent" and "Gift received" buttons, so members can mark their gift as
  sent and received.
- **Only off-platform** has no gift messages, just the sent and received buttons.

You can change the mode while a round is running.

## Anonymous until you say otherwise

Nobody learns who gifted whom, and by default not even the log channel names them. If you want a big reveal at the end, switch on **Reveal
gift senders** and pick a channel. The bot then posts the full list after the gifts are delivered. Moderators can always
look up what a single member received and sent with `/secret-santa submission`.

## When someone drops out

People leave. If a member leaves the round or the server after the draw, the bot repairs the chain: the Secret Santa of
the missing member gets their giftee, and both are told in a private message. A gift message that was already written
for the old giftee is deleted, and the Secret Santa is asked to write a new one. Pressing "Leave" after the draw asks
for a confirmation first, so nobody drops out by accident.

## Setting it up

Enable the module in your [module list](https://scnx.app/glink?page=bot/modules?query=wichteln), pick the channel for
the event and set your dates. Every text, button and message can be changed, so you can make it fit your server. The
[documentation](/docs/custom-bot/modules/fun/wichteln) has every setting and the permissions the bot needs.

Members need to allow direct messages from server members, otherwise the bot can't reach them. It's worth mentioning
this in your sign-up announcement.

If something doesn't work, open a ticket at [scnx.app/help](https://scnx.app/help). Have fun with it.

Greetings from Munich,\
\- Simon
