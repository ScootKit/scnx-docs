---
sidebar_position: 6
title: Modules & templates
description: Group Custom Commands V3 flows into modules with their own settings page, storage and folders, and start new flows from templates.
---

# Modules & templates {#modules}

:::caution This documentation is changing during the beta
Custom Commands V3 is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

A module bundles several flows that belong together, like all the flows of a ticket system or a leveling system. It has its own settings page, its own storage and its own folders, and you can turn the whole module on or off with one switch.

Small, single-purpose flows don't need a module. Use one when flows share data or settings, or when you want admins to change channels, roles and texts without opening the flow editor.

You don't have to build everything yourself. Ready-made modules from other creators, like ticket systems or leveling, are on the [marketplace](https://scnx.app/marketplace). Installed ones show up under **Apps** on your overview. See [Sharing & the marketplace](/docs/custom-commands/sharing).

## Modules and loose flows {#scopes}

Flows outside a module share your server's storage, which you find under **Server storage** on the overview. Flows inside a module only see that module's own settings, storage fields and flows. That keeps modules independent: a module can't break because another one changed, and you can publish it as an app without taking the rest of your setup with it.

## Create a module {#create}

1. On the Custom Commands V3 overview, click **New module**.
2. Enter a **Module name** and a **Description**.
3. Pick an **Icon**. Search by name or open a category to see every icon in it.
4. Pick a color, then click **Create module**.

The module's page opens. A new module is enabled right away, but it has no flows yet, so nothing happens until you add some.

To change the name, description, icon or color later, click **Edit** on the module's page and save.

Your server can only hold a certain number of modules, and a module a certain number of flows. If you reach a limit, the dashboard tells you. See [Plans, limits & safety](/docs/custom-commands/limits-and-safety).

## The module page {#module-page}

![The page of the "Welcome kit" module with its header, Enabled toggle, side navigation and the flows in two folders](@site/docs/assets/custom-commands/en/ccv3-module-home.png)

The header shows the module's icon, name and description, and these controls:

