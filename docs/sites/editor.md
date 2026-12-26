---
sidebar_position: 2
title: The editor workspace
description: "How to build pages in the SCNX Sites website editor: add blocks, edit text, change theme and colors, add footer links, preview and publish."
---

# The editor workspace

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

The editor is where you build the pages of your website and style it. Open it with **Open editor** on the Sites overview, or with **Editor** in the Sites section of your server's sidebar.

## What can you do in the editor? {#what-you-can-do}

| You want to                                    | Read                                                           |
| ---------------------------------------------- | -------------------------------------------------------------- |
| Find your way around                           | [Editor layout](#layout)                                       |
| Add, remove or rearrange parts of a page       | [Blocks](#blocks), [Moving blocks](#moving-blocks)             |
| Look up what a block does                      | [Block catalog](#block-catalog)                                |
| Change text                                    | [Inline text editing](#inline-editing)                         |
| Change colors, fonts and buttons               | [Design and theme](#design), [Click to style](#click-to-style) |
| Add movement and hover effects                 | [Effects](#effects)                                            |
| Link a button or menu item to a part of a page | [Linking to a section](#section-links)                         |
| Add social links, a footer line or a banner    | [Footer & bar](#footer-and-bar)                                |
| Check and go live                              | [Preview](#preview), [Publish](#publish)                       |
| Fix something that looks wrong                 | [Troubleshooting](#troubleshooting)                            |

Pages and the menu have their own screens, see [Pages and navigation menu](/docs/sites/pages-and-navigation). Videos, maps, calendars and other services are covered in [Videos, maps and other services](/docs/sites/embeds-and-integrations).

## How is the editor laid out? {#layout}

![The editor workspace with the structure list, the canvas and the block options](@site/docs/assets/sites/en/editor-workspace.png)

The workspace has a few regions:

- **Top bar** - the **Back to the dashboard** button, your site name, shortcuts to **Pages**, **Navigation** and **Settings**, the [page switcher](#page-switcher), the undo and redo buttons, the **viewport** toggle, the **autosave** state chip, a **Preview** button and the **Publish** button.
- **Left strip** - switches between the **Structure** list of the blocks on the current page and two site-wide panels: **Design** and **Footer & bar**. The panels slide over the structure list and never cover the page, so you see every change as you make it.
- **Center canvas** - a live preview of your page, shown with your real navigation bar and footer. Click a link in the preview's menu or footer to move to that page, just like a visitor would. Click an icon, image, button or the logo to [style it on the spot](#click-to-style).
- **Right panel** - the options for whatever block you have selected. Most text is not edited here (see [inline editing](#inline-editing) below). This panel holds the other settings like images, links, toggles, layout and backgrounds.

On smaller screens the structure list and the block options open as drawers, so the canvas keeps most of the space.

## How do I switch between pages? {#page-switcher}

The page switcher in the top bar shows your site's address and the page you are editing. Click it to see every page with its address and jump to another one.

To add a page from here, click **New page** at the bottom of the list, enter a title and an address, and click **Create page**. The address uses lowercase letters, numbers and hyphens, and a `/` nests it, for example `staff/simon` (see [nested addresses](/docs/sites/pages-and-navigation#nested-addresses)). You can change the address later in the page settings on the [Pages screen](/docs/sites/pages-and-navigation#change-address). The first part of an address can't be `blog`, `search`, `embeds`, `api` or `cdn-cgi`, because your site uses those itself. `embeds` is for [connected embeds](/docs/sites/small-features#embed-links).

Once you have a published blog post, or your menu links to your blog, the switcher also lists **Blog**. It shows how your blog looks with your current design. You can't edit anything there; posts are written on the Blog screen. See [Blog & announcements](/docs/sites/blog).

## Where do I manage pages? {#pages}

Open **Pages** in the sidebar or the editor's top bar to add, order, sort and delete pages, and to set a page's layout. See [Pages and navigation menu](/docs/sites/pages-and-navigation#pages).

### Changing an address {#change-address}

Change it under **Settings** on the page, with an optional redirect from the old address. See [Can I change a page's address?](/docs/sites/pages-and-navigation#change-address).

### Nested addresses {#nested-addresses}

Use `/` to put a page under another address, for example `staff/simon`. See [Nested addresses](/docs/sites/pages-and-navigation#nested-addresses).

### Pages missing from your menu {#orphan-pages}

The Pages screen marks pages that no menu item points to. See [the broken-link icon](/docs/sites/pages-and-navigation#orphan-pages).

## Where do I build the menu? {#navigation}

Open **Navigation** in the sidebar or the editor's top bar. See [How do I build my website's menu?](/docs/sites/pages-and-navigation#navigation).

### Logo {#navigation-logo}

Set logo text, a logo image and header colors on the Navigation screen, see [Logo](/docs/sites/pages-and-navigation#navigation-logo).

### Menu items {#navigation-items}

Page links, external links and groups, see [Menu items](/docs/sites/pages-and-navigation#navigation-items).

### Call to action button {#navigation-cta}

An optional button at the end of the menu, see [Call to action button](/docs/sites/pages-and-navigation#navigation-cta).

### Saving and going live {#navigation-save}

Click **Save navigation**, then publish. See [Saving and going live](/docs/sites/pages-and-navigation#navigation-save).

## How do I add content to a page? {#blocks}

Pages are built from **blocks**. To add one, click a **+** in the structure list (or **Add block** on an empty page), or hover between two blocks on the canvas and click the **Insert block** bar that appears. Both open the block picker at that spot.

![The block picker with search, categories and block previews](@site/docs/assets/sites/en/block-picker.png)

The chips at the top of the picker narrow the list:

- **All** - every block. Blocks you used recently show up under **Recently used**.
- **Layout**, **Content**, **Discord** - one group of blocks each.
- **Integrations** - videos, calendars, maps, forms and other services, see [Videos, maps and other services](/docs/sites/embeds-and-integrations).
- **Sections** - ready-made combinations of several blocks, see [Sections](#sections) below.

The search field is ready as soon as the picker opens: type part of a name, use the arrow keys to browse, and press **Enter** to insert. **Esc** closes it.

Select a block on the canvas or in the structure list to see its options in the right panel. **Duplicate** makes a copy right below it, and **Delete block** removes it after asking you to confirm.

A block that is missing required information is marked **Needs info**, and a block that is empty and would show nothing on your site is flagged in the structure list.

In the structure list you can also **Rename block** to tell similar blocks apart. Enter saves, Esc cancels, and an empty name brings back the default. Visitors don't see block names.

### Sections {#sections}

Sections give you a whole part of a page at once. Every line a section adds is placeholder text, so click it on the page to rewrite it. Sections can only be added at the top level of a page, not inside columns.

| Section                | What it adds                                                    |
| ---------------------- | --------------------------------------------------------------- |
| Welcome                | A hero greeting and three reasons to stay.                      |
| About & team           | Your story, followed by the people behind the server.           |
| FAQ & contact          | The questions everyone asks, and a way to ask the rest.         |
| Rules & join           | A numbered rule set with the join button underneath.            |
| Highlights             | Four short tiles for what your server offers.                   |
| Story & quote          | Two columns: your story next to a member's words.               |
| Getting started        | Onboarding split across three tabs instead of one wall of text. |
| Closing call to action | How a page ends: a divider, one clear ask, one button.          |

### Which blocks are there? {#block-catalog}

The **Options** column lists the settings you find in the right panel when the block is selected. Titles, labels and other text are edited on the page itself, so they are not listed here. Most blocks also have a **Section style** group at the bottom of the panel, see [Section style](#section-style).

**Layout**

| Block          | What it does                                                  | Options                                                                                                                                                                                                                                            |
| -------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero           | Big banner with a title and subtitle at the top of a page.    | **Banner image**, **Image size** (**Small**, **Medium**, **Large**, with a banner), **Show server icon** (your Discord server's icon above the title), **Alignment**, **Background**, optional **Buttons**                                         |
| Section header | A heading to introduce a new section.                         | **Alignment** (left, center, right)                                                                                                                                                                                                                |
| Columns        | Place blocks side by side. Columns stack on small screens.    | **Gap** (**Small**, **Medium**, **Large**), **Same height**, the number of columns and **Column widths**, see [Column widths](#column-widths)                                                                                                      |
| Spacer         | Add vertical empty space between blocks.                      | **Height (px)**, 32 by default                                                                                                                                                                                                                     |
| Divider        | A horizontal line to separate content.                        | **Style** (**Solid**, **Dashed**, **Dotted**) and **Color** (**Primary**, **Secondary**, **Accent**, **Border**, **Muted**)                                                                                                                        |
| Card grid      | A grid of cards with images, titles and links.                | **Columns**, **Image shape**, **Image fit** (**Fill and crop** or **Show the whole image**), **Image style**, card border color and width, **Corner radius**, and per card an **Image**, a **Link URL**, a **Card color** and optional **Buttons** |
| Tabs           | Group content into switchable tabs. Each tab can hold blocks. | **Blocks in this tab**, see [Blocks inside tabs and accordion items](#blocks-in-tabs)                                                                                                                                                              |
| Accordion      | Expandable sections. Each item can hold blocks.               | **Allow several open at once** lets more than one section be open at a time. When it is off, opening one closes the others. **Blocks in this item**, see [Blocks inside tabs and accordion items](#blocks-in-tabs).                                |

**Content**

| Block                                                          | What it does                                                                     | Options                                                                                                                                                |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Text                                                           | A rich text block written in Markdown.                                           | **Background**                                                                                                                                         |
| Image                                                          | A single image with an optional caption and link.                                | **Alt text** (describes the image for screen readers), **Caption**, **Link URL**, **Width**, **Shape**                                                 |
| Image gallery                                                  | Show several images in a grid.                                                   | **Columns**, **Image style**, and per image the **Image**, **Alt text** and **Caption**                                                                |
| [Embed](/docs/sites/embeds-and-integrations#embed-block)       | A video, map, calendar, form or newsletter from another website.                 | **URL**, **Title**, **Aspect ratio** (**Default**, 16:9, 4:3, 1:1, **Fixed height**)                                                                   |
| [Custom HTML](/docs/sites/embeds-and-integrations#custom-html) | A finished HTML page, such as a newsletter archive. Scripts and forms don't run. | **HTML**, **Title**, **Height (px)**, **Background color**                                                                                             |
| Quote                                                          | Highlight a quote with an optional author.                                       | **Avatar**, a picture shown next to the author                                                                                                         |
| Call to action                                                 | A prompt with buttons to drive an action.                                        | **Buttons**, each with a **Link URL**, a **Style** (**Primary**, **Secondary**, **Outline**) and its own look, see [Buttons](#buttons), **Background** |
| Icon grid                                                      | A grid of icons with short labels.                                               | **Columns**, and per item an **Icon** or an **Image** (see [Icon picker](#icon-picker))                                                                |
| Countdown                                                      | A live countdown to a date and time.                                             | **Target date**, **Message when time's up** (shown once the countdown is over)                                                                         |
| [Form](/docs/sites/forms)                                      | An application or contact form people can fill in.                               | **Form** (which form to show), **Thank-you message**, the submit button's text, style, color and font                                                  |
| [Latest posts](/docs/sites/blog)                               | Cards linking to your newest blog posts.                                         | **How many posts**, 3 by default                                                                                                                       |
| [Events](/docs/sites/events)                                   | Upcoming Discord events from your server. Paused for new blocks during the beta. | **How many events**, 3 by default, and **Countdown to the next event**                                                                                 |
| [Table of contents](#table-of-contents)                        | A list of links to the headings on this page.                                    | **Title**, **Levels to list**, **Numbered**, **Include rules**                                                                                         |

**Discord**

| Block                       | What it does                                        | Options                                                                                                                                                  |
| --------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Join button](#join-button) | A button that invites visitors to your Discord.     | **Style**, **Size**, **Button color**, **Button font**, **Show member count**, see [Join button](#join-button)                                           |
| Links                       | A list or grid of links.                            | **Layout** (**List** or **Grid**), **Show icons**, and per link a **Link URL** and an optional **Icon** image                                            |
| About                       | A rich text block about your community.             | None, everything is edited on the page                                                                                                                   |
| Staff team                  | Introduce your team members, with optional buttons. | **Layout** (**Default** or **Compact**, which fits more people in a row), and an **Avatar** and optional **Buttons** per member, see [Buttons](#buttons) |
| Rules                       | A numbered or plain list of rules.                  | **Numbered**, and sub-rules, see [Rules with sub-rules](#sub-rules)                                                                                      |
| FAQ                         | Frequently asked questions and answers.             | None. Your questions and answers are also added to the page as FAQ data that search engines can read.                                                    |

**Columns** holds other blocks. Use **Add column** and the remove button to change the number of columns, and **Add block** inside a column to fill it. If you remove a column that still has blocks in it, those blocks move into the neighbouring column instead of being deleted. A Columns block can't go inside another Columns block.

:::note Images come from your server's image library
Image fields (banners, covers, gallery pictures, avatars) use your server's existing image library, the same one your bot uses. An image link from anywhere else is rejected when you save, and the editor warns you about it first. Pick an image from the library instead.
:::

### Column widths {#column-widths}

Select a **Columns** block and use **Column widths**: pick a layout, or drag a divider between two columns (with the keyboard, focus a divider and use the arrow keys). **Reset to equal** makes them the same again. If you change the number of columns, the widths go back to equal.

### Video {#video}

To show a video, add the [Embed block](/docs/sites/embeds-and-integrations#embed-block) and paste the normal link, for example `https://www.youtube.com/watch?v=...` or your Twitch channel link. The older **Video** block is no longer offered for new blocks.

A **Video** block that is already on your page keeps working. Its **URL** field only accepts an embed address, such as `https://www.youtube.com/embed/...`, `https://www.youtube-nocookie.com/embed/...` or `https://player.twitch.tv/?channel=...`. A normal watch link shows a warning there, and the page isn't saved until you fix it. To switch over, add an Embed block and delete the old one.

### Join button {#join-button}

The **Join button** sends visitors straight to your Discord server. There is no invite link to paste: when a visitor clicks the button, your server's bot creates an invite for them. If you have set a channel for your [dcserver.link](/docs/scnx/guilds/dcserver-link#invites), the invite leads to that channel. Otherwise the bot picks a channel on its own. Invites made this way run out after a few hours, and a fresh one is made when needed, so the button never points to an old invite.

For this to work, your bot needs to be on your server and allowed to create invites. The button only works on your published site. In the editor, clicking it does nothing.

The button text is edited on the page. If you leave it empty, visitors see **Join Server** in your site's language. In the right panel you can set:

- **Style** - **Primary**, **Secondary** or **Outline**.
- **Size** - **Small**, **Medium** or **Large**.
- **Button color** and **Button font**, see [Buttons](#buttons).
- **Show member count** - shows your server's member count with the button, when it is available.

If no invite can be created, for example because the bot is offline, not on your server or not allowed to create invites, visitors see "Couldn't load the invite. Try again." under the button. Nothing else on the page is affected.

### Blocks inside tabs and accordion items {#blocks-in-tabs}

Every tab and every accordion item has its text and can also hold blocks, shown below that text. Use **Add block to tab ...** or **Add block to item ...** in the Structure list, or the **Blocks in this tab** and **Blocks in this item** list in the block's options. Drag blocks between a column, a tab, an item and the top level of the page, as long as the place accepts them. Columns, Tabs and Accordion blocks can't go inside a tab or an item. Once you add the first block to an item that already has text, the text turns into a Text block at the top of that item, so nothing is lost.

### Table of contents {#table-of-contents}

The **Table of contents** block lists the headings of the current page as links, so visitors can jump to a part of it. It lists the headings you write in Text and About blocks (use the **Heading** menu in the text toolbar), plus the titles of Section header and Call to action blocks. The Hero title is not listed. Headings inside tabs and accordion items are found too, and a click on their entry opens that tab or item. The options are:

- **Title** - an optional title above the list.
- **Levels to list** - **Top level only**, **Down to the second level** or **All levels**.
- **Numbered** - number the entries.
- **Include rules** - also list the rules of every Rules block on the page.

![A Table of contents block on a Rules page, with its options for title, levels, numbering and rules.](@site/docs/assets/sites/en/table-of-contents.png)

The color of its links is a [design option](#link-colors).

### Rules with sub-rules {#sub-rules}

In a **Rules** block, a rule can have sub-rules, numbered 1, 1.1 and 1.1.1 when **Numbered** is on. In the rule list, use **Move in one level (make it a subrule)** and **Move out one level** to change the level, or **Add a subrule** to add one under a rule. You can hide the sub-rules of a rule while you work, and **Collapse all** and **Expand all** do it for the whole list.

### Icon picker {#icon-picker}

Each item in an **Icon grid** can show an icon. Click the **Icon** field to open the picker, search for an icon by name and click it. **None** clears the icon. If you set an image on the same item as well, the image is shown instead of the icon.

Icons are not just for the Icon grid. Buttons in the Hero, Call to action, card and staff team blocks, link rows and the header button can show an icon too. For a button you can also pick whether the icon sits before or after the text. Use the picker the same way.

## How do I reorder or move blocks? {#moving-blocks}

There are several ways to change the order of your blocks:

- Drag a block in the **Structure** list.
- Hover a block on the canvas and drag it by its handle, or use its **Move block up** and **Move block down** buttons.
- Select a block and press **Alt+Up** or **Alt+Down**.

Each move is one step you can [undo](#undo-redo).

### Moving a block to another page {#move-to-page}

In the structure list, use **Move to another page** on a block. Pick the page and choose **Move** or **Copy**. The block is added at the end of that page. You need at least two pages, the block must have all required information, and the other page must have room for it.

### Reorder mode {#reorder-mode}

Dragging is not for everyone. Click **Reorder** above a list to switch it into reorder mode. Every row then shows **Move up** and **Move down** buttons, and the button reads **Done reordering** until you click it again. In the Structure list the buttons move a block within its own list. To move a block into another column, tab or item, drag it. The same **Reorder** button is above your pages on the Pages screen, your footer links, your announcement messages and the lists inside a block's options.

![The Pages screen in reorder mode, with Move up and Move down buttons on every page card and a Done reordering button.](@site/docs/assets/sites/en/reorder-mode.png)

To drag with the keyboard, focus the handle and press **Space**. Move with the arrow keys, then press **Space** to drop or **Esc** to cancel. A screen reader announces where the block lands.

## How do I change text? {#inline-editing}

You edit text right on the page, not in a side panel. Click a title, a label or a paragraph in the preview and type. Press **Enter** to commit, **Esc** to cancel, or click away to save it.

Text that uses Markdown (the Text block, About, FAQ answers, tab and accordion content) works a little differently while you edit: **Enter** starts a new line, and **Ctrl+Enter** or **Done** saves. A floating toolbar appears with these tools:

- **Bold**, **Italic**, **Strikethrough**, **Inline code** and **Link**.
- A **Heading** menu with **Heading 1**, **Heading 2**, **Heading 3** and **Normal text**.
- **Bullet list**, **Numbered list**, **Quote** and **Divider**.
- **Increase indent** and **Decrease indent**.
- **Text color**, **Size** and **Font**, plus **Insert image** and **Clear formatting**.

Titles and other short texts get the text color, size and font tools too.

The indent buttons do what fits where your cursor is. In a list item they move the item one level in or out, so you can build nested lists. In a normal paragraph they indent the whole paragraph, up to three steps. They don't apply inside a quote.

If a text uses something the visual editor can't show yet, like a table, custom HTML or a task list, the editor shows the plain source instead and tells you why. **Edit source** and **Visual** in the toolbar switch between the two.

Some blocks note "This block's text is edited directly on the page. Click it in the preview." That is the editor telling you where to click. A few texts only appear in a state the preview never shows, like a countdown's expired message or an image caption before the image is set. Those stay in the right panel.

## Can I style things directly on the page? {#click-to-style}

You don't always need the side panel to style something. Select a block, then click the thing you want to change right on the page. A small style box opens next to it. Your change shows on the page as you make it, and a short **Saved** note confirms it. Press **Esc**, click somewhere else or click **Close** to put the box away. The box opens with the first option ready, so you can work with the keyboard too.

While a block is selected, the things you can click have a faint dashed outline that gets stronger when you hover. The logo, the header button's icon and the footer show it all the time. Cards, rows and some buttons get a small round palette chip in a corner instead. Hero, Call to action, Join button and form buttons have one at the corner of the button. For card and staff team buttons and for the header button, you click the button itself.

![The Button style box open next to the Hero buttons, with Button style, Button color and Button font.](@site/docs/assets/sites/en/style-popover.png)

| What you click                                                                                                               | What you can change                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| A button: Hero, Call to action, card and staff team buttons, the Join button, the form's submit button and the header button | **Button style** (**Primary**, **Secondary** or **Outline**), **Button color** and **Button font**.              |
| A button icon (the same buttons)                                                                                             | **Icon position** (**Before the text** or **After the text**) and **Icon color**, plus the button options above. |
| An icon in an Icon grid                                                                                                      | **Icon color**.                                                                                                  |
| The picture of an Image block                                                                                                | **Shape**: **Default**, **Square corners**, **Rounded** or **Circle**.                                           |
| A picture in a Card grid or an Image gallery                                                                                 | **Style**: **Default**, **Inset** or **Circle**. It applies to all pictures in the block.                        |
| The avatar of a Quote                                                                                                        | **Shape**: **Default**, **Square corners**, **Rounded** or **Circle**.                                           |
| The palette chip on a card in a Card grid                                                                                    | **Card color** of that one card.                                                                                 |
| The palette chip above a Staff team, Rules, Links, FAQ, Accordion or About block                                             | **Color** and **Corners** for all cards in the block. See [Card style](#card-style).                             |
| The palette chip on a row of a Links block                                                                                   | **Color** and **Font** of that row.                                                                              |
| The logo image in the header                                                                                                 | **Logo size**: **Small**, **Medium** or **Large**.                                                               |
| An empty part of the footer                                                                                                  | **Footer colors**: background and text.                                                                          |
| The **Section style** button in a block's toolbar                                                                            | **Background color**, **Padding**, **Width** and **Corners**. See [Section style](#section-style).               |

Colors are hex colors like `#1a2b3c`. Each color has a reset button such as **Use site color**, **Use block color** or **Default**. It removes your choice, and the item follows the site or the block again. Until you pick a color, the field shows a faded preview of the one it follows. Fonts work the same way with **Use site font**.

Everything in the box is also in the side panel or on the Navigation screen. The box is just the quick way. The header logo and the header button are saved with your navigation. If the navigation has an item that needs fixing first, the box tells you and links to **Open Navigation**.

When you choose an icon color that is hard to see on what is behind it, you get a hint like "This icon color is hard to see on the button. Try a lighter or darker one." For an icon in an Icon grid it says "background" instead of "button". It is only advice. The color is saved either way.

## How do I change colors and fonts? {#design}

![The Design panel with the theme presets next to the canvas](@site/docs/assets/sites/en/design-panel.png)

Open **Design** in the left strip to change how your whole site looks. Under **Theme**, pick one of the preset themes as a starting point. Themes are grouped into Dark, Light, Gaming, Creative and Premium. Then open **Customize this theme** to fine-tune:

- **Colors** - page background, surfaces, elevated surface, text, muted text, accent text, primary, secondary, accent, borders and dividers. Two optional link colors sit here as well: **Link color** and **Contents link color**.
- **Typography** - heading, body and monospace fonts.
- **Shape & feel** - corner radius, spacing density, shadow style and the three button settings: **Button shape**, **Button color** and **Button font**.

Every change re-skins the live canvas straight away, so you see the result as you go. Use **Reset to theme default** on any value to drop your change, or **Reset all customizations** to drop all of them at once. The panel saves on its own, and your design goes live with your next publish.

### Can I add animations? {#effects}

Yes. **Design** has an **Effects** section with a **Motion style**: **Off**, **Subtle** (sections fade in, buttons and cards lift slightly), **Lively** (sections rise in, buttons grow, cards glow) or **Custom**. Under **Fine-tune** you set each part yourself:

| Setting             | Choices                                                   |
| ------------------- | --------------------------------------------------------- |
| **Sections appear** | Just appear, Fade in, Rise and fade in, Slide in, Zoom in |
| **Speed**           | Fast, Normal, Slow                                        |
| **Buttons**         | No effect, Lift, Glow, Grow, Brighten                     |
| **Cards**           | No effect, Lift, Glow, Zoom                               |
| **Page changes**    | None, Fade, Slide                                         |

The editor shows hover effects. Scroll effects and page changes show on your live site and in previews. Visitors who prefer less motion never see effects.

### Link colors {#link-colors}

**Link color** colors the text of links in the navigation and the footer when you hover them or tab to them. Links in a table of contents use it too. **Contents link color** is for the links in a table of contents only. Pick one that reads well on the background of the contents card. Both are off until you pick a color. Without **Link color** the links use your primary color, and **Use primary color** takes you back to that. **Use link color** removes the contents color, so it follows **Link color** again.

![The Design panel with the Link color and Contents link color rows below the other colors.](@site/docs/assets/sites/en/design-customize.png)

### Buttons {#buttons}

Buttons come in three styles: **Primary**, **Secondary** and **Outline**. You set the style on each button: in a block's options, in the form's **Submit button style**, in the header button's **Button style** on the Navigation screen, or by [clicking the button](#click-to-style). Hero, Call to action, card and staff team blocks each hold a list of **Buttons**, and a card or a staff team member can have a few.

Look and feel are set in layers, and the most specific one wins:

1. **Site-wide** in the Design panel. **Button shape** is **Follow theme**, **Sharp**, **Rounded** or **Pill**. **Button color** applies to every button, including the outline style, while secondary buttons keep their own color. **Button font** applies to every button label. **Use theme color** and **Use theme font** take you back to the theme.
2. **Per button.** Each button can have its own **Button color** and **Button font**. Until you pick one, the field shows what the button follows. **Use site color** and **Use site font** remove your choice. On a filled button the text switches to black or white by itself so it stays readable. On an outline button the color is used for the border and the text.
3. **Per row** in a Links block. Each row can have its own **Link color** (**Use block color** to go back) and **Link font**. The color is the fill of that row.

![The Design panel with the Button shape, Button color and Button font rows under Shape & feel.](@site/docs/assets/sites/en/design-buttons.png)

### Backgrounds {#backgrounds}

The Hero, Text and Call to action blocks have a **Background** option at the top of the right panel. Most other blocks have the same option in their [Section style](#section-style) group. You can choose:

- **None** - the block uses your theme.
- **Solid** - one color.
- **Gradient** - two or more colors, linear or radial, in the direction you pick.
- **Image** - an image from your library, with a fit (cover, contain or tile), optional parallax scrolling, an overlay color and blur.
- **Pattern** - dots, grid, waves or diagonal lines in a color you pick.
- **Animated** - a slowly moving gradient of the colors you pick.

### Linking to a section {#section-links}

A button or menu item can jump straight to a part of a page.

1. Select the block you want to link to and enter a **Section link** name, for example `our-team`. The panel then shows the address of the block, such as `/about#our-team`.
2. In a button or link field, pick the page or section from the list of places on your site. On the [Navigation](/docs/sites/pages-and-navigation#navigation-items) screen, pick the page and then the section.

A block without a name of its own gets one from its heading. That name follows the heading until you publish and then stays the same. If two blocks on a page use the same name, the second one gets a slightly different one, and the panel tells you. Each tab of a **Tabs** block has its own link too: use **Copy link to this tab** in the block's options.

### Card style {#card-style}

Six blocks show their entries as cards: **Staff team**, **Rules**, **Links**, **FAQ**, **Accordion** and **About**. Each has three options in the right panel that apply to every card in the block:

- **Cards color** - the card background. Text turns black or white by itself to stay readable on it.
- **Corner radius** - **Match theme**, **None**, **Small**, **Medium** or **Large**. In a Links block, **Match theme** follows your button shape.
- **Card border** - switch the outline off to get cards without one.

Click the palette chip above the block to change the color and the corners on the page. The border switch is in the panel only. The **Card grid** works a little differently: every card has its own color chip, and the block has its own border and corner options.

### Section style {#section-style}

Section style changes the area around a block's content. Select a block and click the **Section style** button in its toolbar (the small sliders icon, next to the move buttons). A box opens with:

- **Background color** - a solid color. A gradient, image or pattern is set in the side panel. The box says **Custom background** when one is set, and leaves it alone.
- **Padding** - **Default**, **None**, **Small**, **Medium** or **Large**.
- **Width** - **Default**, **Narrow**, **Wide** or **Full width**.
- **Corners** - **Square**, **Small**, **Medium** or **Large**. Rounded corners turn the section into a panel with a margin at the sides.

![The Section style box open on an About block, with Background color, Padding, Width and Corners.](@site/docs/assets/sites/en/section-style.png)

The side panel has the same options in a **Section style** group at the bottom, as **Background**, **Vertical padding**, **Content width** and **Section corners**. **Default** keeps the block's own spacing and width. A page set to a compact width still limits how wide the content gets.

Text color adjusts to a solid background only on a few blocks (headings, quotes and the Join button), so check that your text stays readable. Spacer, Divider, Image and Table of contents don't have Section style, and neither do blocks inside columns, tabs or accordion items in the panel.

## How do I change the footer and announcement bar? {#footer-and-bar}

Open **Footer & bar** in the left strip for the parts every page shares:

- **Footer** - **Social links** (pick a platform and paste the address) and extra **Footer links**, shown at the bottom of every page. The platforms you can pick are **Discord**, **Twitter**, **YouTube**, **Twitch**, **Instagram**, **TikTok**, **GitHub** and **Website**, and each shows as its icon. Only links that start with `https://` or `http://` show up on your site. Footer changes go live with your next publish.
- **Footer text** - a line of plain text under your footer links, for example "© 2026 Your server. All rights reserved." Leave it empty to hide it.
- **Footer colors** - give the footer its own **Background** and **Text** color. The rest of the page keeps your design's colors, and **Default** follows the design. If two colors are hard to read together, a note shows the contrast and recommends at least 4.5:1. You can still save. You can also click an empty part of the footer in the preview to change the colors there.
- **Announcement bar** - a strip above your navigation for one short message. Unlike almost everything else, it goes live on its own, without publishing your site again. See [Announcement bar](/docs/sites/small-features#announcement-bar).
- **Integrations** - a Trustpilot review widget, Plausible or Umami statistics and search engine verification, for the whole site. See [Services for your whole site](/docs/sites/embeds-and-integrations#site-integrations).

Under your footer, every site also shows a small SCNX bar with a few fixed links. See [Branding](/docs/sites/intro#branding).

The site name, search and sharing, legal information and the other site settings are on the **Settings** screen.

## How does my page look on a phone? {#viewport}

Use the viewport toggle in the top bar to preview your page at **Desktop**, **Tablet** and **Mobile** widths. All blocks are built mobile-first, and columns collapse to a single column on small screens.

:::note If the visual preview can't load
If the live preview is unavailable, the editor drops into a fallback mode. You select a block from the list and edit everything, including its text, in the settings panel. Saving and publishing keep working the whole time.
:::

## Do I need to save? {#autosave}

There is no Save button. The editor saves the current page on its own a couple of seconds after you stop typing. The chip in the top bar tells you where things stand:

- **Saved** - everything is stored.
- **Saving...** - a save is in progress.
- **Needs attention** - a save could not go through. Click the chip to see why.
- **Conflict** - the page was changed somewhere else. See [Changed somewhere else](#save-conflict).

"Needs attention" happens when a block is missing required information, when your text did not pass our automatic content review, or when we could not reach the server. Autosave for that page pauses until it is sorted, but your changes stay safely in the editor in the meantime. Fill in what is missing or fix the flagged text and saving continues on its own. If the server could not be reached, the editor tries again by itself, or you can click **Try again now**.

If you switch pages or leave the editor while a page could not be saved, the editor asks before it discards those changes.

### Changed somewhere else {#save-conflict}

If someone saves the same page after you opened it, for example a teammate or you in another tab, autosave stops so their version isn't lost. Your edits stay safe in the editor, the chip says **Conflict**, and a **Save conflict** box asks what to do:

- **Load the newest version** - discards your changes to this page and loads the version that was saved elsewhere.
- **Overwrite with my version** - replaces the changes made elsewhere with your version.

![The Save conflict window with the buttons Load the newest version and Overwrite with my version.](@site/docs/assets/sites/en/save-conflict.png)

If you close the box without choosing, saving stays paused. Click the chip and **Choose what to do** to get the question back. The [publish popover](#publish) also asks you to choose a version before you publish. Blog posts have the same protection.

## How do I undo a change? {#undo-redo}

Use the undo and redo buttons in the top bar, or press **Ctrl+Z** to undo and **Ctrl+Shift+Z** (or **Ctrl+Y**) to redo. History covers the blocks and text of the current page and is cleared when you switch pages. Design and footer changes are not part of it. It only ever touches your draft, never your live site.

## How do I preview before publishing? {#preview}

Click **Preview** to open your current draft in a new tab. Anything you have not saved yet is saved first, so the preview shows exactly what is on your screen. This lets you check a page before anything is published.

To share the draft with a teammate, use **Copy preview link** in the [publish popover](#publish). Anyone with that link can see your draft. **Reset link** makes a new link and stops every link you shared before from working. Resetting needs admin access.

## How do I publish? {#publish}

When your draft is ready, click **Publish**. Opening it saves anything still pending first, then shows exactly what will go live: a list of the pages that changed since your last publish (marked **New**, **Changed** or **Removed**) and whether your site settings changed. A page can also show up as changed after a design or platform update, or when you move pages around, so a long list is normal. Click **Publish** in the popover to go live.

![The publish popover listing the changed pages and site settings](@site/docs/assets/sites/en/publish-popover.png)

A few things to know:

- If some blocks still need information, the popover tells you and publishing waits until you fill it in.
- If your site collects information through a form but has no privacy policy linked, the popover points that out. It does not stop you from publishing.
- If nothing changed, the button reads **Published** and there is nothing to do. Once your site is live, **Open live site** in the popover takes you there.

The same popover holds your **Version history**. Every publish is kept as a version (the last ten), and the one visitors see is marked **Live**. With admin access, you can **Roll back** to an earlier version to replace your live site with it. See [Publishing & going live](/docs/sites/publishing) for the full picture of drafts and what goes live when.

## Why can't I edit anything? {#view-only}

If you only have view access to the site, the editor opens in **View only** mode. You can browse every page and open every panel, but editing is switched off, and the Publish button is replaced by **Version history**, so you can still see what was published when. To make changes you need edit access to the site. See [Who can edit a site](/docs/sites/intro#permissions).

The editor is also view-only for everyone while SCNX has taken a site offline. A notice at the top explains what happened.

## Troubleshooting {#troubleshooting}

**My change isn't on the live website.**
The editor saves a draft. Click **Publish**. Only the [announcement bar](/docs/sites/small-features#announcement-bar) goes live on its own.

**The chip in the top bar says "Needs attention".**
Click it to see why: a block is missing required information, your text did not pass the automatic content review, or the server could not be reached. Fix the block or text, or click **Try again now**.

**"Conflict" or a "Save conflict" box.**
The page was changed somewhere else, see [Changed somewhere else](#save-conflict).

**I can't find the Video or Events block.**
For videos use the [Embed block](/docs/sites/embeds-and-integrations#embed-block). The Events block is [paused during the beta](/docs/sites/events).

**Sections don't show up in the block picker.**
Sections can only be added at the top level of a page, not inside a column, tab or accordion item.

**I can't use my own image link.**
Image fields only take images from your server's image library. Upload the image there and pick it.

**The Join button shows "Couldn't load the invite. Try again."**
Your bot is offline, not on your server or not allowed to create invites. See [Join button](#join-button).

## What the editor can't do {#limitations}

- You can't add your own scripts or CSS. For finished HTML without scripts, use the [Custom HTML block](/docs/sites/embeds-and-integrations#custom-html).
- You can't upload your own fonts. Pick from the fonts in **Design**.
- You can't upload videos. [Embed](/docs/sites/embeds-and-integrations#embed-block) them from a video site.
- You can't schedule changes to a page. Only [blog posts](/docs/sites/blog) can be scheduled.
