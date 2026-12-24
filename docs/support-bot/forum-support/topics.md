---
sidebar_position: 4
title: "Forum Support topics: tags, messages, priority"
description: Map your forum's tags to topics in Forum Support - give each tag its own welcome message and mark it as priority so urgent threads jump the queue.
sidebar_label: "Topics"
---

# Forum Topics

Topics let you turn your forum channel's **tags** into smart behaviors. A single forum channel can then handle different kinds of requests appropriately - for example a "Billing" tag that gets its own welcome and jumps the queue, while a "General" tag behaves normally.

## Features {#features}

- Give each forum tag its own **welcome message**.
- Mark a tag as **priority** so threads with that tag are handled first.
- Run several request types through one forum channel without extra setup.

## Setup {#setup}

1. In Discord, add the tags to your forum channel (**Edit Channel → Tags**).
2. In the dashboard, add the forum channel on the [Forum Channels](https://scnx.app/glink?page=support-system/forum-support/channels) page and save it.
3. Open the topics of that channel and click **Add topic**.
4. Select a **Forum tag**, [configure](#configuration) the topic and save.
5. Reload your bot, then create a test post with the tag.

## Configuration {#configuration}

For each topic you can set:

| Setting                      | What it does                                                                                                                     |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Forum tag**                | The forum tag this topic applies to. Threads opened with this tag use the topic's settings.                                      |
| **Welcome message**          | A custom welcome posted (and pinned) when a thread opens with this tag, instead of the channel's default welcome.                |
| **Mark as priority**         | When on, threads with this tag are sorted ahead of everyone else in the [staff queue](/docs/support-bot/forum-support/claiming). |
| **Staff member roles**       | Own staff roles for this tag. They override the channel and global staff roles.                                                  |
| **Enable AI for this topic** | Turn off to exclude threads with this tag from [AI answers](/docs/support-bot/forum-support/ai-deflection).                      |

:::tip Two ways to set priority
Marking a topic as priority is the simplest way to prioritize a whole category. If you'd rather prioritize threads by **who** opened them (for example a "Customer" role), use the per-channel [Priority](/docs/support-bot/forum-support/configuration#priority) settings instead - both feed the same queue.
:::

## Common problems {#common-problems}

- **The topic has no effect:** The member has to add the tag when creating the post. Also check that you saved and reloaded your bot.
- **A post has several tags with topics:** Only the first matching topic in your list applies. Change the order with the move buttons.
- **A tag can only be used once:** A second topic with the same tag is ignored.

## Related pages {#related}

- [Forum Support configuration](/docs/support-bot/forum-support/configuration)
- [Staff queue and claiming](/docs/support-bot/forum-support/claiming)
