---
title: "Secret Santa module: commands and settings"
sidebar_label: "Secret Santa"
description: "Reference for the Secret Santa module: signup, draw, handover modes, gift messages, dates, /secret-santa commands, editable messages and configuration problems."
---

# Secret Santa

Run a Secret Santa on your server: members sign up, get a giftee drawn at random, and hand over their gifts with anonymous gift messages or sent and received buttons.

<ModuleOverview moduleName="wichteln" />

If you'd rather watch than read, here's the video:

<Video url="https://youtu.be/IhWhnwTBtVY" />

## Features {#features}

- Members join with a button on a signup message and write a letter with their wishes, hobbies and things to avoid.
- Every participant gets exactly one giftee and is the giftee of exactly one other member. Nobody draws themselves.
- The round starts by itself at a date you set, or manually with `/secret-santa start`. Until then, the bot shows a "starts at" message with a live countdown.
- The draw happens automatically at a date you set, or manually with `/secret-santa draw`.
- After the draw, every Secret Santa receives a private message with the giftee and their letter.
- Three handover modes: anonymous gift messages only (default), gift messages together with sent and received buttons, or only the sent and received buttons.
- Optional letter requirement and gift reminders. The round is anonymous from start to finish by default, and an optional post at the end lists who gifted whom.
- Members who leave are replaced in the gift chain automatically.
- Every text, button label and message is editable.
- The module is opt-in: nothing happens until an admin starts a round with `/secret-santa start` or you set a start date.

## Setup {#setup}

