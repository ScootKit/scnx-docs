---
title: "Economy system module: currency, shop, settings"
sidebar_label: "Economy"
description: "Set up a server currency on Discord: work, daily and weekly rewards, message drops, a shop that sells roles, a money leaderboard, and fixes for common problems."
---

# Economy

Give your Discord server its own currency: members earn it with `/economy` commands and by chatting, keep it safe in a bank, rob each other and spend it on roles in the shop.

<ModuleOverview moduleName="economy-system" />

## Example: a role shop that members save up for {#example}

A common goal: active members can buy a colour or VIP role after a few weeks. With the default earnings, a member who collects the daily (25) and weekly (100) reward gets 275 per week from those two alone, plus work, crime and message drops.

| Setting                                | Value                | Effect                                            |
| -------------------------------------- | -------------------- | ------------------------------------------------- |
| currency name / Symbol of the currency | Coins / 🪙           | How amounts are shown.                            |
| Daily Reward Amount                    | `25`                 | Once every 24 hours.                              |
| Weekly Reward Amount                   | `100`                | Once every 7 days.                                |
| work cooldown                          | `60`                 | Work once per hour, so chatty grinding pays less. |
| Message Drop Chance                    | `50`                 | On average 1 in 50 messages earns a drop.         |
| message-drops ignored channels         | #spam, #bot-commands | No money for spam there.                          |
| shop channel                           | #shop                | Members buy from the menu below the shop message. |

Then a shop manager adds the roles, for example:

`/shop add item-name:VIP item-id:vip price:5000 role:@VIP`

## What can the economy module not do? {#limits}

- **Sell anything other than roles.** A shop item always gives one role. There are no inventory items.
- **Send money to another member.** There is no pay command. A [Custom Commands flow](/docs/custom-commands/bot-modules) can transfer money.
- **Pay out for levels, invites or voice time.** There is no built-in link to [Levels](/docs/custom-bot/modules/community/levels). A flow can react to a level-up and add money.
- **Block robbing with a setting.** Members protect their money with `/economy deposit`. Robbers only take from the wallet.
- **Limit message drops by time.** Every message has the same chance, so exclude spam channels.

## Features {#features}

- Users can earn virtual currency through working, committing crimes, collecting daily and weekly rewards, and message drops.
- A banking system allows users to deposit and withdraw funds for safekeeping.
- Rob other users to steal a percentage of their balance.
- A shop system where users can buy roles with their earned currency.
- Shop managers can create, edit, and delete shop items.
- An auto-updating leaderboard shows the wealthiest users.
- Message drops randomly reward users with currency when chatting.
- Users can toggle message drop notifications on or off.
- Admin commands to add, remove, or set user balances (optional, can be disabled for fairness).

## Setup {#setup}

