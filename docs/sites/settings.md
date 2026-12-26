---
sidebar_position: 8
title: "Sites settings page: general, sharing and legal"
description: The SCNX Sites Settings page, with general details, search and sharing, legal information, bot protection, maintenance mode, branding and deleting your site.
sidebar_label: "Settings"
---

# Settings {#settings}

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

You find **Settings** in the Sites menu in your server's dashboard, next to **Overview**, **Pages**, **Editor**, **Navigation**, **Blog**, **Forms** and **Domains**.

![The General card on the Settings page](@site/docs/assets/sites/en/settings.png)

**Settings** holds everything about your site that is not a page and not its look. It is split into cards, in this order: **General**, **Search & sharing**, **Legal information**, **Bot protection**, **Custom bot flows** (only on servers where this is available), **Maintenance mode**, **Branding** and **Danger zone**.

Each card has its own **Save** button, so nothing changes until you save that card. Everyone with access to the site can open this page. Changing a card needs the **Edit & publish website** permission, and deleting the site needs **Domains, rollback & delete** (or **Website Administrator**). See [Who can edit a site](/docs/sites/intro#permissions). If your server has lost its Sites access, only **Legal information** and the **Danger zone** still work. See [If your server loses access](/docs/sites/intro#access-lost).

:::note Some settings need a publish
**General** and **Search & sharing** are part of your site's draft. After you save them, your changes reach visitors with your next [publish](/docs/sites/publishing#publish). Everything else on this page, including the share card switch, takes effect as soon as you save. See [what needs a publish and what is live](/docs/sites/publishing#snapshot) for the full list.
:::

## General {#general}

- **Site name**: the name of your site, used in the browser tab and in link previews.
- **Description**: a short summary of your community, used for search engines and link previews.
- **Language**: the language of your site's built-in text, like buttons and labels. You can pick **English** or **Deutsch**. Your own content stays exactly as you wrote it.
- **Favicon**: the small icon in the browser tab. Pick an image from your server's image library. If you do not set one, your site uses your Discord server's icon.

## Search & sharing {#sharing}

This card controls how your site looks in search results and when someone shares a link to it, for example on Discord or Twitter/X.

- **Share title**: the title in link previews. If you set one, it is used for every page. Leave it empty and each page uses its own page title. Blog posts always use their own title.
- **Share description**: the text under the title. Leave it empty and your site's **Description** is used.
- **Share image**: the preview image. Pick one from your server's image library.
- **Enable site search**: adds a search box to your navbar and blog and a `/search` page, so visitors can search your published pages and posts. It is on for new sites and off for sites that existed before. It cannot be turned on while a page or redirect uses `/search`. See [Site search](/docs/sites/search).

Below these fields is a switch for the **generated share card**. When it is on and you have not set a **Share image**, we create a preview image for you: a wide card with your site name, description and server icon, in your theme's colours and heading font. It updates by itself when any of those change, so you never have to remake it.

If you turn the switch off, shared links use your **Share image** if you set one, and otherwise your server's icon. This switch is live and does not need a publish.

### Found by search engines {#search-engines}

You don't need to set anything up for search engines like Google. Once your site is published, it automatically has:

- a **sitemap** at `/sitemap.xml`: a list of all your pages and published blog posts that search engines read to find them. Your pages appear in it in the order you set on the [Pages](/docs/sites/pages-and-navigation#pages) screen.
- a **robots.txt** at `/robots.txt`: a short file that tells search engines what they may look at. It allows your whole published site.

Your drafts stay out of search results. [Preview links](/docs/sites/publishing#preview) are marked so search engines don't list them, and a site that is not published yet or is in maintenance mode asks search engines to stay away.

## Legal information and Bot protection {#legal}

**Legal information** is where you link your privacy policy, your imprint and a contact for data questions. **Bot protection** lets you choose the spam check on your forms: **Simple check in the browser**, **Invisible check** or **Visible puzzle**, see [the comparison](/docs/sites/forms#captcha). Both matter most once your site has a form, so they are explained on the [Forms](/docs/sites/forms) page. Both take effect right away.

The **Imprint** field is for a link to your imprint, a page that says who runs the website and how to reach them. It has to be a full link that starts with `https://`, and it shows up in your site's footer next to your privacy policy. We don't write it for you. See [Content rules & legal](/docs/sites/content-and-legal#imprint-and-privacy) for official starting points.

## Can my bot use my website? {#bot-flows}

The **Custom bot flows** card lets flows built in your custom bot editor work with your website, for example react to form answers, write posts or open and close forms. **Allow custom bot flows** turns everything on. Under **Advanced** you can switch each part separately:

| Switch                      | What a flow may do                                                                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Read website details**    | List your forms and react when a post goes live or a form closes                                                                                        |
| **Read form answers**       | React to form submissions and read what visitors wrote. Answers can contain personal data, and copies a flow makes are kept beyond your retention time. |
| **Write and publish posts** | Create, change and unpublish blog posts, also on a schedule. Published posts are public.                                                                |
| **Open and close forms**    | Open and close your forms                                                                                                                               |

See [Custom Commands flows for your website](/docs/custom-commands/scnx-sites).

## Maintenance mode and Danger zone {#maintenance-and-delete}

**Maintenance mode** temporarily replaces your whole site with a short notice. **Danger zone** is where you delete your site. Both are explained on [Publishing & going live](/docs/sites/publishing).

## Branding {#branding}

The **Branding** card tells you whether your footer shows the small SCNX line, the SCNX logo with the words "This site runs on SCNX". It reads **SCNX line shown** or **SCNX line hidden**. There is nothing to set here: it follows your server's plan automatically. Our Professional plan and our Enterprise plan hide the line. A plan change reaches your site within a few minutes, without a publish.

The **Report abuse** button stays in your footer on every plan. See [Branding](/docs/sites/intro#branding).

## Troubleshooting {#troubleshooting}

**I changed the site name or share image, but visitors still see the old one.**
**General** and **Search & sharing** are part of your draft. Publish your site. Services like Discord may also keep an old link preview for a while.

**I can't save a card.**
You need the **Edit & publish website** permission. While your site is taken offline by SCNX, or without Sites access, most cards are locked.

**"Enable site search" can't be turned on.**
A page or redirect uses `/search`. Change or remove it first.

**The Custom bot flows card is missing.**
It only shows on servers where custom bot flows with websites are available.
