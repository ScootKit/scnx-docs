---
slug: support-bot-calendar-queue-feedback
title: "Support Bot: a calendar, a ticket queue and all your feedback on one page"
description:
  "The Support Bot gets a calendar for closures and holidays, a ticket queue, a page for all your ratings, temporary
  rooms for Voice Support and the option to delete tickets yourself or automatically."
date: 2026-12-23T10:00
authors:
  - scderox
tags:
  - Support Bot
  - Release
  - Modmail
  - Voice Support
image: ./assets/23-12-2026-support-bot-december/hero.png
---

The **Support Bot** gets a big update just in time for the holidays. Most of it comes from your suggestions on
Featureboard. Here's the short version:

- 📅 **[Calendar](/docs/support-bot/general/calendar):** Plan closures, holidays and slower periods. Your bot informs your
  members automatically.
- 🔢 **[Ticket queue](/docs/support-bot/general/ticket-queue):** Your staff claim the next ticket with one click, and
  members see their position.
- ⭐ **[Feedback page](/docs/support-bot/general/feedback):** All ratings from all support systems in one place.
- 🎙️ **[Temporary rooms](/docs/support-bot/voice-support/configuration#temp-rooms):** Voice Support can create a separate
  voice channel for each call.
- 🗑️ **[Deleting tickets](/docs/support-bot/general/ticket-deletion):** Delete closed tickets yourself, or have old ones
  deleted automatically.

![Support calendar with a team offsite, a Christmas closure and slower replies in January](@site/blog/assets/23-12-2026-support-bot-december/hero.png)

<!-- truncate -->

## Plan your closures in the calendar

Until now, you could only add holidays. The new
[calendar](/docs/support-bot/general/calendar) can do a lot more. You can close your support for a vacation, announce that
replies take longer, set different opening hours for a few days or simply show a notice.

An entry can apply to all your support systems or only to certain topics. If your billing team is on vacation, you can
close the "Billing" topic and leave everything else open. Members who select it are told when it reopens.

You can repeat entries every year or every week, and announce them in a channel or in open tickets. Public holidays for
your country or region can be added automatically, and you can turn off the days on which your support is open.

![Public holidays with a switch and a custom name for each day](@site/docs/assets/support-bot/calendar-holidays-en.png)

If you've already added your own holidays, they keep working. When you save the calendar for the first time, you can
convert them into calendar entries.

## Work through tickets in order

When staff choose their own tickets, the difficult ones often wait the longest. With the
[ticket queue](/docs/support-bot/general/ticket-queue), your staff click **Claim next** and receive the ticket at the
front of the queue. They only receive tickets from topics they have access to.

Members see their position and the estimated wait time in a message that the bot keeps up to date. You can prioritize
certain roles or topics, limit how many tickets a staff member can claim at once and choose roles that can skip the
queue.

![Settings of the ticket queue](@site/docs/assets/support-bot/queue-settings-en.png)

The queue is available for Modmail and the Ticket System and is turned off by default.

## All your feedback on one page

Previously, you had to open a separate page for each support system, and it only showed the last 30 days. The new
[Feedback page](/docs/support-bot/general/feedback) combines them all and goes back as far as you want. You can see how
your ratings develop, compare topics and staff members and open the transcript of a ticket directly from a low rating.

![Feedback page with the average rating, a chart and the ratings for each staff member](@site/docs/assets/support-bot/feedback-overview-en.png)

Anonymous feedback stays anonymous. The page never shows who wrote it or which ticket it belongs to, and new ratings only
appear in groups of at least ten.

## A separate room for each call

[Voice Support](/docs/support-bot/voice-support/intro) can now
[create a voice channel for each call](/docs/support-bot/voice-support/configuration#temp-rooms) and delete it
afterwards. You no longer need to keep permanent support channels.

You also choose where your staff wait for calls: in selected voice channels, in any voice channel on your server, or not in
voice at all. After the call, the user can be disconnected, moved to a lobby or moved back to their previous channel.

## Delete tickets you no longer need

You can now [delete closed tickets](/docs/support-bot/general/ticket-deletion) on the Tickets page, either individually
or all tickets from one user. You decide whether to delete everything or only the content. If you only delete the content,
your analytics stay complete.

![Dialog with the options "Delete content only" and "Delete everything"](@site/docs/assets/support-bot/tickets-delete-dialog-en.png)

With [automatic deletion](/docs/support-bot/general/ticket-deletion#automatic-deletion), your bot deletes old tickets
after a number of days you choose. This is turned off by default, and you can see how many tickets are affected before you
save. Attachments are deleted from your server's file storage as well.

You can also delete archived topics now. Their tickets are kept.

## Other changes

- **Turn off auto-close for a single ticket.** If you automatically close inactive tickets, your staff can use the new
  `autoclose` command to keep a ticket open while they work on a longer request.
- **`/calendar` for your staff.** Shows what is currently active and what is coming up.
- **Archived topics are hidden from the ticket filters.** Select **Show archived topics** to see them again.

## How to update

Update your Support Bot and restart it. Your existing settings keep working, and the ticket queue, temporary rooms and
automatic deletion are off until you enable them.

If you use opening hours or automatic closing, your staff will see the new `/calendar` and `autoclose` commands after the
restart. You can turn both off in the settings.

If you're closed over the holidays, start with the [calendar](https://scnx.app/glink?page=support-system/calendar). It
only takes a minute.

## Run into a bug?

If something doesn't work, open a ticket at [scnx.app/help](https://scnx.app/help) and our support team will take a look.
For ideas and feature requests, Featureboard is the right place.

Happy holidays and greetings from Munich,\
\- Simon
