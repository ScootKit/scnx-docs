---
title: "Discord formatting cheat sheet: bold, spoilers, timestamps"
sidebar_label: "Discord Formatting"
description: "Copyable Discord formatting cheat sheet: bold, italic, headings, lists, quotes, masked links, spoilers, subtext, timestamps and code blocks."
---

# Discord Formatting

To format a message in Discord, put symbols around your text: `**bold**`, `*italic*`, `||spoiler||`. Headings, lists and
quotes start with a symbol at the beginning of the line, followed by a space. This works in normal messages, and you do
not need a bot.

## Discord formatting cheat sheet {#cheat-sheet}

| What you want                  | Type this                                                            |
| ------------------------------ | -------------------------------------------------------------------- |
| Bold                           | `**bold**`                                                           |
| Italic                         | `*italic*`                                                           |
| Bold italic                    | `***text***`                                                         |
| Underline                      | `__text__`                                                           |
| Strikethrough                  | `~~text~~`                                                           |
| Spoiler                        | `\|\|text\|\|`                                                       |
| Heading (large, medium, small) | `# Text` `## Text` `### Text`                                        |
| Subtext (small grey text)      | `-# text`                                                            |
| Bullet list                    | `- item`                                                             |
| Numbered list                  | `1. item`                                                            |
| Quote, one line                | `> text`                                                             |
| Quote, everything that follows | `>>> text`                                                           |
| Masked link                    | `[text](https://example.com)`                                        |
| Link without preview           | `<https://example.com>`                                              |
| Inline code                    | `` `code` ``                                                         |
| Code block                     | Three backticks before and after, see [links and code](#links--code) |
| Timestamp, date and time       | `<t:1737835851:f>`                                                   |
| Timestamp, "in 5 minutes"      | `<t:1737835851:R>`                                                   |
| Show the characters as typed   | `\*text\*`                                                           |

## Text Formatting

These formatting options represent different styles for messages that you can use in Discord to improve readability and structure. Discord message formatting allows you to emphasize important information, highlight key points, and organize text more effectively. By using these basic message styles, you can make your messages easier to understand, more visually appealing, and more engaging for other users. The following section provides an overview of the most commonly used formatting styles available in Discord.

| Style             | Syntax               | Result               |
| :---------------- | :------------------- | :------------------- |
| **Italic**        | `*Text*` or `_Text_` | _Text_               |
| **Bold**          | `**Text**`           | **Text**             |
| **Bold Italic**   | `***Text***`         | **_Text_**           |
| **Underline**     | `__Text__`           | T͟e͟x͟t                 |
| **Strikethrough** | `~~Text~~`           | ~~Text~~             |
| **Spoiler**       | `\|\|Text\|\|`       | Hidden until clicked |

![A screenshot showing spoiler, small text and all the styles at the top](@site/docs/assets/discord-formatting/en/types.png)

## Headings & Structure

With these formatting options, you can change the size of the text, making it easier to structure and organize your messages. Adjusting text size helps highlight important information, improve readability, and create clear visual hierarchies within your messages.

Important: There must be a space after the `#` or `-#` characters for the formatting to work correctly.

```
# Heading 1 (Large)
## Heading 2 (Medium)
### Heading 3 (Small)
-# Small Text
```

![A screenshot showing examples of headings](@site/docs/assets/discord-formatting/en/headings.png)

## Lists & Quotes

With these formatting options, you can structure your text using lists or quotes, making your messages clearer and easier to read. Lists help organize information into concise points, while quotes are useful for highlighting references, replies, or important statements. There are many different ways to create lists and quote text, allowing you to format your messages in a clear and well-structured manner.

- **Bullet lists:**
  - `- Item 1`
  * `* Item 2`
- **Numbered lists:**
  - `1. First item`
  - `2. Second item`
- **Quotes:**
  - `> Single-line quote`
  - ```
    >>> Multi-line quote
    Ah yes multiple lines
    ```

![A screenshot showing examples of bullet lists, numbered lists, and quotes](@site/docs/assets/discord-formatting/en/types1.png)

## Links & Code

With these formatting options, you can change the behavior and appearance of a message. They allow you to control how a message looks and how it is perceived, helping you emphasize actions, highlight important content, and improve overall readability.

- **Masked links:** `[Google](https://www.google.com)`
- **Inline code:** `` `command` ``
- **Code block:**
  ````
  ```js
  console.log("Code block")
  ```‎
  ````

When using code blocks, it is possible to specify the programming language used for syntax highlighting. In this code block, we use JavaScript (hence the `js` in the first line). You can also specify other programming languages by simply replacing `js` with the desired language (e.g. `py` for Python, `html` for HyperText Markup Language, etc.).

![A screenshot showing examples of masked links, inline code, and code blocks](@site/docs/assets/discord-formatting/en/types2.png)

## Timestamps

Dynamic timestamps in Discord allow you to display times and dates that automatically adapt to the user's time zone, making messages more informative and context-aware. These timestamps are especially useful for events, deadlines, reminders, or any message where the timing needs to be clear for users across different regions. By using dynamic timestamps, you can improve clarity and engagement in your Discord server.

Timestamps use **UNIX time**, which is a system that counts the number of seconds that have elapsed since **January 1, 1970 at 00:00:00 UTC** (also known as the Unix epoch). UNIX time is widely used in programming, databases, APIs, and server logs because it provides a simple, consistent, and timezone-independent way to represent points in time.

### Examples of Discord Timestamp Formatting:

- `<t:1737835851:t>` → Time (short format)
- `<t:1737835851:D>` → Date (long format)
- `<t:1737835851:R>` → Relative time (e.g., "5 minutes ago")

You can customize and generate timestamps exactly how you want using the [Discord Timestamp Generator](https://scnx.app/user/tools?page=timestamp-generator).

![A screenshot showing examples of different timestamp formats](@site/docs/assets/discord-formatting/en/types3.png)
