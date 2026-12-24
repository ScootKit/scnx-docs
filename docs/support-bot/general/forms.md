---
sidebar_position: 4
title: "Support Bot forms: ticket questions, dropdowns, file upload"
description: Ask members questions before or during a Discord support ticket with forms, including text fields, dropdowns, checkboxes and file uploads.
sidebar_label: "Forms"
---

# Forms

## Features {#features}

- Set up forms to collect information from users.
- Customize the questions and the dialog appearance.
- Send a form into a ticket via a command with minimal effort.
- Optionally require form submission before users can continue in Modmail or the Ticket System.
- Lock ticket channels until the form has been submitted (Ticket System only).

## Setup {#setup}

- Visit the [Forms](https://scnx.app/glink?page=support-system/forms) page in your dashboard.
- [Configure](#main-configuration) the available options.
- Create a new form by clicking the "Create new form" button.
- [Configure](#manage-forms) the available options for the respective form.
- Create a new form question by clicking "Edit form" in the [configuration](#main-configuration) and then clicking "Add a field".
- [Configure](#manage-forms-questions) the available options for the respective form question.

## Commands {#commands}

<SlashCommandExplanation />

| Command                                                            | Description                                 |
| ------------------------------------------------------------------ | ------------------------------------------- |
| `/ticket form form:<FormName>`<br/>`/modmail form form:<FormName>` | Sends a form into the corresponding ticket. |

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                                                | Description                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dialog open button                                   | This text is shown on the button that opens the form dialog, which is attached to the message sent by the [`/ticket form`](#commands) command.                                                                                                                                                                                                                                                                  |
| Open dialog message (Modmail)                        | This message is sent when a user is asked to fill out a form in a Modmail ticket.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if Modmail is enabled._</blockquote></details></small>                                                                                                                                                                                          |
| Require form submission (Modmail)                    | If enabled, users cannot continue in Modmail until the form has been submitted.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if Modmail is enabled._</blockquote></details></small>                                                                                                                                                                                            |
| Ticket form message (Ticket System)                  | This message is sent in the ticket channel when a form is requested.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if the Ticket System is enabled._</blockquote></details></small>                                                                                                                                                                                             |
| Lock channel until form is submitted (Ticket System) | If enabled, the user cannot send messages in the ticket channel until the form has been submitted.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if the Ticket System is enabled._</blockquote></details></small>                                                                                                                                                               |
| Allow additional ticket members to submit forms      | If enabled, additional ticket members (not just the ticket owner) can submit forms in the ticket.<br/><small><details><summary>Requirement</summary><blockquote>_Only available if the Ticket System is enabled and "Allow additional ticket members" is enabled in the [Ticket System configuration](/docs/support-bot/ticket-system/configuration#additional-ticket-members)._</blockquote></details></small> |

### Manage forms {#manage-forms}

| Field                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Form name                 | This text is shown as the title of your form and in the form selection menu.                                                                                                                                                                                                                                                                                                                                                                     |
| Dialog                    | These questions are shown in the form. More information on configuring form questions can be found [here](#manage-forms-questions).                                                                                                                                                                                                                                                                                                              |
| Custom submission message | If set, this message is shown to the user after they submit the form. If not set, a default confirmation message is used.<br/><small><details><summary>Available placeholders</summary><blockquote>`%formName%` (form name), `%field1%` / `%field2%` / ... (field values), `%field1_name%` / `%field2_name%` / ... (field labels), `%userID%`, `%tag%`, `%username%`, `%avatarUrl%`, `%mention%` (ticket author).</blockquote></details></small> |

### Manage form questions {#manage-forms-questions}

| Field                   | Description                                                                         |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Label                   | This text is shown as the title of your question.                                   |
| Field type              | What the member fills in, see [Question types](#question-types).                    |
| Placeholder             | This text is used as the placeholder in the input field.                            |
| Is this field required? | If enabled, the user must fill out this field.                                      |
| Minimum input length    | The minimum number of characters the user must enter to submit the dialog.          |
| Maximum input length    | The maximum number of characters the user is allowed to enter to submit the dialog. |

![The form editor with the question settings on the left and a preview of the bug report form on the right](@site/docs/assets/support-bot/form-editor-en.png)

## Which question types can a form have? {#question-types}

| Field type                                   | Use it for                                              | Limits                   |
| -------------------------------------------- | ------------------------------------------------------- | ------------------------ |
| Text input                                   | Short answers or longer descriptions                    |                          |
| Dropdown                                     | Picking from your own list, for example a product       | Up to 25 options         |
| Radio group                                  | Exactly one choice, shown directly in the form          | Up to 10 options         |
| Checkbox group                               | Several choices                                         | Up to 10 options         |
| Checkbox                                     | A single yes or no, for example "I have read the rules" | Cannot be made required  |
| User, role, channel or "user or role" select | Picking someone or something on your server             | See the note below       |
| File upload                                  | Screenshots, invoices or log files                      | Up to 10 files per field |
| Text display                                 | An explanation between your questions, no answer        |                          |

A form can have up to five fields, including text displays. This is a Discord limit. If you need more, send a second form into the ticket with `/ticket form` or `/modmail form`.

In a Modmail DM there is no server to pick from, so user, role and channel selects appear as a simple text field there.

## Example: a bug report form {#example}

1. On the [Forms](https://scnx.app/glink?page=support-system/forms) page, create a form called `Bug report`.
2. Add a **Dropdown** "Where does it happen?" with the options `Game`, `Website` and `Discord`, and make it required.
3. Add a **Text input** "What happened?" (long field, required).
4. Add a **File upload** "Screenshot" (not required).
5. Attach the form to your "Bug report" [ticket topic](/docs/support-bot/ticket-system/ticket-topics) and turn on **Require form-submission before open**, so members fill it in while opening the ticket.
6. Save and reload your bot.

## Why does the form not appear? {#form-not-appearing}

- **The topic does not ask for it:** A form is only shown when a ticket is opened if the topic has the form selected **and** **Require form-submission before open** turned on. Otherwise send it with `/ticket form` or `/modmail form`.
- **A field is missing:** A dropdown, radio group or checkbox group without options is left out, and so is everything after the fifth field.
- **Changes do not show up:** Save and reload your bot.
