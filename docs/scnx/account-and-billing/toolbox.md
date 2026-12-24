---
sidebar_position: 1
title: "SCNX Toolbox: timestamp, level XP, GLink tools"
sidebar_label: "Toolbox"
description: "Covers the Timestamp-Generator and its formats, the Level-XP-Calculator and the GLink-Generator. Read it before you use one of the tools."
---

# Toolbox

The SCNX Toolbox is a set of tools designed to make your life as a professional Discord-User easier.

<IncludedInPlan data={{PROFESSIONAL: true, UNLIMITED: true, STARTER: true}} />

## Timestamp-Generator {#timestamp-generator}

Use the Timestamp-Generator to insert dates and times into messages on Discord. The time will be displayed in the local timezone
of the user - no more confusion with all these timezones. Simply select a time & date in
the [Timestamp-Generator tool](https://scnx.app/user/tools?page=timestamp-generator), select a format, copy the
result and paste it into Discord. Your time will be displayed in Discord once you send your message.

Here are all available formats:

| Format                    | Example                            |
| ------------------------- | ---------------------------------- |
| Short time                | 9:52 PM                            |
| Long time                 | 9:52:29 PM                         |
| Short date                | 08/30/2023                         |
| Long date                 | August 30, 2023                    |
| Short Date/Time (default) | August 30, 2023 9:52 PM            |
| Long Date/Time            | Wednesday, August 30, 2023 9:52 PM |
| Relative time             | 3 minutes ago                      |

## SCNX Level-XP-Calculator {#level-generator}

The [Level-XP-Calculator](https://scnx.app/user/tools?page=level-calculator) shows how much XP a user needs to reach a
level in the Level System of your Custom-Bot. The tool now takes you to the
[Level simulator](/docs/custom-bot/modules/community/levels#level-simulator): enter your settings there and it
calculates the values for your level curve.

### Helpful tips & tricks for your Level-System

- Every user starts at Level 1. With **Start with Level 0?** turned on, the first level is shown as 0.
- You choose how much XP each level needs with the [level curve](/docs/custom-bot/modules/community/levels#level-curves),
  including your own formula. You can also change how much XP users earn.
- The calculation does not tell you how many messages it takes to get to a level.
- We suggest resetting XP of your server periodically, so new members can easily achieve high rankings - give older,
  active members some sort of compensation in return :heart:

## SCNX GLink-Generator {#glink-generator}

So-called "GLink"s URLs are often used when referring users of SCNX to specific resources in the dashboard of their
server. To create a GLink, first visit any site of your server on scnx.app. Next, copy the full URL and
paste [GLink-Generator tool](https://scnx.app/user/tools?page=glink-generator). Copy the result and share it with
anyone - they will be able to open the same page you accessed on
their server.
