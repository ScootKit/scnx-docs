---
sidebar_position: 6
title: "Modmail support feedback: ratings and questions"
description: Collect star ratings and custom feedback from users after Modmail tickets are closed  - with optional anonymization.
sidebar_label: "Support Feedback"
---

# Support Feedback

## Features {#features}

- Give your members the option to rate their support experience.
- Send responses to a channel so team members can view feedback.
- Create your own questions and customize the messages.
- Anonymize feedback to offer a more private feedback option.

## Setup {#setup}

- Visit the [Support Feedback](https://scnx.app/glink?page=support-system/modmail/support-feedback) page in your dashboard.
- <a href="#main-configuration">Configure</a> the available options.
- Create a new feedback question by clicking "Edit questions" in the <a href="#main-configuration">main configuration</a> and then clicking "Add field".
- <a href="#manage-feedback-questions">Configure</a> the available options for the respective feedback question.

## Configuration {#configuration}

### Main configuration {#main-configuration}

| Field                           | Description                                                                                                                                                                                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enable support feedback         | Enables or disables the feature for your modmail system.                                                                                                                                                                                                   |
| Feedback message                | This message will be sent to the user after their modmail thread is closed.                                                                                                                                                                                |
| Submitted message               | This message is edited from the feedback message after the user has submitted their rating.                                                                                                                                                                |
| Edit feedback questions         | These questions are shown in the rating dialog.<br/><small><details><summary>Note</summary><blockquote>_More information on configuring feedback questions can be found [here](#manage-feedback-questions)._</blockquote></details></small>                |
| Anonymize feedback              | If enabled, your bot will not link ratings to user IDs.                                                                                                                                                                                                    |
| Send answers to a channel       | If enabled, ratings are sent to a channel. You can always find all ratings on the [Feedback](/docs/support-bot/general/feedback) page.                                                                                                                     |
| Channel to send answers to      | <br/><small><details><summary>Prerequisite</summary><blockquote>_Only available if "Send answers to a channel" is enabled._</blockquote></details></small>Your bot will send submitted ratings to this channel.                                            |
| Customize notification message? | <br/><small><details><summary>Prerequisite</summary><blockquote>_Only available if "Send answers to a channel" is enabled._</blockquote></details></small>If enabled, you can customize the notification message for new ratings.                          |
| Feedback notification message   | <br/><small><details><summary>Prerequisite</summary><blockquote>_Only available if "Send answers to a channel" and "Customize notification message?" are enabled._</blockquote></details></small>This message will be sent when a new rating is submitted. |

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
