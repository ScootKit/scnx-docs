---
sidebar_position: 6
toc_max_heading_level: 3
title: "SCNX messages explained: payment, account, server"
sidebar_label: "Messages explained"
description: "What SCNX dashboard messages mean, from declined payments and pending changes to a disabled account or a flagged server, and what to do next."
---

# What does this SCNX message mean?

Search this page for the text you see in the dashboard. Each entry says what the message means, what you can do and when to write to us.

**Contact:** [Open a billing ticket](https://scnx.app/user/support/new) or email [billing@scnx.xyz](mailto:billing@scnx.xyz) for payments, [scnx.app/help](https://scnx.app/help) for everything else. Send the exact message, your server and, for payments, the date and amount.

## Payment messages {#payments}

### "Bank transfer is unavailable for your account because a previous invoice went unpaid." {#bank-transfer}

The same message can read "Bank transfer is disabled for your account ...". An earlier invoice wasn't paid, so bank transfer isn't offered to your account at the moment.

Pay by card or SEPA direct debit, or contact our billing team to get bank transfer enabled again.

### "You are unable to use payments at this time" {#payments-unavailable}

Payments are blocked for your SCNX account, so trying another card won't help. [Contact our billing team](https://scnx.app/user/support/new) so we can look at it.

### "Your payment was declined" {#declined}

Nothing was changed and you were not charged. Update your payment method and try again. More reasons for declined cards: [My card was declined](/docs/scnx/account-and-billing/faq#no-reason-decline).

### "Your bank needs you to confirm this payment" {#bank-confirm}

Nothing has changed yet. Use **Complete payment** and finish the confirmation. Your upgrade or the new servers follow right after. If this keeps happening, contact our support team.

### "A SEPA direct debit payment for this server is already being processed" {#sepa-processing}

Don't pay again, not even by card. Direct debits can take a few business days. Your purchase activates on its own once the payment has arrived, and you can follow it under your [payment history](https://scnx.app/user/payments).

### "A payment for this server is already being processed" {#plan-processing}

Some places show it as "A plan purchase for this server is currently processing. Please wait a moment and try again." A payment for this server is running, so nobody should start a second one, including another team member or friend. It usually completes within a few minutes. Check the payment history, then try again. If it stays like this, contact our billing team.

### "An earlier payment for this server is still open" {#open-payment}

Open your [payment page](https://scnx.app/user/payments) and finish or cancel the open payment, then try again. **Don't cancel a bank transfer you have already sent**, because the money can't be matched to your purchase then.

### "Your credit balance can only be used for one payment at a time." {#credit-balance}

An earlier payment that uses your credit balance is still running or open. Wait until it is complete, or finish or cancel it on your [payment page](https://scnx.app/user/payments). SEPA direct debits can take a few business days.

### "Payment received, setup delayed" {#setup-delayed}

We have your money, but setting up the upgrade or the new servers failed. Our team has been notified and will fix it. **Don't pay again** and don't cancel the subscription. You can [contact our billing team](https://scnx.app/user/support/new) if you want to ask about it.

### "You have a change waiting for payment" {#change-waiting}

Also shown as "An earlier change to this subscription is still waiting for its payment." Complete that payment first, then you can make more changes. If you don't pay, the waiting change is dropped automatically after about a day.

### "Nothing is charged today" {#nothing-today}

When you upgrade or add servers, the dialog tells you before you confirm whether you are charged today or with your next regular payment. Small amounts are not charged separately. If it shows "Includes ... for the rest of your current billing period", you pay that part **even if you cancel before the next payment date**.

### "You pay this subscription by standing order" {#standing-order}

Adding servers or changing the plan goes through our billing team for standing orders. [Contact our billing team](https://scnx.app/user/support/new). We set it up and tell you the new amount for your standing order.

## Cancelling and renewing {#subscription}

### "Your latest invoice has not been paid yet - this means that your subscription will end immediately." {#ends-immediately}

If you cancel now, the subscription ends at once and the server drops to our Starter plan. If you already started a payment for that invoice, wait up to 4 business days for it to arrive before you cancel.

### I cancelled and changed my mind {#renew}

Until the subscription expires, you don't need a new one. Open your [payment page](https://scnx.app/user/payments), manage the subscription and click **Renew subscription**. It then keeps renewing.

### "No server uses this subscription any more, so it can't be renewed here." {#no-server}

To use the subscription for another server, [contact our billing team](https://scnx.app/user/support/new).

## Server messages {#server}

These appear when a server can't use SCNX. Check your email and Discord direct messages for the reason, too.

### "got flagged and can't be used" {#flagged}

The page shows the reason below this headline. Where it offers **Appeal this decision**, use it if you think the decision is wrong, and describe your case. See also [My server was banned or flagged](/docs/scnx/guilds/faq#banned).

### "Accept flag and delete server data" {#accept-flag}

:::danger
**This is not a fresh start.** Deleting accepts the decision, removes all data about the server, blocks the server from SCNX permanently and takes away the option to appeal.
:::

Appeal first if you want to keep using SCNX on this server.

### "We're transferring your server's data" {#data-transfer}

Our team is moving some of your server's data, so the server can't use SCNX for that time. This usually takes up to 24 hours. We keep you informed in your ticket. Don't delete anything in the meantime.

### "The server owner changed." {#owner-changed}

After a change of ownership, SCNX stays off until the new owner agrees. The new owner logs in to SCNX, opens the server and chooses **Continue using SCNX** or **Delete all data about this server & stop using SCNX**. Data is only deleted if you choose that.

### "This server is commercial - Commercial usage requires the Professional Plan" {#commercial}

Commercial servers need our [Professional plan](/docs/scnx/guilds/plans#features). Your email or direct messages say why the server was categorised as commercial. Upgrade, or appeal if you think this is wrong.

### "We couldn't delete your server automatically." {#delete-failed}

Open the support form from that message and ask our compliance team to delete the server.

## Account messages {#account}

### "Your SCNX Account has been disabled!" {#account-disabled}

While your account is disabled, you can't use SCNX, your servers on SCNX are disabled and their bots are not reachable. The screen names a reason and how to reach us. [Open a support ticket](https://scnx.app/help) to appeal or ask, or email [compliance@scnx.xyz](mailto:compliance@scnx.xyz). We can't promise that an account is enabled again.

| Reason shown                                       | What you can do                                                                                                                                                         |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Your account was involved in fraudulent payments" | Contact us and explain what happened, for example a payment you disputed with your bank.                                                                                |
| "Your account was reported as compromised"         | This is a temporary, precautionary suspension, nothing is deleted by it. Contact us to get access back, and secure your Discord and email accounts (new password, 2FA). |
| "The user of your account seems to be underage"    | Follow the steps on the screen to contact us.                                                                                                                           |
| "Your account deletion has been confirmed"         | A confirmed deletion can't be stopped or undone. Once it is finished, you can log in again and start with a new account.                                                |
| Any other reason                                   | Use the appeal option on the screen.                                                                                                                                    |

### "You are going to fast" {#rate-limit}

You sent many requests in a short time. This is a temporary limit, not a flag on your account. Wait for the time shown; the dashboard then retries.

### Your support pin {#support-pin}

The support pin is on the [help page](https://scnx.app/help). Together with your user ID, it lets someone ask our support for significant changes on your account, so only share it in a support ticket or email to us. We never ask you for it first. **Posted it somewhere public?** Delete the post and click **Revoke support pin** on the help page. The old pin stops working.

### Data export: "Incorrect password" or "Link expired" {#data-export}

Check the password you got through the separate channel before trying again. The link stops working after too many wrong attempts. If it has expired or stopped working, ask [compliance@scnx.xyz](mailto:compliance@scnx.xyz) for a new export.
