---
sidebar_position: 6
title: Messages & Templates
description: Edit the AI FAQ loading reply, answer template and gatekeeper messages, and see which placeholders you can use.
---

# Messages and templates

You can edit the main AI FAQ messages in your dashboard. This page lists each one, where it appears, and which placeholders you can use inside it. A few short notices, such as the one for a rejected question or for used-up credits, are fixed texts.

## How defaults work {#defaults}

- Every message ships with a friendly default in your bot's language.
- Editing a message in the dashboard saves your custom wording.
- **Clearing a message** (emptying the field) makes the bot fall back to the default - so the bot keeps working in every supported language even if you've never touched it.
- Non-English translations are managed through our translation system. If you want to contribute or fix a translation, get in touch - changing translated wording from your own dashboard is fine, but don't expect the same wording to appear server-side in another language.

## Available placeholders {#placeholders}

You can drop any of these into a message and the bot will fill them in before sending:

| Placeholder   | What it becomes                                                                    |
| ------------- | ---------------------------------------------------------------------------------- |
| `%aiAnswer%`  | The AI-generated answer text. **Required** inside the two answer-wrapper messages. |
| `%username%`  | The member's username.                                                             |
| `%mention%`   | A clickable mention of the member.                                                 |
| `%tag%`       | The member's full Discord tag.                                                     |
| `%userID%`    | The member's Discord ID.                                                           |
| `%guildName%` | Your server's name.                                                                |

All the standard [global placeholders](/docs/support-bot/general/global-placeholders) (bot identity, timestamps, opening hours, etc.) are also supported.

## Channel auto-answer messages {#channel-templates}

These are used when the AI replies to a message in one of your selected channels - see [Channel auto-answer](/docs/support-bot/ai-faq/channel-mode).

- **Loading reply** - the placeholder sent in reply to the member's message while the AI thinks. Default: "Looking that up...". It's edited in place with the final answer when the AI is done.
- **Answer message template** - the wrapper around the AI's answer. **Must contain `%aiAnswer%`** - that's where the AI's actual answer is dropped in. The default is a friendly embed with a footer note explaining the answer was AI-generated.

### Modal labels (gatekeeper) {#modal-labels}

The text inside the question pop-up itself is editable too, separate from the templated messages above. These live alongside the rest of the gatekeeper settings.

- **Custom modal title** - the heading at the top of the pop-up. Up to 45 characters.
- **Custom question field label** - the label above the text box where the member types. Up to 45 characters.
- **Custom modal placeholder** - the grey hint text inside the text box. Up to 100 characters.

All three fall back to a localized default when left empty.

## Pre-ticket gatekeeper messages {#gate-templates}

These are used when the [pre-ticket gatekeeper](/docs/support-bot/ai-faq/pre-ticket-gatekeeper) is active.

- **Pre-modal welcome message** - sent right before the question pop-up appears. Empty by default. Use it to tell members "we'll try to answer with AI first" so the pop-up isn't surprising.
- **Gatekeeper answer template** - the wrapper around the AI's gatekeeper answer. **Must contain `%aiAnswer%`.** The "That solved it" and "I still need help" buttons are added below your wrapper automatically.
- **"That solved it" reply** - sent when the member clicks **That solved it**. Default is a friendly thank-you. No ticket gets opened.

The notices for a rejected question and for used-up credits cannot be edited. What happens when credits run out is set under [When credits run out](/docs/support-bot/ai-faq/credits-and-pricing#out-of-credits-behavior).

## Example customizations {#examples}

A tweak that comes up often, set in the message editor for the field named.

### Branded pre-modal welcome message

Shown together with the AI pop-up. Sets expectations and softens the experience.

> Hey %mention%! I'm the helper for **%guildName%**. Before I connect you with our staff, let me check our FAQ - I might be able to answer your question right away. (You can always reach a human if I don't get it right.)

## Editing the messages {#editing}

- Open the [**AI FAQ → Settings**](https://scnx.app/glink?page=support-system/ai-faq/settings) page in your dashboard.
- Each message sits inside the section it belongs to (channel auto-answer or pre-ticket gatekeeper).
- Each message uses the same rich editor as the rest of the Support Bot - embed colour, title, description, footer, image.
- The placeholders you can use are listed inside each editor's placeholder helper.

:::tip Keep the AI disclaimer
The default answer wrappers include a small "AI-generated answer. May be wrong." note. We recommend keeping an equivalent line in your custom wording so members don't mistake the AI's reply for a human one.
:::
