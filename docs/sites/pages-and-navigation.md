---
sidebar_position: 2.5
title: Pages and navigation menu
description: "Add, rename, order and delete pages in SCNX Sites, change a page address with a redirect, sort pages into folders, and build your website's menu."
---

# Pages and navigation menu

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

This page covers two screens of your website builder, both in the **Sites** section of your server's sidebar:

- **Pages** - add, open, order, sort and delete the pages of your website.
- **Navigation** - build the menu your visitors see.

Both need edit access to the site, see [Who can edit a site](/docs/sites/intro#permissions). Changes here are saved to your draft and reach visitors with your next [publish](/docs/sites/publishing).

## Where do I manage my pages? {#pages}

Open **Pages** in the sidebar (or from the editor's top bar). Every page of your site shows up with its title and address, its layout, its tags, and badges like **Home** for your home page and **No navigation** for a page that hides the menu and footer.

![The Pages screen listing every page with its address and layout](@site/docs/assets/sites/en/pages-list.png)

| You want to                          | Do this                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------ |
| Add a page                           | **New page**, see [Adding a page](#add-page)                                   |
| Edit what is on a page               | **Open in editor**                                                             |
| Change the title, address or layout  | **Settings** in the page's menu, or click its title                            |
| Delete a page                        | **Delete page** in the page's menu. Your home page can't be deleted.           |
| Change the order                     | Drag a page by its handle, or click **Reorder** for move buttons               |
| Find a page                          | Search by title, address or tag, or filter by tag                              |
| Change many pages at once            | Tick them, see [Changing several pages at once](#bulk)                         |

You can switch between **Cards** and **List** view, and sort by **Manual order**, **Name** or **Last edited**. Reordering only works in manual order with no search and no tag filter. The manual order is also the order of your pages in your sitemap. It does not change your menu.

Your home page is always the page at `/`, the one visitors see when they open your site's address. You can't make a different page the home page. To change what visitors land on, edit the content of that page.

## How do I add a page? {#add-page}

1. Open **Pages** and click **New page**.
2. Enter a title. The address is filled in for you, and you can change it.
3. Optionally pick a folder, then create the page.

You can also add a page from the [page switcher](/docs/sites/editor#page-switcher) in the editor. An address uses lowercase letters, numbers and hyphens, and a `/` puts a page under another address, see [Nested addresses](#nested-addresses). The first part of an address can't be `blog`, `search`, `embeds`, `api` or `cdn-cgi`, because your site uses those itself.

## Can I change a page's address? {#change-address}

Yes, except for the home page, which always stays at `/`. Open **Settings** on the page, click **Change address**, type the new address and confirm.

- **Redirect.** If the page is already published, you are asked whether to add a redirect from the old address, so old links and bookmarks keep working. Without a redirect, the old address stops working after your next publish. If your [redirect list](/docs/sites/small-features#redirects) is full, no redirect can be added until you remove one.
- **Menu and footer.** Links to the old address in your navigation and footer are updated for you.
- **Links in your content.** Links inside your pages and posts are not changed. The dialog lists the ones it finds, so you can open them and fix them.
- **Going live.** The new address takes effect when you publish.

### Nested addresses {#nested-addresses}

A page address can contain `/` to nest pages, for example `/staff/simon` or `/partner/acme/docs`. You can leave out the first slash when you type it. Each part starts and ends with a letter or number.

- **No parent page needed.** `/staff/simon` works without a page at `/staff`. That address only exists if you create that page too.
- **Reserved first parts.** An address can't start with `blog`, `search`, `embeds`, `api` or `cdn-cgi`. That includes nested ones like `blog/news`.
- **Subpages are separate pages.** Changing the address of a parent page does not change the addresses of the pages below it.

## How do I sort pages into folders? {#folders}

Folders only help you keep the Pages screen tidy. Visitors never see them, and they never change a page's address.

- Click **New folder**, give it a name, then drag pages onto it. You can also pick the folder in a page's settings.
- Pick a folder to rename it, move it or delete it. Deleting a folder does not delete its pages, they move to **Unfiled**.
- The home page can't be put into a folder.
- **Smart organization** suggests folders for pages whose addresses start the same way, for example `staff/`. Nothing changes until you confirm, and you can undo it.

## What are page tags? {#tags}

Tags are your own labels for finding pages on the Pages screen, for example `recruiting`. Add them on the page card or in the page settings, then search or filter by them. Visitors never see tags.

## How do I change several pages at once? {#bulk}

Tick the pages, then use the bar that appears: **Move to folder**, **Add tags**, **Remove tags**, **Layout**, **Navigation** (hide or show menu and footer) or **Delete**. The home page is skipped where an action isn't possible for it. Deleting removes pages from your draft, so check your selection. [Rolling back](/docs/sites/publishing#versions) changes what visitors see, but it does not put deleted pages back into your draft.

## Can a page be narrower, or have no menu? {#layout}

Yes. In the page's **Settings** under **Layout**:

- **Content width** - **Standard** or **Compact**, a narrow centred column.
- **Hide navigation and footer** - removes the menu, the footer and the announcement bar on this page only.

The two are independent. Together they make a [link-in-bio page](/docs/sites/small-features#link-in-bio).

## Why does a page show a broken-link icon? {#orphan-pages}

No menu item points to it ("No navigation item links to this page."), so visitors can't click their way there from your menu. A note above the list counts such pages and offers **Add them to your menu**. It is only a hint. A page you link from a button still gets the icon, which is fine if that is on purpose.

## How do I build my website's menu? {#navigation}

Open **Navigation** in the sidebar (or from the editor's top bar), add your items, then click **Save navigation**.

![The navigation builder with a Community group that holds three pages](@site/docs/assets/sites/en/navigation.png)

### Can the menu sit on the side? {#navigation-layout}

Yes. Under **Layout**, pick **Top bar** (a bar across the top of every page) or **Sidebar** (a column on the left, where groups open in place). This is for computer screens. On a phone the menu is always a button at the top.

### Logo {#navigation-logo}

**Logo** sets what sits at the start of your menu: **Logo text**, a **Logo image** from your server's image library, or both. With a logo image, **Logo size** is **Small**, **Medium (default)** or **Large**. You can also click the logo in the editor's preview to change the size.

**Header colors** gives your header its own background and text color. A color you leave on **Default** follows your design.

### Menu items {#navigation-items}

| Button                | What it adds                                                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Add page link**     | A link to one of your pages. **Blog** is under **Built-in pages**. You can also point at a section of a page, see [Linking to a section](/docs/sites/editor#section-links). |
| **Add external link** | A link to another website, like `https://example.com`. `mailto:` and `tel:` links work too. External links open in a new tab.                             |
| **Add group**         | A container for several links. On a computer it is a dropdown (or opens in place in a sidebar). A group does not link anywhere itself.                    |

Every item needs menu text. The order on this screen is the order visitors see. Use the arrows to move an item, and the indent buttons to move it into the group above or back out. Groups can't hold other groups, and the screen tells you when the top level or a group is full. Removing a group removes the menu items inside it, not your pages.

### Call to action button {#navigation-cta}

**Call to action** adds an optional button to your menu, for example "Join our Discord". It needs both **Button text** and a **Button link**, otherwise it does not show. You can set its **Button style** (**Primary**, **Secondary** or **Outline**), an icon with **Icon position** and **Icon color**, and its own **Button color** and **Button font**. See [Buttons](/docs/sites/editor#buttons).

### Saving and going live {#navigation-save}

Click **Save navigation**. A **Fix these before saving** list shows what blocks saving, for example an item without menu text. A **Check these** list shows things that are saved but are probably mistakes:

- an empty group (it does not show on your site),
- an item pointing at a page or section that no longer exists,
- an external link starting with a slash (use a page link instead),
- a link type your site can't open (the item is left off your menu).

Visitors see the new menu after your next publish.

## Troubleshooting {#troubleshooting}

**My new page or menu item isn't on the live site.**
Pages, page layout and the menu are part of your draft. Click **Publish** in the editor. See [Publishing & going live](/docs/sites/publishing).

**A new page exists but visitors can't find it.**
Adding a page does not add it to your menu. Add it on the **Navigation** screen with **Add page link**.

**"A page with this address already exists." or "Another page already uses this address."**
Pick a different address, or change the address of the other page first.

**"Addresses starting with ... are reserved for your site's own pages."**
The first part of the address is `blog`, `search`, `embeds`, `api` or `cdn-cgi`. Use another first part, for example `news` instead of `blog`.

**I can't drag pages into a new order.**
Set the sort to **Manual order** and clear the search and the tag filter.

**An old link to my page stopped working.**
You changed the address without adding a redirect. Add one yourself under [Redirects](/docs/sites/small-features#redirects).

## Related pages {#related}

- [The editor workspace](/docs/sites/editor)
- [Announcement bar, redirects & link-in-bio](/docs/sites/small-features)
- [Publishing & going live](/docs/sites/publishing)