1. Enable the module in [your SCNX dashboard](https://scnx.app/glink?page=bot/modules?query=wichteln%26ref=scnx-app-docs).
2. Open the [configuration](#configuration-config) and select the "Secret Santa Channel". The bot needs the "View Channel", "Send Messages" and "Embed Links" permissions there.
3. Optionally set the [dates](#dates), a "Log Channel", "Reveal gift senders" with a "Reveal channel" if you want the sender list published, and the texts in the [messages](#configuration-messages) (for example the optional budget in "Budget Text").
4. Start a round with `/secret-santa start`, or set the "Start" date and the bot opens the sign-up by itself. The bot posts the signup message in the Secret Santa channel.

The module notices members who leave the server right away, see [Members who leave](#repair).

## Usage {#usage}

### Start {#start}

A round starts in one of two ways:

- **Manually:** `/secret-santa start` opens the sign-up right away. If a round is already scheduled, the command starts it now.
- **Automatically:** set the "Start" date. Until then, the bot posts a "starts at" message with a live countdown in the Secret Santa channel. At the start time, the same message turns into the signup message.

A few things to know about the automatic start:

- The Secret Santa Channel needs to be set and usable. If it isn't, nothing is posted, the problem is reported in the log channel, and the bot tries again.
- Every start date starts one round. Set a new date for the next round.
- No round is scheduled or started while another round is running.
- If you change the date while the round is scheduled, the countdown moves with it. If you clear it, the scheduled round is cancelled.
- Members cannot join the scheduled round. They can join once the sign-up has opened.

### Signup {#signup}

The signup message shows the rules, the signup deadline and the number of participants, and the budget if you have set one. Members use the buttons below it:

- **Join** adds the member to the round.
- **Write letter** opens a window where the member writes their letter. The letter can be changed until the draw.

When a member presses **Join**, they get a private confirmation with the buttons **Write letter** and **Leave**. To leave before the draw, a member presses **Join** again and then **Leave**.

If the signup message is deleted by accident, the bot posts it again.

Joining is possible until the signup deadline, or until the draw if you have not set a deadline. Members need to allow direct messages from server members, otherwise the bot cannot reach them.

Other members cannot see the letter. After the draw, only the member's Secret Santa receives it by direct message.

### Draw {#draw}

At least 3 participants are needed. If there are fewer, the round is cancelled. The draw runs automatically at the configured draw date. If you leave the draw date empty, the round is drawn only when an admin runs `/secret-santa draw`.

If "Require Letter" is enabled, members without a letter receive a warning about a day before the automatic draw. Members who still have no letter at the draw are left out and are told so by a direct message.

### Handover modes {#delivery-modes}

The "Handover mode" setting in the [configuration](#configuration-config) decides how gifts are handed over. The default is **Only gift message**.

| Mode                          | What members can do                                                                                                                                             | What the bot does                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Only gift message (default)   | Send an anonymous gift message with **Send a gift message**. There are no sent or received buttons.                                                             | Holds the gift messages and delivers them at the gift delivery time.                             |
| Gift message and off-platform | Send a gift message, and also mark the gift as sent with **Gift sent**. The giftee then gets a **Gift received** button.                                        | Delivers the gift messages at the gift delivery time and keeps track of sent and received gifts. |
| Only off-platform             | Mark the gift as sent with **Gift sent**, and the giftee confirms with **Gift received**. There are no gift messages. Gifts are handed over outside of Discord. | Keeps track of sent and received gifts only.                                                     |

The placeholder `%modeHint%` in the draw, new giftee, reminder and drawn dashboard messages shows a short explanation for the current mode. A custom text without `%modeHint%` simply does not show it.

You can switch the mode while a round is running:

- New messages use the buttons of the new mode. Buttons in older direct messages that the new mode no longer has tell the member that the function is turned off.
- Gift messages and sent and received marks that already exist are kept. In "Only off-platform", gift messages are not delivered, but they are delivered again if you switch back before the gift delivery time.
- If your server saved the default message texts earlier, reset the draw message, reminder message, new giftee message and drawn dashboard to the new defaults to get the new wording.

### Gifting {#gifting}

After the draw, every Secret Santa gets a direct message with their giftee and the letter, and a short explanation of how to hand over the gift in the current mode. The **Show my giftee** button on the dashboard message shows the giftee again. Depending on the mode:

- **Only off-platform and Gift message and off-platform:** the Secret Santa presses **Gift sent** in the direct message. The giftee receives a direct message with a **Gift received** button and presses it to confirm.
- **Only gift message and Gift message and off-platform:** the Secret Santa sends a gift message, see [Gift messages](#gift-messages).

If you set "Reminder days before delivery", Secret Santas who have not handed in their gift yet receive a reminder that many days before the gift delivery.

### Gift messages {#gift-messages}

In the modes "Only gift message" and "Gift message and off-platform", Secret Santas can send their giftee an anonymous message, and optionally a file, through the bot. The bot holds it and delivers it to the giftee at the gift delivery time. It is one way only: the giftee cannot answer through the bot. In "Only off-platform" the feature is hidden and nothing is delivered.

- **Where:** the **Send a gift message** button is on the dashboard message next to "Show my giftee", in the draw message and in the reminder message. It can be used until the gift delivery.
- **The form:** it asks for a message of up to 1500 characters. If SCNX file storage is available on your bot, the form also has an optional file field for one file of up to 8 MB. Secret Santas can open the form again and change the message or the file until the gift delivery.
- **Files:** programs, scripts and web pages are not accepted. The file name and content are visible to the giftee, so Secret Santas should not include anything that identifies them. After the round, the files stay in your server's SCNX library.
- **Delivery:** at the gift delivery date, the giftee receives a direct message with the message and the link to the file. If the giftee cannot be reached by direct message, they can press **View my gift** on the dashboard message instead.
- **Anonymity:** the delivery never contains the sender, so the giftee does not learn who sent it through the bot. Keep in mind that the optional sender list shows who gifted whom if you switch on "Reveal gift senders". With `/secret-santa submission user:<User>`, members with the "Manage Server" permission can look up what a member received and sent, and whether it was delivered. Secret Santas are told that moderators can look it up.
- **Members who leave:** if a giftee changes because the gift chain is repaired, the Secret Santa's gift message that was not delivered yet is deleted, because it was written for someone else. The Secret Santa is asked to write a new one.

The gift messages are deleted 30 days after the round ends, together with the other round data.

### Gift delivery and end of the round {#reveal}

The round is anonymous from start to finish by default. At the gift delivery date, the bot delivers the gift messages (not in "Only off-platform") and the round finishes. The dashboard message then shows the closing text with the totals of sent and received gifts. Nothing is posted publicly and nobody learns who gifted whom. Moderators can still look submissions up with `/secret-santa submission`. Without a gift delivery date, the round finishes 14 days after the draw.

If you want to publish who gifted whom, switch on "Reveal gift senders" and pick a "Reveal channel". Then, after the gift messages are delivered, the bot posts a message in the reveal channel that lists who gifted whom, followed by the totals of sent and received gifts. The pairs are public in that channel. The texts of the post are in the message group "Reveal of senders" and are only used while "Reveal gift senders" is on.

If you used the reveal post in an earlier version, switch on "Reveal gift senders" to keep posting it. The old "Reveal" date is now called "Gift delivery" and keeps its value.

### Members who leave {#repair}

If a member presses "Leave", is removed by an admin or leaves the server after the draw, the bot repairs the gift chain: the Secret Santa of the missing member gets the missing member's giftee, and both sides are told by a direct message. If fewer than 3 participants remain, the round is cancelled. Before the draw, a member who leaves the server is simply removed from the sign-ups.

After the draw, **Leave** asks for a confirmation first, because the change cannot be undone and affects other members.

The bot notices that a member left the server through the **Server Members Intent**, which SCNX switches on during setup. If it was switched off later, the bot catches up the next time it checks the participants, at the latest at the draw. You can also remove a member at any time with `/secret-santa kick`.

### Dates {#dates}

The start, the sign-up deadline, the draw and the gift delivery are each set with one date and time field. The times are read in the timezone of your server (the bot timezone). Every date includes the year, so set the real dates for each round. A date you leave empty is not used.

- **Start:** the bot opens the sign-up at this time, see [Start](#start). Leave it empty to start manually with `/secret-santa start`.
- **Sign-up Deadline:** members can no longer join afterwards, and the dashboard switches to a closed message. Members can still write or edit their letter and leave until the draw. Without a deadline, members can sign up until the draw.
- **Draw:** the bot draws automatically at this time. Leave it empty to draw only manually with `/secret-santa draw`.
- **Gift delivery:** the gift messages are delivered at this time and the round ends. With "Reveal gift senders" on, the sender list is published then. Leave it empty to end the round 14 days after the draw.

Every automatic step runs at its set time. If the bot was offline then, it catches up as soon as it is back. A date that is already in the past runs as soon as you save the configuration.

## Commands {#commands}

<SlashCommandExplanation />

All commands require the "Manage Server" permission. The command name follows the language of your bot: bots set to German use `/wichteln`, bots in every other language (default: English) use `/secret-santa`. The subcommands are named the same everywhere.

| Command                                | Description                                                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/secret-santa start`                  | Starts a new round and posts the signup message in the Secret Santa channel. A scheduled round is started now.                                    |
| `/secret-santa draw`                   | Draws the giftees now, without waiting for the draw date.                                                                                         |
| `/secret-santa cancel`                 | Cancels the current round, scheduled or running.                                                                                                  |
| `/secret-santa kick user:<User>`       | Removes a member from the round. After the draw, the gift chain is repaired.                                                                      |
| `/secret-santa submission user:<User>` | Shows the gift messages that a member received and sent in the current or most recent round, with the sender, the giftee and the delivery status. |

Only one round can be active at a time. A scheduled round counts as active.

## Configuration {#configuration}

### Configuration {#configuration-config}

In this configuration file, you can set up the channels, dates and rules of the Secret Santa. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=wichteln%7Cconfigs/wichteln).

| Field                           | Description                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Secret Santa Channel            | Channel where the signup message is posted. Members join, write letters and hand over gifts here.                                                                                                                                                                                                                                                                  |
| Reveal gift senders             | When on, the bot publishes a post listing who gifted whom in the Reveal channel at the gift delivery time. When off (default), the round is anonymous from start to finish and nothing is posted publicly. Moderators can still look submissions up.                                                                                                               |
| Reveal channel                  | Channel where the post listing who gifted whom is published. Only shown while "Reveal gift senders" is on.                                                                                                                                                                                                                                                         |
| Log Channel                     | Optional channel that receives a log line for joins, leaves, sent and received gifts, kicks, cancellations and the draw. Log lines do not name who gifts whom unless you add the participant placeholders to the sent and received log texts.                                                                                                                      |
| Require Letter                  | If enabled, only members who wrote a letter before the draw take part. Members without a letter get a warning about a day before the draw and are left out if they still have none at the draw.                                                                                                                                                                    |
| Handover mode                   | How gifts are handed over, see [Handover modes](#delivery-modes). "Only gift message" (default): anonymous gift messages delivered by the bot. "Gift message and off-platform": gift messages plus buttons to mark a gift as sent and received. "Only off-platform": no gift messages, only the sent and received buttons. You can switch the mode during a round. |
| Reminder days before delivery   | Days before the gift delivery on which Secret Santas who have not handed in their gift yet receive a reminder. 0 disables the reminder.                                                                                                                                                                                                                            |
| Start                           | The bot posts a "starts at" message right after you save and opens the sign-up by itself at this time, no command needed. Leave empty to start manually with /secret-santa start.                                                                                                                                                                                  |
| Show rules before sign-up opens | When on, the rules are already shown under the "starts at" message while the round is scheduled. When off (default), they appear once sign-up is open.                                                                                                                                                                                                             |
| Sign-up Deadline                | Sign-up closes at this time. Leave empty for no deadline.                                                                                                                                                                                                                                                                                                          |
| Draw                            | The draw runs automatically at this time. Leave empty to draw manually with /secret-santa draw only.                                                                                                                                                                                                                                                               |
| Gift delivery                   | The moment gift messages are delivered and the round ends. When "Reveal gift senders" is on, the sender list is published then. Leave empty to end the round 14 days after the draw.                                                                                                                                                                               |

### Messages {#configuration-messages}

In this configuration file, you can edit every text of the module. Open it in your [dashboard](https://scnx.app/glink?page=bot/configuration?file=wichteln%7Cconfigs/wichteln-messages). The following placeholders can be used, written with a percent sign in front, for example `%giftee%`. Each message lists the placeholders it supports in the dashboard.

| Message group     | Contents                                                                                                                                                                                                                                                            | Placeholders                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Dashboards        | The scheduled, signup, closed signup, drawn, finished and cancelled messages in the Secret Santa channel, plus the rules and the optional budget. The budget is empty by default. Write it in "Budget Text" and add `%budget%` to the messages that should show it. | `%budget%`, `%deadline%`, `%draw%`, `%start%`, `%relative%`, `%count%`, `%sent%`, `%received%`, `%modeHint%`, `%server%`       |
| Buttons           | Labels of the Join, Letter, Leave (with its confirm and cancel buttons), Giftee, Sent and Received buttons and the letter window.                                                                                                                                   | none                                                                                                                           |
| Gift messages     | The Send a gift message and View my gift buttons, the handover mode hints, the form texts, the delivery message to the giftee, the replies of Secret Santas and giftees and the texts of the moderator lookup.                                                      | `%delivery%`, `%max%`, `%message%`, `%file%`, `%fileName%`, `%fileUrl%`, `%user%`, `%santa%`, `%giftee%`, `%status%`, `%time%` |
| Direct messages   | The draw message, sent and received notices, letter warnings, reminders, repair notices and removal notice.                                                                                                                                                         | `%giftee%`, `%letter%`, `%budget%`, `%deadline%`, `%modeHint%`, `%repairNote%`, `%server%`                                     |
| Replies           | Short private answers when members or admins press a button or use a command.                                                                                                                                                                                       | `%giftee%`, `%letter%`, `%count%`, `%user%`, `%server%`                                                                        |
| Reveal of senders | The sender list post and the totals message, only used while "Reveal gift senders" is on. Leave the totals empty to skip it.                                                                                                                                        | `%pairs%`, `%count%`, `%sent%`, `%received%`                                                                                   |
| Log               | Lines for joins, leaves, sent and received gifts, removals, cancellations and the draw. By default, sent and received lines do not name anyone, so the pairs stay secret.                                                                                           | `%user%`, `%count%`, and optionally `%santa%` and `%giftee%` in the sent and received lines                                    |
| Problems          | The texts of the configuration problems: the refusal when a round cannot be started, the warnings and the description of each problem.                                                                                                                              | `%setting%`, `%problem%`, `%warnings%`, `%detail%`, `%channel%`, `%permissions%`                                               |

## Troubleshooting {#troubleshooting}

### Configuration problems {#config-problems}

The module checks your configuration when the bot starts, when you save the configuration, when you use `/secret-santa start` and at every scheduled step of a round. If a setting stops it from doing something, it tells you instead of staying silent.

- `/secret-santa start` refuses to start a round when the "Secret Santa Channel" is not set, cannot be found or is missing permissions. The private reply names the setting and what is wrong. Other problems are shown in a second private message after the round was started.
- In the "Log Channel", each problem is posted once. It is only posted again if you fix the problem and it comes back.
- On SCNX bots, current problems are also shown in the dashboard under the issues of your bot. They disappear once you have fixed them.

| Problem                                                                                  | Consequence                                                     |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Secret Santa Channel not set, not found or missing permissions                           | The round cannot be started.                                    |
| Reveal gift senders on, but no Reveal channel, or the channel cannot be used             | The sender list is not posted.                                  |
| Reminder days before delivery set, but no gift delivery date                             | No gift reminders are sent.                                     |
| Gift messages on (handover mode with gift messages), but SCNX file storage not available | Gift messages are text only. Only shown when you start a round. |
| Require Letter enabled, but no draw date                                                 | Members get no letter warning before the draw.                  |
| No draw date                                                                             | The draw is not automatic. Use `/secret-santa draw`.            |
| No signup deadline                                                                       | Members can sign up until the draw.                             |
| Dates in the wrong order                                                                 | A step can run before the one it should follow.                 |
| Sign-up Deadline is already in the past when the round starts                            | The round cannot be started. Change or clear the deadline.      |
| Draw or Gift delivery date is already in the past when the round starts                  | The step runs as soon as you save the configuration.            |
| Log Channel not found or missing permissions                                             | Log lines are lost.                                             |
| Automatic draw with fewer than 3 participants                                            | The round is cancelled.                                         |

You can edit all of these texts in the "Problems" group of the [messages](#configuration-messages).

<details>
    <summary>The signup message is not posted</summary>
    <ul>
        <li>If the bot names a setting when you use <code>/secret-santa start</code>, fix it as described in <a href="#config-problems">Configuration problems</a>.</li>
        <li>Make sure a "Secret Santa Channel" is set in the configuration.</li>
        <li>With a "Start" date, the message appears right after you save the date. A date more than 7 days in the past is ignored.</li>
        <li>Ensure the bot has the "View Channel", "Send Messages" and "Embed Links" permissions in that channel.</li>
        <li>Only one round can be active. Cancel the current round with <code>/secret-santa cancel</code> first.</li>
    </ul>
</details>
<details>
    <summary>A member did not get their direct message</summary>
    <ul>
        <li>The member must allow direct messages from server members. If the draw message or a repair message cannot be delivered, this is only reported in the Log Channel, if you set one.</li>
        <li>The member can press "Show my giftee" on the dashboard message at any time to see their giftee again.</li>
        <li>In the modes with a "Gift sent" button, if a Secret Santa presses it and the giftee cannot be reached by direct message, the gift is not marked as sent and the Secret Santa is told to try again later.</li>
    </ul>
</details>
<details>
    <summary>A member who left the server is still in the round</summary>
    <ul>
        <li>The bot notices departures through the Server Members Intent. If it was switched off later in the Discord Developer Portal, the member is removed the next time the bot checks the participants, at the latest at the draw.</li>
        <li>You can also remove a member at any time with <code>/secret-santa kick</code>.</li>
    </ul>
</details>
<details>
    <summary>The round was cancelled at the draw</summary>
    <ul>
        <li>At least 3 participants are needed. With "Require Letter" enabled, members without a letter do not count.</li>
    </ul>
</details>
<details>
    <summary>The sender list is not posted</summary>
    <ul>
        <li>The sender list is off by default. Switch on "Reveal gift senders" and set a "Reveal channel" in the configuration.</li>
        <li>Ensure the bot can send messages in the reveal channel.</li>
    </ul>
</details>

## Stored data {#data-usage}

The following data is stored about every participant:

- The Discord user ID of the participant and of their giftee
- The letter the participant wrote
- Whether the gift was sent and received, and whether a reminder was sent
- Whether the participant was removed from the round
- Metadata about the entry (date when created and last updated)

The following data is stored about every round:

- The year, the phase of the round, the start time it was created for and the signup message
- The time of the draw and the end of the round

The following data is stored about every gift message:

- The Discord user ID of the Secret Santa and of the giftee
- The message, and the link, name and size of the file if there is one
- When it was sent, when it was delivered and whether the delivery failed
- Metadata about the entry (date when created and last updated)

The files themselves are stored in your server's SCNX library and are not deleted with the round.

The data of a round is deleted automatically 30 days after the round ends. To remove all data stored by this module right away, [purge the module database](/docs/custom-bot/additional-features#reset-module-database).
