---
sidebar_position: 1
title: "SCNX Sites: templates, access and branding"
description: Build your Discord community its own website - a public home page with your own address on scnx.site, no code required.
sidebar_label: "SCNX Sites"
---

# SCNX Sites

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

SCNX Sites turns your Discord community into a real website. You get a public home page with your own address, built from ready-made blocks in a visual editor. There is no code to write and nothing to host yourself.

A site is a great landing page for new members, and a home base for the members you already have. Add a join button, show off your team, list your rules, collect applications with a form and post news.

## What you can build {#what-you-can-build}

![A published demo site with an announcement bar and an open dropdown menu](@site/docs/assets/sites/en/public-site.png)

- A **landing page** that welcomes new members and links straight to your Discord.
- A **rules page**, an **about page** and a **team page**, all with a shared menu and footer.
- **Forms** for staff applications, event sign-ups or contact requests, with the answers collected in your dashboard.
- A **blog** for announcements and updates, with its own `/blog` page and an RSS feed.
- A compact **link-in-bio** page for creators.

## How it works {#how-it-works}

You build your pages in the **editor**, a full-screen workspace inside the SCNX dashboard. Pages are made of blocks, a theme styles the whole site, and you click **Publish** when you are ready to go live. Until you publish, your changes stay a private draft.

Every site has a free address that ends in `scnx.site`, for example `my-community.scnx.site`. You can also [connect your own domain](/docs/sites/custom-domains) later.