1. Optionally configure a leaderboard channel and a shop channel in the [module configuration](#configuration-config) -- the bot will send and maintain auto-updating embeds in these channels.
2. Make sure the bot has `View Channel`, `Send Messages`, `Embed Links`, and `Manage Messages` permissions in the leaderboard and shop channels.
3. If using the shop system with role rewards, ensure the bot has the `Manage Roles` permission and its role is above the rewarded roles.
4. Configure currency name, symbol, and earning parameters in the [module configuration](#configuration-config).

## Usage {#usage}

Users can interact with the economy using the `/economy` command:

- **Earn currency**: Use `/economy work`, `/economy crime`, `/economy daily`, or `/economy weekly` to earn money. Each command has its own configurable cooldown.
- **Rob users**: Use `/economy rob` to take a share of another user's wallet (capped at a configurable maximum). A rob always succeeds; money in the bank is safe.
- **Check balance**: Use `/economy balance` to view your own or another user's balance, bank, and total.
- **Banking**: Use `/economy deposit` and `/economy withdraw` to move funds between your wallet and bank. Use "all" as the amount to transfer everything. Purchases and robberies only use the wallet.
- **Message drops**: Toggle drop notifications with `/economy msg_drop_msg enable` or `/economy msg_drop_msg disable`.

Shop managers and administrators can manage the shop:

- Use `/shop add` to create new items with a name, ID, price, and role reward.
- Use `/shop edit` to modify existing items.
- Use `/shop delete` to remove items.
- Users can browse the shop with `/shop list` and buy with `/shop buy`, or by picking an item from the menu below the shop message. Buying takes the price from the wallet and gives the role; you cannot buy a role you already have.

If admin cheats are enabled, administrators can use `/economy add`, `/economy remove`, `/economy set`, and `/economy destroy` to manage user balances.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                                                                    | Description                                                                                                                                                    |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/economy work`                                                                            | Work to earn a random amount of currency (within configured min/max range). Subject to cooldown.                                                               |
| `/economy crime`                                                                           | Attempt a crime with a 50% chance of success. On success, earn currency; on failure, lose half of your wallet. Money in the bank is safe. Subject to cooldown. |
| `/economy rob user:<User>`                                                                 | Rob another user to steal a percentage of their balance, capped at a configured maximum. Subject to cooldown.                                                  |
| `/economy daily`                                                                           | Collect your daily currency reward. Can be used once every 24 hours.                                                                                           |
| `/economy weekly`                                                                          | Collect your weekly currency reward. Can be used once every 7 days.                                                                                            |
| `/economy balance [user:<User>]`                                                           | View your own balance or another user's balance, bank, and total.                                                                                              |
| `/economy deposit amount:<Text>`                                                           | Deposit currency from your balance into your bank. Use "all" to deposit everything.                                                                            |
| `/economy withdraw amount:<Text>`                                                          | Withdraw currency from your bank into your balance. Use "all" to withdraw everything.                                                                          |
| `/economy msg_drop_msg enable`                                                             | Enable message drop notifications for yourself.                                                                                                                |
| `/economy msg_drop_msg disable`                                                            | Disable message drop notifications for yourself (you will still earn drops, just without notifications).                                                       |
| `/economy add user:<User> amount:<Integer>`                                                | (Admin only) Add currency to a user's balance. Requires admin cheats to be enabled.                                                                            |
| `/economy remove user:<User> amount:<Integer>`                                             | (Admin only) Remove currency from a user's balance. Requires admin cheats to be enabled.                                                                       |
| `/economy set user:<User> balance:<Integer>`                                               | (Admin only) Set a user's balance to a specific amount. Requires admin cheats to be enabled.                                                                   |
| `/economy destroy [confirm:<Boolean>]`                                                     | (Admin only) Deletes all balances, shop items, cooldowns and drop settings. Only runs with `confirm` set to true. Requires admin cheats to be enabled.         |
| `/shop add item-name:<Text> item-id:<Text> price:<Integer> role:<Role>`                    | (Shop manager only) Create a new shop item with a name, ID, price, and role reward.                                                                            |
| `/shop buy [item-name:<Text>] [item-id:<Text>]`                                            | Purchase an item from the shop by name or ID. The role associated with the item will be granted.                                                               |
| `/shop list`                                                                               | View all available items in the shop.                                                                                                                          |
| `/shop delete [item-name:<Text>] [item-id:<Text>]`                                         | (Shop manager only) Delete a shop item by name or ID.                                                                                                          |
| `/shop edit item-id:<Text> [item-new-name:<Text>] [new-price:<Integer>] [new-role:<Role>]` | (Shop manager only) Edit an existing shop item's name, price, or role.                                                                                         |
| `View Balance` (user context menu)                                                         | View a member's balance. Works like `/economy balance`.                                                                                                        |
| `Rob User` (user context menu)                                                             | Rob this user. Works like `/economy rob`.                                                                                                                      |
| `Add Money` (user context menu)                                                            | (Admin only) Add currency to a user's balance. Opens a form asking for the amount. Works like `/economy add`. Requires being an economy administrator.         |
| `Remove Money` (user context menu)                                                         | (Admin only) Remove currency from a user's balance. Opens a form asking for the amount. Works like `/economy remove`. Requires being an economy administrator. |
| `Set Balance` (user context menu)                                                          | (Admin only) Set a user's balance. Opens a form asking for the amount. Works like `/economy set`. Requires being an economy administrator.                     |

Context menu commands are turned off by default. See [Setting up context menu commands](/docs/custom-bot/commands#context-menus) to enable them.

## Configuration {#configuration}

This module has multiple configuration files. Please review them below.

### Module configuration {#configuration-config}

In this configuration file, you can configure the functionality of this module. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=economy-system%7Cconfigs%2Fconfig).

| Field                                             | Description                                                                                                      |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Administrators                                    | User IDs of economy administrators who can use the admin actions. Bot operators always have this permission.     |
| Allow Cheats                                      | Lets administrators add, remove and set balances (default: off). Not recommended for a fair system.              |
| Allow Self-Balance Editing                        | Lets administrators edit their own balance (default: off). Not recommended.                                      |
| shop-managers                                     | User IDs of shop managers who can create, edit and delete shop items. Bot operators always have this permission. |
| Start Money                                       | Amount a new account starts with (default: 100). It is placed in the bank.                                       |
| currency name                                     | The name of your virtual currency.                                                                               |
| Symbol of the currency                            | Symbol or emoji shown next to amounts (default: 💰).                                                             |
| min work money / max work money                   | Range of what `/economy work` pays (default: 20 to 100).                                                         |
| work cooldown                                     | Minutes between two uses of work (default: 20).                                                                  |
| min crime money / max crime money                 | Range of what a successful crime pays (default: 100 to 1000).                                                    |
| crime cooldown                                    | Minutes between two uses of crime (default: 30).                                                                 |
| rob percent                                       | Share of the other user's wallet that is taken (default: 10).                                                    |
| max rob amount                                    | Upper limit for one rob (default: 400).                                                                          |
| rob cooldown                                      | Minutes between two uses of rob (default: 60).                                                                   |
| leaderboard-channel                               | Channel for the auto-updating leaderboard (top 10 by wallet plus bank). Leave empty to disable.                  |
| shop channel                                      | Channel for the auto-updating shop message. Leave empty to disable.                                              |
| message-drops ignored channels                    | Channels without message drops.                                                                                  |
| Message Drop Chance                               | Chance of 1 in this number that a message earns a drop (default: 25). 0 disables drops.                          |
| Min Message Drop Amount / Max Message Drop Amount | Range of one drop (default: 5 to 50).                                                                            |
| Daily Reward Amount                               | Amount for `/economy daily` (default: 25).                                                                       |
| Weekly Reward Amount                              | Amount for `/economy weekly` (default: 100).                                                                     |
| Public Command-Replies                            | If enabled, replies to commands are visible to everyone (default: off).                                          |

### Module messages {#configuration-strings}

In this configuration file, you can customize the messages sent by this module. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=economy-system%7Cconfigs%2Fstrings).

| Field                                                                  | Description                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| not found message                                                      | Message shown when a shop item cannot be found.                                                                                                                                                                                                                                        |
| not enough money                                                       | Message shown when a user does not have enough currency to buy an item.                                                                                                                                                                                                                |
| shop message                                                           | The embed displayed in the shop channel showing all available items.                                                                                                                                                                                                                   |
| item string                                                            | The format used for each item in the shop message.                                                                                                                                                                                                                                     |
| cooldown                                                               | Message shown when a user attempts to use a command while on cooldown.                                                                                                                                                                                                                 |
| Work Success Messages                                                  | Array of messages randomly shown when a user successfully works.                                                                                                                                                                                                                       |
| Crime Success Messages                                                 | Array of messages randomly shown when a user successfully commits a crime.                                                                                                                                                                                                             |
| Crime Fail Messages                                                    | Array of messages randomly shown when a user fails at committing a crime.                                                                                                                                                                                                              |
| Rob Success Message                                                    | Message shown when a user successfully robs another user.                                                                                                                                                                                                                              |
| Leaderboard Embed                                                      | Customize the appearance of the leaderboard embed.                                                                                                                                                                                                                                     |
| Daily Reward Message                                                   | Message shown when a user collects their daily reward.                                                                                                                                                                                                                                 |
| Weekly Reward Message                                                  | Message shown when a user collects their weekly reward.                                                                                                                                                                                                                                |
| Balance Reply                                                          | The embed displayed when a user checks their balance.                                                                                                                                                                                                                                  |
| User Not Found                                                         | Message shown when the specified user cannot be found.                                                                                                                                                                                                                                 |
| Purchase Message                                                       | Message shown when a user purchases a shop item.                                                                                                                                                                                                                                       |
| Item Created Message                                                   | Message shown when a shop item is created.                                                                                                                                                                                                                                             |
| Item Deleted Message                                                   | Message shown when a shop item is deleted.                                                                                                                                                                                                                                             |
| Item Edited Message                                                    | Message shown when a shop item is edited.                                                                                                                                                                                                                                              |
| deposit message                                                        | Message shown when a user deposits currency to the bank.                                                                                                                                                                                                                               |
| withdraw message                                                       | Message shown when a user withdraws currency from the bank.                                                                                                                                                                                                                            |
| message drop message                                                   | Array of custom messages sent when a user receives a message drop - one is picked at random for each drop. Supports full embed formatting and the `%earned%` placeholder (the amount earned, including the currency symbol). Leave empty to fall back to the built-in default message. |
| rebuy message                                                          | Message shown when a user tries to buy an item they already own.                                                                                                                                                                                                                       |
| multiple matches                                                       | Message shown when multiple shop items match the search query.                                                                                                                                                                                                                         |
| no matches                                                             | Message shown when no shop item matches the search query.                                                                                                                                                                                                                              |
| item duplicate                                                         | Message shown when trying to create a shop item with an existing ID or name.                                                                                                                                                                                                           |
| not a number, invalid amount, message-drop enabled / disabled messages | Replies for wrong amounts and for `/economy msg_drop_msg`.                                                                                                                                                                                                                             |

## Troubleshooting {#troubleshooting}

<details>
  <summary>All balances and the shop are gone. Can they be restored?</summary>

<code>/economy destroy</code> deletes all balances, shop items, cooldowns and drop settings. There is no undo in the bot or the dashboard, and server backups don't include this data. To prevent a repeat, turn off "Allow Cheats" or keep the list of economy administrators short.

</details>

<details>
  <summary>The leaderboard or shop embed is not appearing</summary>
  <ul>
    <li>Make sure the configured channel exists and the bot has <code>View Channel</code>, <code>Send Messages</code>, <code>Embed Links</code>, and <code>Manage Messages</code> permissions.</li>
    <li>Verify that the channel ID is correctly configured.</li>
  </ul>
</details>

<details>
  <summary>Shop roles are not being granted</summary>
  <ul>
    <li>Ensure the bot has the <code>Manage Roles</code> permission.</li>
    <li>Make sure the bot's role is positioned above the roles configured as shop item rewards in the server's role hierarchy.</li>
  </ul>
</details>

<details>
  <summary>Admin commands are not available</summary>

Admin commands (add, remove, set, destroy) are only available when "Allow Cheats" is enabled in the module configuration. Enable this setting if you want administrators to manage user balances.

</details>

## Why can't my admins add or remove money? {#no-admin-actions}

Both must be true: "Allow Cheats" is on, and the user's ID is listed in "Administrators". A Discord admin role alone is not enough. To change their own balance, administrators also need "Allow Self-Balance Editing".

## Why is my bot log channel full of economy messages? {#log-spam}

Every message drop is also noted in the log channel of your bot. Raise the "Message Drop Chance" number to make drops rarer, or set it to `0` to turn drops off.

## Stored data {#data-usage}

The following data is being stored:

For every user:

- The Discord User ID
- The current balance and bank amount
- Metadata about the entry (date when created and last updated)

For every cooldown:

- The Discord User ID and command name
- The timestamp of the last command use
- Metadata about the entry (date when created and last updated)

For every shop item:

- The item ID, name, price, and associated role
- Metadata about the entry (date when created and last updated)

For every message drop opt-out:

- The Discord User ID of users who disabled drop notifications
- Metadata about the entry (date when created and last updated)

To remove all data stored by this module, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
