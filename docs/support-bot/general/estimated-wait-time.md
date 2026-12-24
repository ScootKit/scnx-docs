---
sidebar_position: 7
title: Estimated Wait Time
description: Automatically calculate and display estimated wait times for your Discord support tickets.
---

# Estimated Wait Time

## Features {#features}

- Automatically calculate estimated wait times based on historical ticket data - no manual input needed.
- Show users how long they can expect to wait when opening a ticket, improving transparency and trust.
- Configure the lookback period, minimum sample size, and maximum display hours for accurate predictions.
- Enable or disable estimated wait time messages per system (Modmail and Ticket System) independently.
- Override estimated wait time settings per ticket topic for more granular control.
- View live estimated wait times per system and per topic directly in your dashboard.

## Setup {#setup}

- Visit the [Estimated Wait Time](https://scnx.app/glink?page=support-system/estimated-wait-time) page in your dashboard.
- [Configure](#main-configuration) the available options.
- Optionally, [configure per-topic overrides](#ticket-topics) to customize estimated wait times for specific topics.
- [Configure messages](#message-configuration) to customize the message sent to users.

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                       | Description                                                   |
| --------------------------- | ------------------------------------------------------------- |
| Enable Estimated Wait Time? | Calculates wait times from past tickets.                      |
| Lookback Period (days)      | How far back closed tickets are sampled (1 to 365).           |
| Minimum Sample Size         | Response times needed before an estimate is shown (1 to 100). |
| Maximum Estimate (hours)    | The estimate is capped at this value (1 to 168).              |

### Ticket Topics {#ticket-topics}

For each ticket topic (in both Modmail and the Ticket System), you can override the global estimated wait time settings.

| Field                                         | Description                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------ |
| Disable Estimated Wait Time for this topic?   | No estimate for this topic.                                              |
| Overwrite estimated wait time for this topic? | Shows a fixed value instead of the calculated one. Only if not disabled. |
| Fixed wait time (minutes)                     | The fixed value in minutes.                                              |

:::info Hold time excluded
Time that a ticket spent on hold is automatically excluded from the historical data used to compute estimated wait times. Intentional pauses don't inflate the estimate shown to users.
:::

While your support is closed according to the [opening hours](/docs/support-bot/general/opening-hours), the time until you open again is added to the estimate.

### Message configuration {#message-configuration}

These settings are configured separately for each enabled system (Modmail and Ticket System).

| Field                                            | Description                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------- |
| Send estimated wait time message in new tickets? | Sends the message when a ticket is opened and an estimate is available.           |
| Estimated wait time message                      | Placeholders: `%estimatedWaitTime%`, `%estimatedWaitTimeMinutes%`, `%topicName%`. |

## Common problems {#common-problems}

- **No estimate is shown:** There are not enough closed tickets in the lookback period yet, or the topic has estimates disabled. Lower the minimum sample size or wait for more tickets.
