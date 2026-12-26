---
sidebar_position: 2.7
title: Videos, maps and other services on your site
description: "Embed YouTube, Twitch, Spotify, Google Maps, calendars and forms on your SCNX website, add Trustpilot or Plausible, and use the Custom HTML block."
---

# Videos, maps and other services on your site

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

Your website can show content from other services. There are three ways:

| Way                                           | For                                                     | Where                                        |
| --------------------------------------------- | ------------------------------------------------------- | -------------------------------------------- |
| [Embed block](#embed-block)                   | A video, map, calendar, form, newsletter and more       | In a page, in the editor                     |
| [Whole-site integrations](#site-integrations) | Reviews, visitor statistics, search engine verification | Editor > **Footer & bar** > **Integrations** |
| [Custom HTML block](#custom-html)             | A finished HTML page without scripts                    | In a page, in the editor                     |

## How do I embed a video, map or calendar? {#embed-block}

1. Open the [editor](/docs/sites/editor) and add a block.
2. Pick the **Integrations** chip in the block picker and choose a service, or add the **Embed** block from **Content**.
3. In **URL**, paste the share link or the iframe code from the service.
4. Optionally set a **Title** (used by screen readers and placeholders) and the **Aspect ratio**: **Default**, 16:9, 4:3, 1:1 or **Fixed height**, with **Height (px)**.
5. [Publish](/docs/sites/publishing) your site.

The editor shows a placeholder. The content itself appears in the preview and on your live site. There is a limit on how many embeds fit on one page.

## Which services can I embed? {#providers}

| Service                                | What to paste                                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| YouTube                                | A normal video, `youtu.be`, Shorts, live or embed link. It plays through YouTube's no-cookie player.       |
| Twitch                                 | A channel link (`twitch.tv/yourchannel`) or a video link (`twitch.tv/videos/...`).                         |
| Vimeo, Spotify, SoundCloud             | A normal share link.                                                                                       |
| Bandcamp                               | On Bandcamp choose Share / Embed and copy the link inside `src="..."` from the code.                       |
| Google Calendar                        | In the calendar's settings under **Integrate calendar**, copy the embed code.                              |
| Calendly, Cal.com                      | Your booking page link.                                                                                    |
| Google Maps                            | Share > **Embed a map**, then paste the code.                                                              |
| OpenStreetMap                          | Share > **HTML**, then copy the link inside `src="..."`.                                                   |
| Brevo, Mailchimp, Buttondown, Substack | Your signup or publication link. Short `mailchi.mp` links don't work.                                      |
| Tally, Typeform                        | Your form link. For Typeform use a `form.typeform.com/to/...` link, not one on your own account subdomain. |
| Google Forms                           | Send > link tab, untick **Shorten URL**. The link ends in `/viewform`.                                     |
| Discord server widget                  | `discord.com/widget?id=...`. Turn the widget on in your server settings first.                             |
| Ko-fi                                  | Your page link.                                                                                            |

A service that isn't in this list can't be embedded. The editor offers **Request it** so you can suggest it. If the service gives you a finished HTML page without scripts, the [Custom HTML block](#custom-html) may work instead.

## Do visitors have to agree before content loads? {#consent}

Embedded content comes from the other company's servers, so visitors connect to that company when it loads. In the **Integrations** section you can switch on **Ask visitors before loading third-party content**. Then:

- Embeds, the Trustpilot widget and Custom HTML blocks that load images from other websites show a placeholder with **Load content**.
- Your footer gets a **Manage consent** link, where visitors can withdraw.
- Analytics scripts (Plausible, Umami) still load right away. They do not wait for a click.

Which of these you need for your audience depends on where you and your visitors are. This page only describes what the software does. For the rules, see official sources such as the [GDPR text](https://eur-lex.europa.eu/eli/reg/2016/679/oj), and mention the services you use in your [privacy page](/docs/sites/content-and-legal).

## How do I add Trustpilot, Plausible or Umami? {#site-integrations}

Open the editor, then **Footer & bar** > **Integrations**. These apply to the whole website.

| Integration              | What you enter                                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Trustpilot**           | **Business unit ID** and **Template ID** from your TrustBox code, widget language, theme, height and width. The review widget shows on every page. |
| **Plausible**            | **Domain**, exactly as you added it in Plausible                                                                                                   |
| **Umami**                | **Website ID** from Umami's website settings                                                                                                       |
| **Website verification** | Only the value of the verification tag from Google Search Console, Bing Webmaster Tools or Pinterest, not the whole tag                            |

- Only site admins can change these, see [Who can edit a site](/docs/sites/intro#permissions). Others see a read-only summary.
- Before the first external service can be saved, you read a notice and tick **I have read this and understand it is my responsibility.**
- Changes are part of your draft. **Publish** to make them live.
- Your AI assistant can't change these settings. Do it in the dashboard.

You can't add other tracking scripts or your own code.

## How do I show a finished HTML page? {#custom-html}

Add the **Custom HTML** block, for example to show a newsletter archive, and paste the HTML. You can set a **Title**, **Height (px)** and **Background color**.

- Scripts and password fields are refused, iframes are removed, and forms don't work.
- Images and fonts load from their original server. Visitors connect to that server when the content loads.
- There are limits on length and number of links, and on the number of these blocks per page.

## Troubleshooting {#troubleshooting}

**"Scripts cannot be embedded. Paste the share link or the iframe code instead."**
You pasted a script snippet. Use the service's share link or iframe code. If the service only offers a script, it can't be embedded.

**"We could not read that code. Paste a single iframe or the share link instead."**
Paste only one iframe, without surrounding code, or just the link.

**"This provider is not supported yet."**
The link is not from a [supported service](#providers). Check you copied the form named in the table, for example a `form.typeform.com` link for Typeform.

**The embed is empty on my live site.**
Check that you published, that the content is public at the service, and for the Discord widget that it is turned on. If visitors are asked first, they have to click **Load content**.

**"Forms do not work inside this block."**
The Custom HTML block can't submit forms. Use an [Embed block](#embed-block) with a form service, or a [Sites form](/docs/sites/forms).

**"Scripts are not allowed in this block." / "Password fields are not allowed in this block."**
Remove them from your HTML.

**I can't change the integrations.**
You need site admin access. Ask the site's admin.

## Related pages {#related}

- [The editor workspace](/docs/sites/editor)
- [Content rules & legal](/docs/sites/content-and-legal)
- [Analytics](/docs/sites/analytics) - the built-in visitor numbers, without any external service
