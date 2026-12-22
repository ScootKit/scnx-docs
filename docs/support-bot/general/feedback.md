---
sidebar_position: 5.5
title: "Support feedback: all your ratings on one page"
sidebar_label: "Feedback"
description: See the ratings from Modmail, the Ticket System, Voice Support and Forum Support in one place and find out where your support can improve.
---

# Feedback

The [Feedback](https://scnx.app/glink?page=support-system/feedback) page in your dashboard shows the ratings from all your support systems. You can see how your ratings develop, compare topics and staff members, and read what members wrote.

![Feedback page with the average rating, a chart over time and the ratings for each staff member](@site/docs/assets/support-bot/feedback-overview-en.png)

## Setup {#setup}

Members can only rate your support if feedback is enabled. You can set this up separately for [Modmail](/docs/support-bot/modmail/support-feedback), the [Ticket System](/docs/support-bot/ticket-system/support-feedback), [Voice Support](/docs/support-bot/voice-support/configuration#user-feedback) and [Forum Support](/docs/support-bot/forum-support/support-feedback).

It can take about a minute for new ratings to appear on the page.

## What the page shows {#overview}

The **Overview** tab combines all support systems. The other tabs show one system each.

| Section          | What you can see                                                                                                                                                  |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Numbers          | The average rating, the number of ratings and the number of low ratings, compared to the previous period of the same length.                                      |
| Rating over time | The average rating and the number of ratings in the selected time range.                                                                                          |
| Distribution     | How many members gave one, two, three, four or five stars.                                                                                                        |
| Staff            | The average rating for each staff member. Click a name to only show their ratings.                                                                                |
| By topic         | The average rating for each topic. Click a topic to filter by it. You can find this section on the tabs of all systems except Voice Support, which has no topics. |
| Entries          | The individual ratings with the answers to your feedback questions.                                                                                               |

## Follow up on low ratings {#low-ratings}

Ratings with one or two stars count as low ratings. Click **Low ratings** to only show these entries. You can also filter by rating yourself and sort the entries by **Lowest first**.

Each entry shows the support system, the topic, the ticket, the member and the staff member who handled it. If there is a transcript, you can open it from there. Voice Support has no transcripts.

![Low ratings with the answers of the member and a button to open the transcript](@site/docs/assets/support-bot/feedback-low-en.png)

## Anonymous feedback {#anonymous}

If anonymous feedback is enabled, the page protects the privacy of your members:

- Entries don't show the member or the ticket, and only the day of the rating.
- New ratings only appear in groups of at least ten.
- A topic is only shown if it has at least five anonymous ratings. Otherwise, the ratings are counted as "without a topic".

:::note
If you send feedback to a channel and the channel no longer exists, new anonymous ratings are not shown. Choose a new feedback channel to see them.
:::

## Permissions {#permissions}

[Trusted Admins](/docs/scnx/guilds/trusted-admins) need the permission **View Support Reviews** to open the page.
