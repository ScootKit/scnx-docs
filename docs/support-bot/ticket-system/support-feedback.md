---
sidebar_position: 6
title: "Ticket System support feedback: setup and fields"
description: Collect star ratings and custom feedback from users after support tickets are closed  - with optional anonymization.
sidebar_label: "Support Feedback"
---

# Support Feedback

## Features {#features}

- Give your members the option to rate their support experience.
- Send responses to a channel so team members can view feedback.
- Create your own questions and customize the messages.
- Anonymize feedback to offer a more private feedback option.

## Setup {#setup}

- Visit the [Support Feedback](https://scnx.app/glink?page=support-system/ticket-system/support-feedback) page in your dashboard.
- <a href="#main-configuration">Configure</a> the available options.
- Create a new feedback question by clicking "Edit feedback-questions" in the <a href="#main-configuration">main configuration</a> and then clicking "Add field".
- <a href="#manage-feedback-questions">Configure</a> the available options for the respective feedback question.

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                           | Description                                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Enable Support-Feedback         | Asks members for a rating after their ticket is closed. The bot sends the request as a direct message. |
| Feedback-Message                | The direct message with the rating menu (1 to 5 stars).                                                |
| Submitted-Message               | Replaces the feedback message after the member rated.                                                  |
| Edit feedback-questions         | Questions asked in the dialog before the rating is submitted. A Discord dialog holds up to 5 fields.   |
| Anonymize Feedback              | The bot does not save who rated, and posts responses to your channel in packs of ten.                  |
| Send responses to channel       | Posts responses to a channel.                                                                          |
| Channel to send responses into  | Only shown if sending is on.                                                                           |
| Customize notification message? | Use your own message instead of the generated one.                                                     |
| Feedback notification message   | Your own message for new ratings.                                                                      |

### Manage feedback questions {#manage-feedback-questions}

| Field                   | Description                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| Label                   | This text is shown as the title of your question.                                                    |
| Field type              | Depending on the selection, the user gets a small or large field (allows line breaks) to enter text. |
| Placeholder             | This text is used as the placeholder in the input field.                                             |
| Is this field required? | If enabled, the user must fill out this field.                                                       |
| Minimum input length    | The minimum number of characters the user must enter to submit the dialog.                           |
| Maximum input length    | The maximum number of characters the user is allowed to enter to submit the dialog.                  |

## View ratings {#view-ratings}

You can find all ratings on the [Feedback](/docs/support-bot/general/feedback) page in your dashboard.

## Common problems {#common-problems}

- **A member got no rating request:** Their direct messages from server members are probably closed, or the ticket was closed silently.
- **Nothing shows up in the channel:** With anonymized feedback, responses are posted only once ten have been collected. Also check that the bot can write in the channel.
