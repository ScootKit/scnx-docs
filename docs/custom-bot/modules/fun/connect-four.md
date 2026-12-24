---
title: "Connect Four module: setup and commands"
sidebar_label: "Connect Four"
description: "Describes how a Connect Four game is started and played with buttons, the /connect-four command with its field_size option and the user context menu command."
---

# Connect Four

Let your users play Connect Four against each other!

<ModuleOverview moduleName="connect-four" />

## Features {#features}

Connect Four is a really old game - you can find more information about it on [Wikipedia](https://en.wikipedia.org/wiki/Connect_Four). By default, the game is played on a 7x6 field, where two players take turns dropping their tokens into the field. The first player to connect four of their tokens in a row wins the game.

## Setup {#setup}

Enable the module in [your SCNX dashboard](https://scnx.app/glink?page=bot/modules?query=connect-four%26ref=scnx-app-docs). It has no configuration file.

## Usage {#usage}

A Connect Four game can be started using the slash command `/connect-four` - you can find out more about the command in the [Commands](#commands) section below.

Once a user runs the command, the targeted user has to accept the invitation to play a game against you using the button on the message. If they accept within two minutes, the game starts.

After accepting, your bot sends a message with the game field and buttons numbered from 1 to the game field size.
Both of you now take turns in dropping your tokens into the field by clicking on the buttons.
The tokens will fall to the lowest possible position in the column you selected, just like real Connect Four.

The first player with four tokens of their color in a line wins. The line can be horizontal, vertical or diagonal. One player is red and one is blue, and who starts is random. A game lasts at most 10 minutes after the invitation was accepted. You cannot challenge yourself or a bot.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                       | Description                                                                                                                                                                                                                   |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/connect-four`                               | This command starts a Connect Four game against the specified user. You can also set the `field_size` option to any value from 4 to 10. It is the number of columns (default 7); the field always has one row less. |
| Challenge to Connect Four (user context menu) | Right-click a user and choose "Apps" > "Challenge to Connect Four" to challenge them to a game. Works like `/connect-four` with the default field size.                                                                       |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.
