---
sidebar_position: 11
title: Publishing & going live
description: "How a draft goes live on SCNX Sites: the publish popover, what needs a publish, previews, version history and rollback, maintenance mode and deleting a site."
---

# Publishing & going live

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

Your site has two states: the **draft** you edit, and the **live** version visitors see. This page explains how one becomes the other, and which parts of your site update the moment you change them.

## What is the difference between draft and published? {#draft-vs-published}

Everything you change in the editor, on the **Pages** and **Navigation** pages, and in some of the **Settings** cards goes into your **draft**. The draft is private: only people with access to the site can see it. Visitors keep seeing the last version you published.

Until you publish for the first time, your site is a draft and is not public at all. Its address shows nothing yet, and [Analytics](/docs/sites/analytics) does not count any views.

## How do I publish my website? {#publish}

![The publish popover listing the changed pages and site settings](@site/docs/assets/sites/en/publish-popover.png)

You publish from the editor. Click **Publish** in the top bar to open the publish popover. You need edit access to the site for this. Opening the popover first saves anything still pending, then it shows you what will go live:

- a list of the pages that changed since your last publish, marked **New**, **Changed** or **Removed**,
- a **Site settings** row if your site-wide settings changed (for example your design, menu, footer, site name or share image).

Check the list, then click **Publish** at the bottom of the popover. There is no second "are you sure?" step: the popover is the confirmation. The one exception is the [legal reminder](#legal-reminder) below, which only shows up when your site has no legal details at all.

A few more things you may see in the popover:

- **Last published on** with the date, and an **Open live site** link once your site is live.
- If nothing changed, the button in the top bar reads **Published**, the popover says **Everything is published.** and there is nothing to do.
- Pages can show up as **Changed** without you editing their text, for example after a design or platform update, or when you move pages around. That is normal.
- If some blocks still need details, the popover tells you how many. Fill them in first. The blocks that need attention are marked in the editor.
- If some of your last edits could not be saved, the popover warns you that your last saved draft goes live and the open changes stay in the editor.
- If your site has a form but no privacy policy linked, a note with a link to fix it shows above the button. It does not stop you from publishing. See [Forms](/docs/sites/forms#privacy) for more on this.
- If the page you are working on was changed somewhere else, the popover asks you to pick a version first. See [When a page was changed somewhere else](#conflicts).
- If your imprint or privacy policy points to a ScootKit or SCNX page, publishing stops with a message that says which field to fix. Use your own pages there. The message has an **Open Legal information** link.

### The legal reminder {#legal-reminder}

If your site has neither an imprint nor a privacy policy linked, clicking **Publish** shows one more step before your site goes live. It says **No legal details yet** and explains that, depending on where you and your visitors are, you may need to provide them. We don't write these texts for you, so please check the rules that apply to you.

You have these choices:

- **Add legal details** opens the **Legal information** card in your settings.
- **Back** returns to the list of changes.
- **Publish anyway** publishes your site. The reminder never blocks you.
- **Don't remind me again for this site** stops the reminder from showing up. It is remembered in this browser only, and only once the publish went through.

If you add an imprint or a privacy policy, the reminder goes away on its own. See [Content rules & legal](/docs/sites/content-and-legal#imprint-and-privacy) for what to think about.

## When a page was changed somewhere else {#conflicts}

Your pages save on their own as you edit. If someone else saves the same page while you are working on it, for example a teammate or you in another tab, we pause saving so we don't overwrite their version. The save chip in the top bar shows **Conflict**, and a **Save conflict** window opens:

- **Load the newest version** drops your changes to this page and loads the version saved elsewhere.
- **Overwrite with my version** replaces the other changes with yours.

![The Save conflict window with the buttons Load the newest version and Overwrite with my version](@site/docs/assets/sites/en/save-conflict.png)

Your edits stay safe in the editor until you choose. You can open the window again with **Choose what to do** in the save chip. While the conflict is open, the publish popover asks you to choose a version first. Blog posts have the same protection, see [Save conflicts](/docs/sites/blog#conflicts) on the blog page.

## What needs a publish and what is live {#snapshot}

When you publish, your site is **snapshotted**: the exact pages, blocks, text, design and site-wide settings at that moment are frozen and served as your live site. Editing the draft afterwards does not touch the live version until you publish again. This keeps your live site stable while you work on the next version.

Some things, though, are deliberately **live**. They reach visitors as soon as you save them, without a publish:

| Needs a publish                                                                                                               | Live (updates right away)                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Pages, blocks and their text                                                                                                  | [Blog posts](/docs/sites/blog) (each post goes live when you publish the post itself, or at its scheduled time) |
| The **Form** block on a page, including its button, button style and thank-you text                                           | Your blog's authors, categories, tags and display settings on the **Blog** page                                 |
| Design, theme and effects, including button color, button font, button shape and link color                                   | [Forms](/docs/sites/forms) and their answers, **Bot protection** and **Legal information**                      |
| The navigation menu and its layout, the footer and footer text                                                                | [Events](/docs/sites/events)                                                                                    |
| [Page layout](/docs/sites/small-features#link-in-bio) settings                                                                | [Redirects](/docs/sites/small-features#redirects)                                                               |
| Site name, description, language and favicon                                                                                  | [The announcement bar](/docs/sites/small-features#announcement-bar)                                             |
| Share title, share description and share image                                                                                | [Maintenance mode](#maintenance)                                                                                |
| [Integrations](/docs/sites/embeds-and-integrations#site-integrations) and **Ask visitors before loading third-party content** | The [generated share card](/docs/sites/settings#sharing) switch                                                 |
|                                                                                                                               | Your [address ending and custom domains](/docs/sites/custom-domains)                                            |
|                                                                                                                               | The "This site runs on SCNX" [line](/docs/sites/settings#branding), which follows your server's plan            |

The idea is simple: what your pages look like stays under your control and only changes when you publish. News, forms, events, quick notices and your addresses are things you expect to be immediate.

This includes the site-wide button and link settings in your design: **Button shape**, **Button color**, **Button font** and **Link color**. They reach visitors with your next publish, like the rest of your design. A single button with its own style, color or font, like the submit button of a form, is part of its page and needs a publish too.

:::tip Settings and the publish button
The **General** and **Search & sharing** cards on the **Settings** page have their own **Save** button, but saving there only updates your draft. Your new site name, description, language, favicon or share texts reach visitors with your next publish, and the publish popover lists them as **Site settings**. The share card switch in the same card is the exception: it is live.
:::

## Preview before you publish {#preview}

Click **Preview** in the editor's top bar to open your current draft in a new tab, exactly as visitors would see it once you publish. It opens through a private preview link, so it works before your site is public and while [maintenance mode](#maintenance) is on.

To share the draft with a teammate, open the publish popover and click **Copy preview link**. Anyone with that link can see your draft, so only share it with people you trust.

If a preview link ended up somewhere it should not be, click **Reset link** in the publish popover. This creates a new preview link and stops every link you shared before from working. Resetting needs admin access.

## Can I go back to an earlier version? {#versions}

Every time you publish, that version is kept. Open the publish popover and expand **Version history** to see your published versions by date. The current live version is marked **Live**. People with view-only access see a **Version history** button in place of **Publish**, so they can look at the history too.

If a publish introduced a problem, click **Roll back** on an earlier version and confirm. That version becomes your live site again right away. Rolling back needs admin access.

Rolling back only changes what visitors see. Your draft stays as it is, so pages you deleted are not restored into it, so your next publish makes the draft live again. Your last ten versions are kept, so you always have a way back to a known-good state.

## Maintenance mode {#maintenance}

Maintenance mode temporarily replaces your whole site with a short notice, without unpublishing anything. Use it while you are making bigger changes.

Open **Settings** in the Sites menu and find the **Maintenance mode** card:

- Turn on **Enable maintenance mode**.
- Write the **Maintenance message** visitors should see.
- Click **Save**.

Maintenance mode is live: it takes effect as soon as you save, with no publish needed. While it is on:

- visitors only see your maintenance notice, on every page,
- the [announcement bar](/docs/sites/small-features#announcement-bar) is not shown,
- your blog, events and redirects are not reachable, and forms do not accept answers,
- your [preview](#preview) still shows the full site, so you can keep checking your work.

Turn it off and save again to bring your site back exactly as it was. Your message is kept for the next time.

## Deleting a site {#delete}

You find this at the bottom of the **Settings** page, in the **Danger zone** card. Deleting a site needs admin access.

Click **Delete site**, then type your site's address to confirm. Deleting is permanent and removes everything: all your pages, custom domains and published versions, your redirects, your blog posts, your visit statistics, and every form together with all the answers people sent you. None of it can be brought back.

## Troubleshooting {#troubleshooting}

**Visitors don't see my change.**
Check the [table above](#snapshot). Most changes need a publish. Open the publish popover and click **Publish**.

**The button says Published, but I expected changes.**
The popover lists what changed. If your change isn't there, check the save chip in the editor: it may not be saved yet.

**Publishing is blocked.**
Fill in blocks marked as needing details, or fix a legal link that points to a ScootKit or SCNX page.

**I want to undo a publish.**
Roll back to an earlier version under [Version history](#versions). It needs admin access.
