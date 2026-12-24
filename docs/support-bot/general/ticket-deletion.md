---
sidebar_position: 5.7
title: "Deleting tickets: manually or automatically"
sidebar_label: "Deleting Tickets"
description: Delete closed support tickets and their attachments in the dashboard, remove old tickets automatically and delete archived ticket topics.
---

# Deleting Tickets

You can delete closed tickets on the [Tickets](https://scnx.app/glink?page=support-system/tickets) page in your dashboard, or have your bot delete them automatically after a certain time. This works for Modmail, the Ticket System, Forum Support and Voice Support. Open tickets are never deleted.

## Choose what to delete {#modes}

| Option              | What is deleted                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Delete content only | Messages, attachments, transcripts, form answers, AI summaries and written feedback. The tickets stay in your ticket list and [analytics](/docs/support-bot/general/analytics). |
| Delete everything   | The tickets with all their content and feedback. They are also removed from your analytics.                                                                                     |

:::caution
You can't undo a deletion. Tickets whose content was deleted can't be reopened.
:::

## Delete only the data on modmail.net {#delete-modmail-net-data}

To remove what your Support Bot uploaded to [modmail.net](/docs/support-bot/general/modmail-net) (such as logs and access links) without deleting the bot or your tickets, open the Support Bot dashboard, click "More options" in the status panel and use **Delete modmail.net data**. Only the server owner and co-owners see it. Existing links stop working, modmail.net features are switched off and the bot restarts. Have the bot online when you do this.

## Delete individual tickets {#delete-tickets}

1. Open the [Tickets](https://scnx.app/glink?page=support-system/tickets) page and go to the **Closed** tab.
2. Select the tickets you want to delete. You can select up to 100 tickets at once.
3. Click **Delete...** and [choose what to delete](#modes).
4. Confirm that the deletion can't be undone, then click the red button.

![Two selected tickets on the Tickets page](@site/docs/assets/support-bot/tickets-selection-en.png)

You can close the window while your bot deletes the tickets. If a ticket was closed less than 5 minutes ago, wait a moment before you delete it.

![Dialog to choose what should be deleted](@site/docs/assets/support-bot/tickets-delete-dialog-en.png)

## Delete all tickets from a user {#delete-by-user}

Open the menu next to a ticket, choose **Delete all tickets from this user...** and select the support systems. You see how many closed tickets the user has before you delete anything.

This only deletes tickets the user opened. Open tickets are skipped, and messages the user sent in tickets from other members are kept. If you choose **Delete everything**, the user's ratings are deleted as well.

## Automatic deletion {#automatic-deletion}

Your bot can delete old tickets automatically. This is turned off by default.

1. Open the [Tickets](https://scnx.app/glink?page=support-system/tickets) page and click **Automatic deletion** at the top.
2. Turn it on for each support system you want to clean up.
3. Enter after how many days tickets are deleted, counted from the day they were closed. You can enter 7 to 3650 days.
4. [Choose what to delete](#modes). The page shows how many tickets this currently affects.
5. Click **Save**. If the page asks you to reload your bot, do so to apply the settings.

![Automatic deletion settings for each support system](@site/docs/assets/support-bot/tickets-retention-en.png)

Your bot deletes old tickets every night and about 10 minutes after it starts. It deletes up to 2000 tickets per support system each time, so it can take several days if you have a lot of old tickets.

Automatic deletion also applies to ratings of the same age, including anonymous ones.

## What is not deleted {#not-deleted}

- **Messages on Discord:** Ticket channels, forum posts, log messages and direct messages are kept. Links to deleted transcripts stop working.
- **Files that are used elsewhere:** Attachments are also deleted from your server's [file storage](/docs/scnx/guilds/files/). Older attachments and files that are used elsewhere may be kept.
- **Anonymous feedback:** It can't be linked to a ticket or a user, so only automatic deletion removes it.

## Delete ticket topics {#delete-topics}

You can delete topics in Modmail and the Ticket System once they are archived.

1. Archive the topic on the topics page and save your changes.
2. Open **Archived Topics** and click **Delete** next to the topic.
3. Check which settings use the topic, then click **Delete topic**.

![Dialog to delete a ticket topic, with the settings that use it](@site/docs/assets/support-bot/topic-delete-dialog-en.png)

The bot removes the topic from other settings, for example from your statistics channels. Calendar entries that only apply to this topic have to be changed by you, and the dialog lists them. Tickets from the topic are kept and show "Deleted topic".

If you only want to hide a topic from your members, archive it. Archived topics are hidden from the topic filter on the Tickets page unless you select **Show archived topics**.

## Permissions {#permissions}

[Trusted Admins](/docs/scnx/guilds/trusted-admins) need the permission **Delete Support Bot Tickets** to delete tickets, and **View Support Bot Tickets** to find them in the dashboard.
