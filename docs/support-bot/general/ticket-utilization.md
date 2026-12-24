---
sidebar_position: 6
title: "Ticket utilization: warning levels and limits"
description: Monitor Discord support ticket capacity with a two-level warning system and inform users when your team is near capacity.
sidebar_label: "Ticket Utilization"
---

# Ticket Utilization

## Features {#features}

- Monitor the current utilization of your support systems and inform users about potential waiting times.
- Set warning levels that trigger customizable messages when ticket capacity reaches certain thresholds.
- Set how many open tickets your team can handle, per system (Modmail and Ticket System). This is a capacity value: tickets are still created above it.
- Override utilization settings per ticket topic for more granular control.

## Setup {#setup}

- Visit the [Ticket Utilization](https://scnx.app/glink?page=support-system/ticket-utilization) page in your dashboard.
- [Configure](#main-configuration) the available options.
- Optionally, [configure per-topic settings](#ticket-topics) to override global limits.
- [Configure messages](#advanced-message-configuration) to inform users about the current utilization.

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                                            | Description                                                                                                                                                                     |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enable Ticket Utilization?                       | Turns utilization on and makes its placeholders available.                                                                                                                      |
| Warning Level 1 Limit                            | Percentage of utilization above which warning level 1 applies (1 to 100).                                                                                                       |
| Warning Level 2 Limit                            | The same for level 2. Must be higher than level 1. Only shown if level 1 is not 100.                                                                                            |
| Global Modmail / Ticket System open ticket limit | How many open tickets your team can handle. Used to calculate the utilization. Closed tickets and tickets on hold don't count. Enter 0 to turn utilization off for that system. |

### Ticket Topics {#ticket-topics}

You can override the global settings per ticket topic. Tickets in topics with their own limit or with utilization disabled don't count towards the global limit.

| Field                                        | Description                                                                                             |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Disable Ticket Utilization for this topic?   | No utilization and no warning messages for this topic.                                                  |
| Overwrite ticket open limits for this topic? | Calculates this topic separately with its own limit. Only if utilization is not disabled for the topic. |
| Open Ticket Limit for this topic             | How many open tickets your team can handle in this topic.                                               |

### Advanced message configuration {#advanced-message-configuration}

Set up separately for Modmail and the Ticket System. The message is sent into a new ticket when the level is reached, not counting the new ticket. You can use `%utilization%`, `%openTicketCount%` and `%topicName%`.

| Field                                                                    | Description                                                               |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Send information message in new tickets when Warning Level 1 is reached? | Turns the level 1 message on.                                             |
| Warning Level 1 information message                                      | The level 1 message.                                                      |
| Send information message in new tickets when Warning Level 2 is reached? | Turns the level 2 message on. Only shown if the level 1 limit is not 100. |
| Warning Level 2 information message                                      | The level 2 message.                                                      |

## Common problems {#common-problems}

- **No warning message is sent:** Check that the limit is not 0, the message is switched on, and the topic doesn't have utilization disabled. Save and reload your bot.
