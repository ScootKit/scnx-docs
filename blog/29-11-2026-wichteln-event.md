---
slug: secret-santa-event
title: "Secret Santa for your Discord server"
description:
  "Our new Secret Santa module runs the gift exchange on your server for you, from the sign-up and the draw to anonymous
  gift messages that arrive on the day you pick."
date: 2026-11-29T10:00
authors:
  - scderox
tags:
  - Custom Bot
  - Modules
  - Events
image: ./assets/29-11-2026-wichteln-event/en.jpeg
---

We built a **[Secret Santa](/docs/custom-bot/modules/fun/wichteln)** module (in German it's called **Wichteln**).
Running a Secret Santa by hand on Discord usually means one person collects names, draws the pairs and then messages
everyone individually. The module takes that off your hands: members sign up with a button, the bot does the draw, and
every Secret Santa finds out who their giftee is in a private message. What's left for you is mostly picking the dates.

![Discord Secret Santa: Anonymous gifts, automated in the bot](@site/blog/assets/29-11-2026-wichteln-event/en.jpeg)

<!-- truncate -->

If you'd rather watch than read, here's the video:

<Video url="https://youtu.be/IhWhnwTBtVY" />

## How a round works

You can start a round yourself with `/secret-santa start`, or set a start date and let the bot open the sign-up when
it's time. Until then it shows a "starts at" message with a live countdown in your Secret Santa channel, so people
already know something is coming. The sign-up deadline, the draw and the gift delivery each get their own date, which
lets you leave enough time between the draw and the delivery for everyone to come up with something. If you'd rather
keep the draw in your own hands, leave that date empty and run `/secret-santa draw` when you're ready.

Members join with a button and write a letter with their wishes, their hobbies and anything they'd rather not get. Only
their Secret Santa will ever read it, and they can keep editing it until the draw. If you want to suggest a budget,
there's an optional budget text you can show in the bot's messages.

The draw pairs everyone up so that each person gifts exactly one other member and is gifted by exactly one, and nobody
ends up with themselves. That needs at least three participants. Each Secret Santa then gets a private message with
their giftee and the giftee's letter, which is why members need to allow DMs from server members. It's worth saying
that in your announcement, otherwise the bot simply can't reach some of them.

## Handing over the gifts

On most servers people don't know each other's addresses, so by default nobody has to ship anything. Instead, a Secret
Santa writes their giftee an anonymous gift message of up to 1500 characters through the bot and can attach a file. The
bot holds on to it until the gift delivery date and only then sends it out. It only goes one way: the giftee can read
it, but can't reply through the bot and doesn't find out who wrote it.

If your members do send real gifts, you can change the handover mode:

- **Only gift message** is the default described above, where everything happens through messages the bot delivers.
- **Gift message and off-platform** keeps the gift messages and adds a "Gift sent" button for the Secret Santa. Once
  they press it, the giftee gets a "Gift received" button to confirm it arrived, so the bot can keep track of which
  gifts are still on their way.
- **Only off-platform** drops the gift messages and leaves just those two buttons, for servers that hand over gifts
  entirely outside of Discord.

You can also switch the mode while a round is running, and whatever members have already written or marked is kept.

## Who finds out what

By default the whole round stays anonymous: nothing about who gifted whom is posted publicly, and even the log channel
doesn't name the pairs. If your server likes a big reveal at the end, turn on **Reveal gift senders** and pick a reveal
channel, and the bot posts the full list there once the gifts have been delivered. Separately, moderators with the
Manage Server permission can look up what a single member sent and received with `/secret-santa submission`, which
comes in handy when someone says their gift never showed up. Secret Santas are told that this lookup exists.

## When someone drops out

Over a few weeks, someone usually leaves the round or the server. If that happens after the draw, the bot repairs the
chain on its own: the missing person's Secret Santa takes over their giftee, and both get a private message about it. A
gift message that Secret Santa had already written for their old giftee is deleted, since it was meant for someone
else, and the bot asks them to write a new one. Because leaving at that point affects other people, pressing "Leave"
after the draw asks for a confirmation first.

## Setting it up

Enable the module in your [module list](https://scnx.app/glink?page=bot/modules?query=wichteln), pick the channel for
the event and enter your dates. All texts, buttons and messages can be changed, so if the default wording doesn't sound
like your server, rewrite it. The [documentation](/docs/custom-bot/modules/fun/wichteln) covers every setting and the
permissions the bot needs.

I'm curious to see what your members come up with. If something doesn't work, open a ticket at
[scnx.app/help](https://scnx.app/help).

Greetings from Munich,\
\- Simon
