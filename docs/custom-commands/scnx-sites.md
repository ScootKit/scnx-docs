---
sidebar_position: 5.8
title: "Sites in flows: form submissions and site posts"
description: "Use SCNX Sites in a flow: turn a form submission into a Discord message, create and schedule site posts from a command, and open or close forms."
sidebar_label: "Sites"
---

# Sites in flows

:::note Needs the beta version of your bot
Steps and triggers for SCNX services aren't part of the stable bot version yet. Switch your bot to the [public beta](/docs/scnx/guilds/bots#beta) to use them.
:::

Flows can work with your [SCNX Sites](/docs/sites/intro) website: react to what visitors send in, publish posts and control your forms, all from the commands and automations you already build.

## What you can build {#use-cases}

- **Form submissions in Discord.** When a visitor submits a [form](/docs/sites/forms) on your website, post the answers in a team channel, open a ticket or thank the sender. Use the built-in notification of the form when a plain message is enough, and a flow when you want to decide what happens with the answers.
- **Posts from a command.** Let a moderator run a slash command that creates a blog post, for example for a weekly summary or an announcement.
- **Posts on a schedule.** Create a post every week, or prepare a post for a later date.
- **Open and close forms.** Open the application form on a schedule, or close it with a command when you have enough answers.
- **React to publishing.** When a post goes live, post a link, give a role or log it.

## Posts: draft, published or scheduled {#posts}

**Create a site post** saves the post as a draft by default, so you can look at it in the dashboard first. Turn on **Publish** to make it public at once, which behaves like publishing in the dashboard, including the Discord announcement your site is set up to send. Add **Publish at** (a time in the future, only together with **Publish**) to schedule it. The text of a post is Markdown. **Update a site post** changes only the fields you give, and **Unpublish a site post** takes a live post back to a draft.

A flow can create at most 20 posts per hour per server and 10 per hour per flow. The content check of your website can refuse a post. In that case a draft stays and its ID is named in the error.

## Form answers are text from visitors {#answers}

The answers of a form are written by visitors and can be wrong or hostile. Do not use an answer directly as a member, role or ID. Look the value up first or pick a fixed value. Answers stay in the storage of your website only for the retention time of your site (90 days by default). What your flow copies elsewhere is not deleted with them.

## You decide what flows may do {#permissions}

A flow can only act on your website after you allow it. In your server's dashboard, open **Sites** > **Settings** and find the [**Custom bot flows**](/docs/sites/settings#bot-flows) card. **Allow custom bot flows** turns on everything, and under **Advanced** you can switch each permission separately: **Read website details**, **Read form answers**, **Write and publish posts** and **Open and close forms**. A step without its permission fails with a message that names the switch to turn on. See the [overview of SCNX services in flows](./scnx-services.md) for how this works across all products.

## Triggers and steps {#triggers-and-steps}

**Triggers**

| Trigger                                                                                          | Fires when                                                                                   |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| [Site form submitted](./reference/triggers/scnx-services/scnx-sites.md#sx-sites--form-submitted) | A visitor submits a form and the spam check of your website gave a clear verdict.            |
| [Site post published](./reference/triggers/scnx-services/scnx-sites.md#sx-sites--post-published) | A post goes live, from the dashboard, a flow or when the time of a scheduled post comes.     |
| [Site form closed](./reference/triggers/scnx-services/scnx-sites.md#sx-sites--form-closed)       | A form stops accepting answers because it reached its submission limit or someone closed it. |

**Steps**

| Step                                                                                              | What it does                                     |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [Create a site post](./reference/actions/scnx-services/scnx-sites.md#sx-sites--create-post)       | Creates a post as draft, published or scheduled. |
| [Update a site post](./reference/actions/scnx-services/scnx-sites.md#sx-sites--update-post)       | Changes the fields you give.                     |
| [Unpublish a site post](./reference/actions/scnx-services/scnx-sites.md#sx-sites--unpublish-post) | Takes a live post back to a draft.               |
| [Open a site form](./reference/actions/scnx-services/scnx-sites.md#sx-sites--open-form)           | Lets a form accept answers again.                |
| [Close a site form](./reference/actions/scnx-services/scnx-sites.md#sx-sites--close-form)         | Stops a form from accepting answers.             |
| [Get a form submission](./reference/actions/scnx-services/scnx-sites.md#sx-sites--get-submission) | Reads one submission of a form.                  |
| [List the site forms](./reference/actions/scnx-services/scnx-sites.md#sx-sites--list-forms)       | Lists the forms of your website, at most 25.     |

All inputs, outputs and error cases are in the generated reference: [triggers](./reference/triggers/scnx-services/scnx-sites.md) and [steps](./reference/actions/scnx-services/scnx-sites.md).

## Troubleshooting {#troubleshooting}

**A step fails and names a switch.**
That permission is off. Turn it on in **Sites** > **Settings** > **Custom bot flows** > **Advanced**.

**The steps or triggers don't show up.**
Your bot needs the [public beta](/docs/scnx/guilds/bots#beta), and custom bot flows must be available for your server.

**Creating a post fails because of the content check.**
The post stays as a draft. Open it in the dashboard, using the ID from the error, and change the text.

**A post can't be created anymore.**
There is an hourly limit per server and per flow. Wait and try again.
