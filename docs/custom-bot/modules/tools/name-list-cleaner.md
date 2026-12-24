---
title: "Name List Cleaner: character lists and settings"
sidebar_label: "Name List Cleaner"
description: "Reference for removing special characters from the start of nicknames: character whitelist or blacklist, exempt users, the username check and fixes."
---

# Name List Cleaner

Remove special characters from the beginning of usernames to keep the member list clean and sorted.

<ModuleOverview moduleName="name-list-cleaner" />

## When is it useful? {#use-case}

Members put `!` or `.` in front of their name to appear at the top of the member list. The module removes these characters automatically.

## Features {#features}

- Automatically remove special characters from the beginning of member nicknames.
- Configure a whitelist or blacklist of allowed/blocked characters.
- Exempt specific users from name cleaning.
- Works on the name shown on your server: the nickname, or the display name if there is none.
- Processes all existing members on bot startup and monitors changes in real-time.

## Setup {#setup}

1. [Enable the module](https://scnx.app/glink?page=bot/modules?query=name-list-cleaner) on your server.
2. Make sure the bot has the `Manage Nicknames` permission and that its role is positioned above the roles of members whose nicknames should be cleaned.
3. Optionally [configure](#configuration) a character whitelist or blacklist to fine-tune which characters are allowed.

## Usage {#usage}

Once enabled, the module works automatically:

- When the bot starts, it scans all existing members and cleans any nicknames that start with special characters.
- When a member changes their nickname, username or display name, the bot checks and cleans it right away.
- By default, every character at the start of a name other than the letters `a-z`, `A-Z` and digits is removed. This
  includes accented letters such as `Ä` or `é` and non-Latin scripts. Add the characters you want to allow to the list.
- If nothing would be left of a name, the member's display name is used.
- The cleaner runs as a transform on the member's underlying base name only. Decorations added by other modules (role
  prefixes from [Role-Nicknames](/docs/custom-bot/modules/community/nicknames), streak suffixes, mute prefixes, the
  AFK marker) are left intact -- so a configured role prefix like `[VIP]` no longer loses its leading `[` to the
  cleaner.
- The legacy "Keep Nickname" option no longer changes behavior under the new system; see [Configuration](#configuration).

:::info
The bot cannot change the nickname of the server owner. This is a Discord limitation.
:::

## Configuration {#configuration}

In this configuration file, you can configure the module. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=name-list-cleaner%7Cconfigs/config).

| Field                              | Description                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keep Nickname                      | Legacy option. Previously, disabling this fully reset the nickname to the username when a disallowed character was found. Under the new central nickname system the cleaner always sanitizes the base name in place, so this toggle no longer changes the resulting nickname. Decorations from other modules (role prefix, streak suffix, AFK marker, ...) are preserved on top either way. |
| Character Whitelist/Blacklist      | Single characters, one per entry. In whitelist mode they are allowed at the start of names in addition to `a-z`, `A-Z` and digits. In blacklist mode only these characters are removed. If empty, everything except `a-z`, `A-Z` and digits is removed.                                                                                                                                     |
| Use blacklist instead of whitelist | Switches the character list to blacklist mode.                                                                                                                                                                                                                                                                                                                                              |
| User Whitelist                     | Users that are exempt from name cleaning. Their nicknames will not be modified.                                                                                                                                                                                                                                                                                                             |
| Also check usernames               | Members without a nickname are checked by their display name in any case, so this option does not change the result.                                                                                                                                                                                                                                                                        |

## Example setup {#example}

Block only the usual "hoisting" characters and keep accents and other scripts:

| Setting                            | Value                                    |
| ---------------------------------- | ---------------------------------------- |
| Character Whitelist/Blacklist      | `!`, `.`, `?`, `-`, `_` (one entry each) |
| Use blacklist instead of whitelist | Enabled                                  |

`!!Alex` becomes `Alex`, while `Émile` stays `Émile`.

## What can it not do? {#limits}

- It only looks at the start of a name, not at characters in the middle or at the end.
- It does not filter words or insults in names.

## Troubleshooting {#troubleshooting}

- **The bot is not cleaning nicknames**: Make sure the bot has the `Manage Nicknames` permission and its role is above the roles of the affected members.
- **The server owner's nickname is not being cleaned**: The bot cannot change the nickname of the server owner. This is a limitation from Discord.
- **Certain characters are not being removed**: Check your whitelist/blacklist configuration. If the symbol list is empty, only non-alphanumeric characters are removed from the start of names.
