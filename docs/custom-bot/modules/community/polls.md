---
title: "Discord poll bot: create polls with duration and multiple choice"
sidebar_label: "Polls"
description: "Create a Discord poll with /poll create: up to nine options, end time, multiple choice, public voter list, how members change a vote and what polls cannot do."
---

# Polls

Create polls on your Discord server with `/poll create`. Members vote in a menu below the message, the result bars update live, and the poll can end on its own after a set time.

<ModuleOverview moduleName="polls" />

## Example: a three-day poll with up to two choices {#example}

You want to find out which game nights your community prefers:

`/poll create description:Which evenings work for game night? channel:#polls option1:Friday option2:Saturday option3:Sunday duration:3d max-selections:2 public:True`

| Option             | Effect                                                   |
| ------------------ | -------------------------------------------------------- |
| `duration:3d`      | The poll ends by itself after 3 days.                    |
| `max-selections:2` | Each member can pick up to two evenings.                 |
| `public:True`      | A "View current voters" button lists who voted for what. |

Without `duration` the poll stays open until you run `/poll end`.

To go from date poll to sign-up and reminder, see [Run community events](/docs/use-cases/community-events).

## How do members change or remove their vote? {#change-vote}

While the poll is open, selecting again in the menu replaces the earlier choice. To take a vote back completely, a member presses "What have I voted?" and then "Remove my vote".

## What can polls not do? {#limits}

- Change the question or options after the poll was created. End it and create a new one.
- Restrict voting to a role. Everyone who can see the channel and use the menu can vote, so restrict the channel instead.
- Hide the results until the poll ends. The bars are live.
- Offer more than nine options, or be posted in an announcement channel.

To create polls automatically, for example every Monday, use a [Custom Commands flow](/docs/custom-commands/bot-modules).

## Features {#features}

- Create polls with two to nine options.
- Mark a poll as `public` to add a "View current voters" button that lists who voted for what.
- Users can vote by selecting their option via a dropdown menu.
- Optionally allow voters to pick more than one option per poll, configurable per poll via the `max-selections` argument.
- Automatically end polls after a certain amount of time.
- Easy to understand result display with bars - updated live.

Here's an example of a poll that has ended:

![](@site/docs/assets/custom-bot/modules/polls/example.png)

## Setup {#setup}

1. To get started with polls, make sure that the bot has the following permissions on every channel you want to create
   polls in: Read messages, Send messages, Embed Links.
2. By default only members with the `Manage Messages` permission can use [`/poll`](#commands). You can change this with [command permissions](/docs/custom-bot/slash-commands).

## Usage {#usage}

Administrators can manage polls using the following commands:

- [`/poll create`](#commands) to create a new poll.
- [`/poll end`](#commands) to end a poll (polls end automatically if you have previously set a duration parameter
  on `/poll create`).

Users can

- vote on polls by using the select menu below the poll.
- view what they voted for using the "What have I voted?" button below the poll.
- remove their vote first using the "What have I voted?" button, then clicking on "Remove my vote" below the response.
- view (live) results in the poll embed.
- view which user voted for which option using the "View current voters" button below the poll (if the poll was set to
  public).

## Commands {#commands}

<SlashCommandExplanation />

| Command                                                                                                                                                                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/poll create description:<Text> channel:<TextChannel> option1:<Text> option2:<Text> [option{n}:<Text>] [duration:<TimeDuration>] [public:<Boolean>] [max-selections:<Integer>]` | Create a new poll in the desired channel. Enter the the poll question as the `description` value and add possible options with the `option{n}` element. Optionally, make a poll public (meaning that anyone can view what users have voted for) using the `public` option - if enabled, a "View current voters" button will be added below the poll. To end a poll automatically, specify a `duration` in a [supported time duration value](/docs/custom-bot/additional-features#durations). The `max-selections` option controls how many options each voter may pick: `1` (default) is a classic single-choice poll, any value above `1` lets voters pick up to that many options, and `0` means unlimited (voters can pick every option if they want). |
| `/poll end msg-id:<PollMessageID>`                                                                                                                                               | Ends an already existing poll that hasn't ended yet instantly. The `msg-id` option will support auto complete, meaning that you can easily search for the poll description of the poll you want to end.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `View Poll Votes` (message context menu)                                                                                                                                         | Show who voted for each option of a poll. The answer is only visible to you. Replies with a warning if the message is not a poll.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

### Configuration {#configuration-config}

In this file, you can customize the emojis next to the voting options. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?query=poll%26file=polls|configs/config).

| Field  | Description                                                                                                                                                                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Emojis | In this fields, you can customize the emojis that will be displayed next to each voting option in the dropdown menu and in the embed. Make sure you enter Unicode values for built-in-emojis or valid Emoji-IDs (not just the name) for custom emojis. |

### Messages {#configuration-strings}

In this file you can customize how the poll embed will appear in Discord. Open it in
your [dashboard](https://scnx.app/glink?page=bot/configuration?query=poll%26file=polls|configs/strings).

| Field | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Embed | This configuration option allows you to customize how the poll embed will appear in Discord. The following values can be customized: <ul><li><code>title</code>: The title of the embed.</li><li><code>color</code>: The color of the embed, must be a <a href="/docs/custom-bot/additional-features#embed-colors">supported color value</a>.</li><li><code>options</code>: The header of the options field in the embed.</li><li><code>liveView</code>: The header of the (live) result display in the embed.</li><li><code>expiresOn</code>: The header of the expiration time display in the embed.</li><li><code>endedPollTitle</code>: The header of embed if the poll has ended.</li><li><code>endedPollColor</code>: The color of the embed if the poll has ended, must be a <a href="/docs/custom-bot/additional-features#embed-colors">supported color value</a>.</li><li><code>visibility</code>: The header of visibility section of the poll embed.</li></ul> |

## Troubleshooting {#troubleshooting}

If you are experiencing issues with the poll module please make sure that

- the channel you choose is a normal text channel. `/poll create` does not offer announcement channels.
- your [message configuration](#configuration-strings) doesn't include any empty fields and that
  your [color values are valid](/docs/custom-bot/additional-features#embed-colors).
- your [configuration](#configuration-config) only includes valid emoji values (unicode for built-in emojis and full
  emoji IDs for custom emojis).
- the bot has the following permissions on the channel you want to start a poll in: Read messages, Send messages, Embed
  Links.

## Stored data {#data-usage}

The following data is being stored about every poll created via [commands](#commands):

- The ID of the poll message sent after creation
- The ID of the channel the poll was created in
- The question of the poll (`description` value in the command), including whether the poll is public or not
- The value of every voting option (`option{n}` values in the command)
- If enabled: Exact time at which the poll will expire (controlled by the `duration` option in the command) and whether
  the poll has ended

Additionally, the following data will be stored about every user when they vote for an option:

- The ID of the user
- The number of the option they voted for

If the poll hasn't ended yet, users can [remove their vote](#usage). After a poll has ended, this option isn't available
anymore.

There is no way to remove polls from the database (you can always delete the poll regardless). To
remove all polls, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
