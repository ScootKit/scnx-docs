---
title: "Rock Paper Scissors module: usage and command"
sidebar_label: "Rock Paper Scissors"
description: "Covers the /rock-paper-scissors command: playing against the bot or inviting another user, how the choice buttons work and a troubleshooting tip."
---

# Rock Paper Scissors

Let your users play Rock Paper Scissors against the bot and each other!

<ModuleOverview moduleName="rock-paper-scissors" />

## Features {#features}

Rock paper scissors is a game that can be easily played with just two players and requires no additional equipment. If you want to learn more about the game and its rules, you can check out [Wikipedia](https://en.wikipedia.org/wiki/Rock_paper_scissors).

By default, there are three options to choose from: Rock, Paper, and Scissors - just like the name says. Using your Custom-Bot, you can play against the bot itself or another user on your Discord server!

## Setup {#setup}

Enable the module in [your SCNX dashboard](https://scnx.app/glink?page=bot/modules?query=rock-paper-scissors%26ref=scnx-app-docs). It has no configuration file.

## Usage {#usage}

A Rock paper scissors game can be started using the slash command `/rock-paper-scissors` - you can find out more about the command in the [Commands](#commands) section below.

If the user option of the command is left empty or a bot is provided, the game starts automatically in the current channel against the Custom-Bot's AI.
Otherwise, the targeted user has to accept the invitation to play a game against you using the button on the message. If they accept within two minutes, the game starts.

The game message has three buttons: **Scissors**, **Stone** and **Paper**. In a game between two users, each picks secretly and the message shows who has already chosen. Once both have chosen (or right away against the bot), the message lists both choices with who won. On a tie, you simply pick again. After a decided round, click **Play again** for another one. The buttons stop working 5 minutes after the game started.

## Commands {#commands}

<SlashCommandExplanation />

| Command                | Description                                                                                                                               |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `/rock-paper-scissors` | This command starts a Rock paper scissors game if no user or a bot has been entered, or sends an invite to another user to play the game. |

## Troubleshooting {#troubleshooting}

<details>
    <summary>The buttons do not react anymore</summary>
    <ul><li>A game ends 5 minutes after it started. Run <code>/rock-paper-scissors</code> again.</li></ul>
</details>