- The **Enabled** / **Disabled** toggle turns the whole module on or off.
- **Publish to marketplace** shares the module with other servers. See [Sharing & the marketplace](/docs/custom-commands/sharing).
- **Edit** changes the name, description, icon and color.
- **Duplicate** and **Delete**, see [below](#duplicate-delete).

The navigation next to it leads to the module's parts:

| Entry             | What you do there                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Flows**         | The module's flows and folders. **New custom command flow** and **New folder** work just like on the overview.             |
| **Configuration** | The module's settings page, and the layout of that page. See [Module settings](#settings).                                 |
| **App**           | The page people see when you publish the module as an app. See [Sharing & the marketplace](/docs/custom-commands/sharing). |
| **Storage**       | The module's storage fields and the data its flows stored. See [Data storage](/docs/custom-commands/storage).              |
| **Executions**    | Every run of the module's flows. See [Run history & debugging](/docs/custom-commands/executions).                          |
| **Graph**         | A map of how the module's flows fit together. See [The module graph](#graph).                                              |

## Turn a module on and off {#enable}

A flow inside a module runs only when both are true: the flow is **Active** and its module is **Enabled**. Switching the module to **Disabled** stops all of its flows at once, without changing each flow's own on/off state. Switch it back and every flow that was active runs again.

While the [emergency stop](/docs/custom-commands/limits-and-safety) is on, modules show **Enabled - stopped**. Their setting is kept, and nothing runs until you turn custom commands back on.

## The module graph {#graph}

![The Graph page of a module with the "Send welcome" flow selected and its Connections listed in the inspector](@site/docs/assets/custom-commands/en/ccv3-module-graph.png)

**Graph** draws every flow of the module as a box, with lines for what starts it, which flows it calls or books, which buttons lead to it, and which settings and storage fields it uses. Use **Show** to switch the **Entry points**, **Configuration** and **Storage** layers on and off.

- Click a box to see its **Connections**, like **Started by**, **Calls**, **Uses** and **Used by**.
- A flow marked "Nothing starts this" has no trigger, button or other flow that starts it. That is often a forgotten piece.
- A storage field marked "Not used" isn't used by any flow.
- "Missing flow" or "Missing field" means something points at a flow or field that no longer exists.
- From a box's menu, **Open in editor**, **Rename** or **Delete** it. The toolbar adds a **New flow** or a **New storage field**.

The graph needs your bot to be online. If it isn't, you see "The graph cannot load right now".

## Module settings {#settings}

Settings let server admins change what a module does without touching its flows: which channel to post in, which roles count as staff, what the welcome message says. The **Configuration** page has two tabs.

![The "Edit config layout" tab with a General page holding a "Welcome channel" option and a "Welcome message" option open for editing](@site/docs/assets/custom-commands/en/ccv3-module-settings.png)

### Design the settings page {#config-layout}

On **Edit config layout**, you decide which settings the module offers:

1. Click **Add page** to add a page of settings. Bigger modules can split settings across several pages.
2. Click **Add option** and fill it in:
   - **Name**: what admins see. The **ID** is made from the name and **cannot be changed later**, because flows refer to the setting by it.
   - **Type**: for example **Text**, **Whole number**, **Yes/No**, **Duration**, **Text channel**, **Role**, **User**, **Message**, **Date**, **Time of day**, **Date & time**, **Dropdown**, or a list of text, numbers, channels, roles or users. See [Setting types](#setting-types).
   - **Description**: a short help text for admins.
   - **Optional** or **Required**, a **Default value** for simple types, and **Limits** like a minimum and maximum.
   - For a setting that only matters in some cases, a condition that shows it or requires it. See [Show or require a setting only sometimes](#conditions).
3. For **Message** settings, add **Parameters**: `%placeholder%` names that admins can use in their message and that your flows fill in when they send it. See the [second example](#example-message) below.
4. Click **Save changes**.

To reorder, use the arrows or drag. **Move option to another page** moves a setting without changing its ID, so every flow that uses it keeps working.

If your change would break flows, for example because you deleted a setting a flow uses or changed its type, you see "flows would stop working" with a list of them. **Save anyway** stores the change, and those flows stay off until you fix them. **Cancel** keeps your change unsaved, so you can open the flows first with **Open flow in a new tab**.

### Setting types {#setting-types}

Besides the everyday types, the **Type** list offers a few for dates, times and fixed choices.

| Type                                   | What admins see on **Configure**                                      | What your flows read                                                |
| -------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Date**                               | A date picker.                                                        | Plain text like `2026-12-24`.                                       |
| **Time of day**                        | A 24-hour time input, like 18:30.                                     | Plain text like `18:30`.                                            |
| **Date & time**                        | A date and time input, in the admin's own browser timezone.           | Plain text with the moment in UTC, like `2026-12-24T17:30:00.000Z`. |
| **Dropdown**                           | A menu with your choices, one can be picked.                          | The saved value of the chosen choice, as text.                      |
| **Dropdown, several choices**          | The same menu, but several choices can be picked.                     | A list of the saved values, as a list of text.                      |
| A choice list (under **Choice lists**) | A menu over the values of a choice list. A list of it allows several. | The chosen value, as text.                                          |

Dates, times and dates with times are single values. The editor does not offer lists of them.

Because flows read these as plain text, you can use them wherever a text input accepts one, for example in a message. A **Date & time** value is stored as UTC, so a flow that shows it to members should format it, for example as a Discord timestamp, instead of pasting the text.

#### Dropdown with your own choices {#dropdown}

Choose **Dropdown** (one pick) or **Dropdown, several choices** (several picks) as the **Type**. Below the type, the **Options** section lists the choices:

- **Label (shown to admins)** is what admins see in the menu. It is optional: without one, admins see the value. A label can be changed at any time, and can be translated.
- **Value (saved)** is what gets saved and what your flows and conditions read. Each value has to be different.
- Click **Add option** for another choice. A dropdown needs at least 1 choice and can have up to 250. Values and labels can be up to 100 characters.
- The **Default value** can only be one of the choices. Add the choices first, then pick it.

Changing a choice's value or removing a choice clears the pick of every server that chose it, and they have to choose again. The editor tells you so before you save. Changing only a label is safe. A choice that a condition uses can't be removed or changed until you update that condition.

If you want to reuse the same choices in several settings, create a **choice list** on the **Server storage** page instead, see [Data storage](/docs/custom-commands/storage#declare). Your choice lists then appear in the **Type** list under **Choice lists**.

#### Show or require a setting only sometimes {#conditions}

A long settings page gets confusing when it shows settings that don't matter right now. A condition makes one setting depend on another setting of the same module, on any page. Open a setting with **Edit option** and use:

- **Visibility**, "Show this setting only when ...": the setting only appears on **Configure** while the condition holds.
- **Required when**, "Make this setting required only when ...": the setting can stay empty unless the condition holds.

Click **Add a condition**, pick a **Setting**, a **Condition** and, where needed, a **Value**. The comparisons are **is on**, **is off**, **is set**, **is empty**, **equals**, **does not equal**, **is one of**, **is none of**, **is greater than**, **is less than** and **includes**. **Add another condition** adds a row, and **How the conditions combine** decides whether **all of these are true** or **any of these is true**. A setting with a condition shows a **Conditional** badge.

Good to know:

- A setting that is hidden is never required, and admins can save without it.
- Hiding a setting does not delete its value. What an admin saved earlier is kept, and your flows still read it. If a flow should ignore a hidden setting, have it check the controlling setting first.
- Conditions that refer to a setting that no longer exists, to themselves, or to each other in a loop are ignored, so the setting is simply shown. The editor lists them under "Some conditions are ignored".
- If you delete a setting that other settings use in a condition, the editor warns you which ones are affected.

#### Using the new types in shared modules {#new-types-requirements}

Date, time, dropdown and condition settings need a bot that is up to date. The editor only offers them when your bot supports them, and the module marks itself as using them when you save. A server whose bot is too old refuses such a module instead of misreading it, so ask its admins to update their bot if installing fails. See [Sharing & the marketplace](/docs/custom-commands/sharing).

### Fill in the settings {#config-values}

On **Configure**, admins set the values for your server and click **Save changes**. Most settings apply right away. Some, like schedules, are only read while your bot starts up, so you're asked "Reload your bot's configuration now?". Click **Reload configuration now** to apply everything at once. If you click **No, thanks**, the page reminds you with **Reload configuration** until you do.

Things that can go wrong here:

- **"Your configuration values could not be saved because they are invalid."** A required setting is empty or a value is outside its limits. The form marks the setting.
- **Values for settings the module no longer has.** If you removed a setting from the layout, its old value can stay behind, and your bot refuses to save the configuration. Remove it with the button next to it, or **Remove all of them**, then save.
- **Save conflict.** Someone else saved the settings while you were editing. Choose **Load the newest version** or **Overwrite with my version**.

### Use settings in your flows {#config-in-flows}

Inside the module's flows, settings show up in three places:

- In the value picker, under **Module settings**. See [Values, variables & messages](/docs/custom-commands/variables).
- In trigger settings that support it, through **Use module setting**. For example, a **Message created** trigger can limit itself to the channels an admin picked, or a **Schedule** can use a schedule an admin picked. The setting has to be of exactly the type the trigger setting needs. If it isn't, the editor says which type to add.
- In the **Cooldown** card, through **Override with a module setting**.

## Example: a welcome module {#example}

Turn the welcome template into a module that admins can set up themselves.

1. Create a module named "Welcome".
2. Under **Configuration**, open **Edit config layout**, click **Add page**, then **Add option**. Name it "Welcome channel", set the **Type** to **Text channel** and save.
3. Switch to **Configure**, pick your channel, and save.
4. Under **Flows**, click **New custom command flow** and pick the **Welcome new members** template.
5. In the **Send message** step, click **Use value** on **Channel** and pick "Welcome channel" under **Module settings**.
6. Save the flow and turn it on.

Admins can now change the channel on the module's **Configure** tab, and the flow follows without being edited.

## Example: a welcome message admins can write {#example-message}

Building on the example above, let admins write the welcome text themselves, with the new member's mention in it.

1. In **Edit config layout**, add an option "Welcome message" with the **Type** **Message**.
2. Under **Parameters**, click **Add parameter**. Name it `member` and describe it, for example "Mention of the new member". Save the layout.
3. On **Configure**, write the message, for example "Welcome %member%, glad you're here!", and save.
4. In the flow, click **Use value** on the **Message** input of **Send message** and pick "Welcome message" under **Module settings**.
5. Below the message input, **Message parameters** now says "This message declares %parameters%. Fill in a value for each." and shows a row for `member`. Set it with **Use value** to the **Mention** of the new **Member**.
6. Save. When someone joins, `%member%` turns into their mention.

If an admin removes a parameter's `%name%` from the message, nothing breaks: the value just isn't shown. If you delete the parameter from the layout, the sending step shows "this message no longer declares it". Remove the leftover row there.

## Example: a setting that only shows when needed {#example-conditions}

Building on the welcome module, let admins choose how members are greeted, and ask for a role only when it is needed.

1. In **Edit config layout**, add an option "Greeting style". Set the **Type** to **Dropdown**. Under **Options**, click **Add option** and enter the label "Message in channel" with the value `channel`, then add "Give a role" with the value `role`. Pick `channel` as the **Default value**.
2. Add an option "Welcome role" with the **Type** **Role**. Open its **Required when** section, click **Add a condition**, pick the setting "Greeting style", the condition **equals** and the value "Give a role".
3. Open **Visibility** on "Welcome role" too, and use the same condition, so the setting only appears when it matters. Save the layout.
4. On **Configure**, "Welcome role" is hidden while "Greeting style" is on "Message in channel". Switch it to "Give a role", the role setting appears, and it has to be filled in before you can save.
5. In the flow, use the value picker to read "Greeting style" and "Welcome role" under **Module settings**, for example to decide whether to post or to add the role.

## Templates {#templates}

When you create a flow, **Start from a template** offers ready-made flows. Each one is created as a draft, so you can look at it and adjust it before you turn it on.

| Template                | What it does                                                                                                                        |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Blank flow**          | Starts from scratch with an empty flow.                                                                                             |
| **Greeting responder**  | Replies in the same channel when someone sends "!hello".                                                                            |
| **Welcome new members** | Greets new members with a personal message in a channel of your choice.                                                             |
| **/warn command**       | Warns a member with a user and a reason, counts their warnings in storage and DMs them, with a fallback if DMs are closed.          |
| **/remind command**     | Lets members schedule a reminder. A second flow, "Deliver reminder (scheduled)", is created with it and sends the DM when it's due. |

Templates work the same on the overview and inside a module. Some of them use channels or storage fields you still have to pick or create. The **Issues** tab tells you what's missing.

Some templates need setup before they can be turned on:

- **Welcome new members** sends to a placeholder channel. Pick your channel in its **Send message** step.
- **/warn command** counts warnings in a storage field called `warnings`. If you don't have it, the **Issues** tab flags it, and you can create the field from the editor.
- **/remind command** creates two flows. Turn both on.

For complete systems built by other people, browse the [marketplace](https://scnx.app/marketplace).

## Duplicate and delete a module {#duplicate-delete}

**Duplicate** copies the module with all of its flows, its settings and its storage fields. The data your flows stored is not copied. The copy starts disabled. Turn the original off before you turn the copy on, or both react to the same commands and events.

**Duplicate** can also fail: when your server already has as many modules as it can hold, when the copy would take your server over its flow limit, or when the module doesn't pass its checks right now. The message tells you which. Flows that can't be switched on in the copy are kept as drafts, and a note says how many.

**Delete** removes the module and every flow in it. Type the module's name exactly to confirm: the **Delete module** button stays greyed out until it matches. You can't undo this from the dashboard. To stop a module for now, switch it to **Disabled** instead.

Apps you installed from the marketplace can't be duplicated. Install the app again to get a second copy.

## Move modules between servers {#import-export}

There is no file export or import for modules yet. To use a module on another server, publish it to the marketplace, even as an unlisted app that only people with the link can find, and install it there. See [Sharing & the marketplace](/docs/custom-commands/sharing).

Within your own server, you can copy single steps between flows with `Ctrl+C` and `Ctrl+V`. See [Edit, move and organize steps](/docs/custom-commands/flows#edit-steps).

## Common mistakes {#mistakes}

| What happens                                                | Why, and how to fix it                                                                                             |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| A module setting doesn't show up in the value picker        | The flow isn't in this module, or the setting's type doesn't fit the input. Loose flows can't use module settings. |
| **Use module setting** says "only inside a module"          | The flow is a loose flow. Create it inside a module instead.                                                       |
| A changed schedule or setting has no effect                 | It's only read while your bot starts up. Click **Reload configuration**.                                           |
| Commands react twice after duplicating                      | The original and the copy are both enabled. Disable one of them.                                                   |
| A button in a module setting's message can't find your flow | Module flows can only be linked from that module's own messages and steps.                                         |