You can work on your site yourself, or describe what you want to your AI assistant and let it prepare the changes as a draft. See [Sites in the MCP Connector](/docs/custom-commands/mcp#sites).

## What can't Sites do? {#limitations}

Common things people expect that Sites doesn't offer today:

- **No own code.** You can't add scripts or CSS. Finished HTML without scripts works in the [Custom HTML block](/docs/sites/embeds-and-integrations#custom-html).
- **No visitor accounts.** Visitors can't log in, and there are no members-only pages.
- **No email notifications for form answers.** Read them in the dashboard or send them to a [Discord webhook](/docs/sites/forms).
- **No file uploads** from visitors in forms.
- **No comments** on blog posts.
- **No shop or payments.** You can't sell on the site itself. Link to an external shop instead.
- **No video hosting.** [Embed](/docs/sites/embeds-and-integrations#embed-block) videos from a video site.
- **Built-in text in English or German only.** Your own content can be in any language.
- **One site per server**, and the home page is always the page at `/`.
- **Scheduling only for blog posts**, not for pages.

## Who can use Sites {#access}

Sites is part of early access, which comes with our [membership](https://membership.scootkit.com). A server has Sites when its owner or one of its trusted admins has early access. Servers that already got Sites during the beta keep it.

The **Sites** entry shows in the sidebar of every server, for owners, co-owners and trusted admins who have a Websites permission. On a server without Sites, it opens a page that explains what Sites is and links to the membership page. If you see **Notify me about Sites** there, you can click it to get an email when Sites opens up for more servers. We send a confirmation email to your account address first, and you only get emails once you confirm it.

![The Sites page of a server without Sites, with a button to see memberships and a Notify me about Sites button.](@site/docs/assets/sites/en/upsell.png)

Once Sites is on for your server, a short note at the top of the Sites screens (outside the editor) reminds you that it is in beta. Its **Send feedback** link opens our feedback page, where you can tell us what works, what doesn't and what you are missing.

### If your server loses access {#access-lost}

If early access ends and your server no longer has Sites, your site stays online and visitors can still see it. In the dashboard, a notice says **Sites is no longer included for this server**, and your site switches to a manage-only mode. You can still:

- look through your site in the dashboard,
- update your legal information,
- remove custom domains,
- unpublish blog posts,
- delete the site.

You can't create a site, edit pages, change settings, publish or connect domains, and your AI assistant can't change your site either. The buttons that would do that are locked. To edit and publish again, get a membership that includes Sites. The notice links straight to it.

![The Sites overview with the notice that Sites is no longer included for this server and an Open editor (view only) button.](@site/docs/assets/sites/en/manage-only.png)

### If we can't check your access {#access-unavailable}

Sometimes we can't check right now whether your server has Sites, for example because our membership service is not answering. The Sites pages then show **We couldn't check your Sites access right now**. Looking around still works, but changes are paused. Nothing was lost. Click **Try again**, or come back in a minute.

## Create your site {#create}

Open **Sites** in your server's sidebar in the [SCNX dashboard](https://scnx.app) and click **Create your site**. You need the **Edit & publish website** permission to do this (see [Who can edit a site](#permissions)). The wizard has four short steps:

1. **Name & address.** Give your site a name (you can change it later in the settings) and pick its address. We suggest an address based on the name until you type your own. The address has to be 3 to 63 letters, numbers and dashes, and it has to start and end with a letter or number. A few words are reserved, and the wizard tells you right away if you picked one. If someone else already uses the address, you find out when you click **Create site**, and the wizard sends you back to this step to pick another one. When more than one **Address ending** is offered, you also choose it here.
2. **Template.** Start from a ready-made template, or from a **Blank** page and build it your way. See [Templates](#templates) below.
3. **Language.** Pick the language your site's built-in text (buttons and labels) should use: English or German. You can still write your own content in any language.
4. **Confirm.** Review the summary, tick **I have read and agree to the Supplemental SCNX Sites Terms.** ([read them here](https://scootk.it/scnx-sites-terms)), and click **Create site**. Your agreement is saved with this site, so you agree again for each site you create.

We create your site as a **draft** and take you straight into the editor, so you can work on it before it goes live. Nothing is public until you publish.

:::note If the template could not be set up
Your site is created first, and the template is filled in right after. In rare cases the second part fails, for example when our automatic content review is unavailable for a moment. Your site still exists. Click **Try again** to set up the template again, or **Open my site anyway** and build it in the editor.
:::

### Templates {#templates}

![The template step of the create wizard with the Gaming community template selected](@site/docs/assets/sites/en/wizard-template.png)

Templates give you a themed starting point instead of an empty page. Each one comes with its own theme, real blocks and a menu that already links its pages:

| Template         | What you get                                                                         |
| ---------------- | ------------------------------------------------------------------------------------ |
| Gaming community | A landing page with game nights, your latest posts and an FAQ, plus a rules page.    |
| Esports team     | A landing page for the team, plus a page with the roster and the weekly schedule.    |
| Link in bio      | One compact page for creators: a short intro, your links and what you make.          |
| Roleplay server  | A landing page for the server, plus a world page with the factions and how you play. |
| Community        | A friendly landing page, plus an about page with your story and your house rules.    |
| Blank            | An empty page. You add every section yourself.                                       |

The text a template adds is placeholder text written in your site's language. Click any of it on the page to rewrite it in your own words. The **Link in bio** page has no menu or footer, so it is a single page on purpose.

## Your Sites section {#workspace}

Once your site exists, the **Sites** section in your server's sidebar has one entry for each part of it:

| Entry      | What you do there                                                                                                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview   | See your address, whether the site is published, and when you last published. Open the editor or your analytics from here.                                                              |
| Pages      | Add, sort, reorder and delete pages and set their address and layout. See [Pages](/docs/sites/pages-and-navigation#pages).                                                                                      |
| Editor     | The full-screen workspace for page content, design, the footer and publishing. See [The editor workspace](/docs/sites/editor).                                                          |
| Navigation | Build the menu at the top of your site. See [Navigation](/docs/sites/pages-and-navigation#navigation).                                                                                                |
| Blog       | Write and publish posts. See [Blog & announcements](/docs/sites/blog).                                                                                                                  |
| Forms      | Build forms and read the answers. See [Forms](/docs/sites/forms).                                                                                                                       |
| Domains    | Your site's address, custom domains and redirects. See [Custom domains](/docs/sites/custom-domains).                                                                                    |
| Settings   | The site name, description and language, search and sharing, legal information, bot protection, maintenance mode, branding and deleting the site. See [Settings](/docs/sites/settings). |
| Analytics  | Page views for your site. See [Analytics](/docs/sites/analytics).                                                                                                                       |

At the bottom of the section, **More information in our Docs** links back to these docs. Entries you have no access to are not shown (see [Who can edit a site](#permissions)).

### The overview {#overview}

The overview card shows your site's address, its status (**Draft**, **Published** or **Disabled**) and the date you last published. **Open editor** takes you into the workspace. If you can only look around, the button reads **Open editor (view only)**.

![The Sites overview with the site address, status and the Before you go live list](@site/docs/assets/sites/en/overview.png)

Below the card, a **Before you go live** list points out anything worth fixing, each with a link to the right place:

- your site is not published yet,
- you have not added a privacy contact or privacy policy yet,
- your menu is empty,
- maintenance mode is on.

If you can use the AI assistant for this server, a card below the list links to the [AI assistant](/docs/custom-commands/mcp#sites) page.

## Who can edit a site {#permissions}

Server owners and co-owners always have full access. Everyone else gets access through the **Websites** permissions that an owner gives them in [Trusted Admins](/docs/scnx/guilds/trusted-admins#permissions):

- **Website Administrator** can do everything, including custom domains, rolling back and deleting the site.
- **Edit & publish website** can build and edit pages, change the design and the footer, build the navigation, write blog posts, manage forms and redirects, change the site settings and publish. They can do the same through the [AI assistant](/docs/custom-commands/mcp#sites). The Navigation, Blog and Forms entries only show up with this permission.
- **Write blog posts** is for people who only post news. They get the **Blog** entry and can write, edit, publish and delete posts and manage authors, categories and tags. They can't change pages, the design, settings or domains, and they don't see Navigation or Forms. See [Blog & announcements](/docs/sites/blog).
- **Domains, rollback & delete** can connect and remove custom domains, roll back to an earlier version, reset the preview link and delete the whole site. It does not include editing, so give it on top of **Edit & publish website** when someone needs both. Deleting forms and their answers needs both.

Anyone with at least one of these can look around. They can open the Overview, Pages, Domains, Settings and Analytics, open the editor in a read-only **View only** mode and read the version history. They just can't change anything.

Other pages in these docs use short names for these. **View access** means any Websites permission, **edit access** means **Edit & publish website** (or **Website Administrator**), and **admin access** means **Domains, rollback & delete** (or **Website Administrator**).

If you can't do something, you probably need another permission. Ask the server owner or a co-owner.

## Branding {#branding}

At the very bottom of every page, under your own footer, your site shows a small SCNX bar. It holds:

- the SCNX logo with the words "This site runs on SCNX",
- a **Report abuse** button. It opens a short dialog that explains what a report does and links to the report form, so visitors can tell us about content that breaks the rules. See [Content rules & legal](/docs/sites/content-and-legal) for what happens with a report.

If you have linked your own privacy policy or imprint under [**Settings** > **Legal information**](/docs/sites/settings#legal), they appear in this bar too.

The **Report abuse** button is on every site, on every plan. On our Professional plan and our Enterprise plan, the logo and the "This site runs on SCNX" note are hidden, so your footer carries no SCNX branding. The button stays.

This follows your server's plan automatically, so there is nothing to set and nothing to republish. A plan change reaches your site within a few minutes. You can check what your site currently shows under [**Settings** > **Branding**](/docs/sites/settings#branding).

## Troubleshooting {#troubleshooting}

**I don't see Sites, or it shows "Sites is part of early access".**
Your server has no access. The owner or a trusted admin needs early access through our [membership](https://membership.scootkit.com), see [Who can use Sites](#access). If you just got it, reload the dashboard.

**"Sites is no longer included for this server".**
Early access ended. Your site stays online, see [If your server loses access](#access-lost).

**I can't create a site or edit it, or a menu entry is missing.**
You probably need another permission, see [Who can edit a site](#permissions).

**The wizard says the address is taken or reserved.**
Pick another address. You can use your own [custom domain](/docs/sites/custom-domains) later.

## Next steps {#next-steps}

- [The editor workspace](/docs/sites/editor) - blocks, text, design, autosave and publishing.
- [Pages and navigation menu](/docs/sites/pages-and-navigation) - add and sort pages, build your menu.
- [Videos, maps and other services](/docs/sites/embeds-and-integrations) - embeds, review widget, statistics and custom HTML.
- [Custom domains](/docs/sites/custom-domains) - connect your own domain.
- [Forms](/docs/sites/forms) - collect applications and contact requests.
- [Blog & announcements](/docs/sites/blog) - post news with its own page and RSS feed.
- [Events](/docs/sites/events) - the Events block, which is paused for now.
- [Announcement bar, redirects & link-in-bio](/docs/sites/small-features) - smaller features for your site.
- [Settings](/docs/sites/settings) - name, sharing, legal information, maintenance mode and branding.
- [Analytics](/docs/sites/analytics) - page views, traffic sources, campaigns and form conversion.
- [Site search](/docs/sites/search) - let visitors search your pages and posts.
- [Publishing & going live](/docs/sites/publishing) - drafts, versions and maintenance mode.
