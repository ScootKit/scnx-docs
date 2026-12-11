---
sidebar_position: 7.5
title: "Import data from CSV files in flows"
description: "Let a flow read a CSV file a member attaches to a command, split it into rows or turn it into shape values, and then use the data, for example to hand out roles or fill storage."
sidebar_label: "CSV import"
---

# Import data from CSV files

Three actions in the [Data tools](./reference/actions/data-manipulation/other.md) category let a flow read spreadsheets. A member, usually an admin, attaches a CSV file to a slash command, and the flow turns it into data it can work with.

## What you can build {#use-cases}

- **Bulk rewards.** Give a role or a reward to every member listed in a spreadsheet.
- **Import a list.** Fill your [data storage](./storage.md) from a spreadsheet, for example shop items, quiz questions or a list of banned words.
- **Check a list.** Read a file of IDs or names, and report which lines are not valid.

Because a command can be restricted to certain roles, you decide who is allowed to import files.

## The three actions {#actions}

| Action                                                                                                     | What it does                                                               |
| ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [Read text of an attachment](./reference/actions/data-manipulation/other.md#read-attachment-text)          | Reads a file attached to a command as text.                                |
| [Split CSV into rows](./reference/actions/data-manipulation/other.md#csv-parse)                            | Turns CSV text into a list of rows, each a list of cells.                  |
| [Read CSV as a list of shape values](./reference/actions/data-manipulation/other.md#csv-parse-record-list) | Turns CSV text with a header line into shape values of one of your shapes. |

### Read text of an attachment {#read-attachment}

Use it with a slash command option of type attachment. Only files that members uploaded to Discord can be read, so a link to another website does not work. The file has to be UTF-8 text of at most 512 KiB. Pictures, audio, video, zip files and other binary files are refused. Discord links expire after a while, so read the file in the same run in which the member sends it. The action waits at most 10 seconds for the download. If the file cannot be read, the action fails, and you can catch that with **Try** and answer with a friendly message.

### Split CSV into rows {#split}

The result is a list of rows, and every row is a list of texts. The action handles:

- cells in quotes, including separators and line breaks inside the quotes
- Windows line endings
- a byte order mark at the start of the file, which some spreadsheet programs add

The separator can be a comma, a semicolon, a pipe or a tab. With "auto" the action picks the most frequent one in the first line. Every cell stays a text, even if it looks like a number, and rows may have different lengths. Use this action when you need full control, for example for files without a header line.

### Read CSV as a list of shape values {#shape-values}

Use this action when the first line of the file is a header and you have a [shape](./storage.md#declare) that describes one row. Each row becomes one shape value that you can loop over.

- Header names are matched to the fields of the shape without regard to capitals, spaces, underscores and hyphens. A column called "Item Name" fills the field `item-name`.
- Columns that the shape does not have are ignored. The action fails if the header has no column for any field of the shape.
- Cells are converted to the type of the field: numbers with a dot (1.5), yes/no values (true, false, yes, no, 1 and 0) and dates.
- If a row does not fit, you choose what happens: the import stops with a message that names the row and the field, or the row is skipped and reported. The outputs then tell you how many rows were skipped and give a message for up to 50 of them.

## Example: give a role to every member in a file {#example}

An admin attaches a spreadsheet with a column "Member ID" and runs the command. The flow gives each listed member a role.

1. In the storage of your module, [create a shape](./storage.md#declare) "Import row" with the field `member-id` (text).
2. Add the trigger [**Slash command**](./reference/triggers/bot-interactions/bot-interactions-slash-commands.md#slash-command) and an option of type attachment. Restrict the command to your admin role.
3. Add **Try** around the next steps, so that a broken file does not end the run silently.
4. Inside it, add **Read text of an attachment** and pass the attachment of the command option.
5. Add **Read CSV as a list of shape values**, pass the text from step 4, choose the shape "Import row" and set **When a row does not fit** to skip the row.
6. Add **For each item** over the list of shape values.
7. Inside the loop, read the field `member-id` with **Get a field of a shape value** and add the role to that member with **Add role to member**.
8. After the loop, reply with how many rows were read and how many were skipped. In the failure branch of **Try**, reply that the file could not be read.

To fill your storage instead, replace step 7 with **Store a value** for each row.

Member IDs in a file are text. Only let trusted people run an import command, and keep in mind that a mistake in the file affects every listed member.

## Limits {#limits}

| Limit                      | Value      |
| -------------------------- | ---------- |
| Size of the text           | 512 KiB    |
| Rows, header line included | 5,000      |
| Cells in total             | 10,000     |
| Columns per row            | 100        |
| Characters per cell        | 4,000      |
| Wait for the download      | 10 seconds |

A file over a limit makes the action fail with a limit error. See [Plans, limits and safety](./limits-and-safety.md) for the general limits of flows.

## Where to find the actions {#reference}

All inputs and outputs are in the [reference of the more data tools](./reference/actions/data-manipulation/other.md).
