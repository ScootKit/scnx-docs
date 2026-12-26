---
sidebar_position: 3
title: "Sites custom domains: DNS records and status"
description: Connect your own domain to your SCNX site - the two DNS records you need, how to add them at your provider, and how verification works.
sidebar_label: "Custom domains"
---

# Custom domains

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites is an early-access preview - available for servers whose owner or a trusted admin has the ScootKit Membership Early Access perk. The feature is still evolving based on feedback, and Membership is what unlocks it. Your SCNX plan is separate and unchanged." />

:::caution This documentation is changing during the beta
SCNX Sites is in active beta, and we're changing a lot of things as we go. We'll be reworking this documentation once the current beta cycle wraps up, so some details on this page may be outdated in the meantime.
:::

Every SCNX site comes with a free address that ends in `scnx.site`, like `my-community.scnx.site`. If you own your own domain, you can connect it so your site is reachable at your own address too, for example `www.example.com`.

This page walks through the whole setup. It is the most fiddly part of Sites, so take it step by step and you will be fine.

**In short:** add your domain on the **Domains** page, create a CNAME and a TXT record at your DNS provider, click **Verify**, and publish your site.

## The Domains page {#domains-page}

![The Domains page with a custom domain waiting for its CNAME and TXT records](@site/docs/assets/sites/en/domains.png)

Open **Domains** in the Sites menu of your server's dashboard. It has four parts:

- **Your scnx.site address** at the top, with buttons to copy or open it.
- **Custom domains**, where you connect your own domains.
- **Redirects**, below your domains. See [Redirects](/docs/sites/small-features#redirects).
- **Embeds** at the bottom. See [Embeds](#embeds).

Everyone with access to the site can see this page. Adding, checking and removing custom domains needs the **Domains, rollback & delete** permission (or **Website Administrator**). If you only have **Edit & publish website**, you can still see your domains and their DNS records. See [Who can edit a site](/docs/sites/intro#permissions).

## Your free address vs. a custom domain {#free-vs-custom}

- **Your scnx.site address** works the moment you publish your site. There is nothing to set up. If we offer more than one ending, you can pick yours under **Address ending**. The change takes effect right away, without a publish, and links that use another of our endings forward visitors to the one you picked.
- **A custom domain** is a domain you already own, bought from a provider like Cloudflare, Namecheap, GoDaddy, IONOS and so on. To use it, you add two DNS records at that provider so your domain points at our servers.

You can connect more than one custom domain to a site, up to a limit the dashboard tells you about when you reach it. Your free address keeps working alongside them.

## The two records you need {#the-two-records}

Connecting a domain needs **both** of these DNS records. One on its own is not enough.

| Record              | Purpose                                                                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **CNAME** (routing) | Points your domain at our servers so we can serve your site and get an HTTPS certificate for it. Its value is always `sites.scnx.app`. |
| **TXT** (ownership) | Proves the domain is really yours. Its name starts with `_scnx-verify.` and its value contains a code that is unique to your domain.   |

For `www.example.com`, the two records look like this:

| Type  | Name                           | Value                                 |
| ----- | ------------------------------ | ------------------------------------- |
| CNAME | `www.example.com`              | `sites.scnx.app`                      |
| TXT   | `_scnx-verify.www.example.com` | `scnx-site-verification=` + your code |

The dashboard shows you the exact **Name** and **Value** for both records, with a copy button on each. Always copy them from your own dashboard: the TXT code is unique to your domain.

:::warning Both records are required
A domain only goes active once **both** the CNAME and the TXT record are in place and have spread across DNS. If you add only one, verification keeps failing and tells you which record is still missing.
:::

:::tip Use a subdomain like www
Connect a subdomain such as `www.example.com` or `join.example.com`. This works with every DNS provider. A bare root domain like `example.com` only works when your DNS is hosted at Cloudflare. See [Root domains](#root-domains).
:::

## Root domains (like example.com) {#root-domains}

A root domain, also called a bare or apex domain, is the plain `example.com` without anything in front. DNS does not allow a normal CNAME record there, so it only works at DNS providers that offer **CNAME flattening**. For now we support root domains **only when your DNS is hosted at Cloudflare**.

- **Your DNS is at Cloudflare.** The dashboard labels the routing record **ALIAS** for a root domain. Add `example.com` in the dashboard as usual. At Cloudflare, create a **CNAME** record with **Name** `@` and **Target** `sites.scnx.app`, set it to **DNS only** (grey cloud), and add the TXT record as for any other domain. Cloudflare flattens the CNAME automatically.
- **Your DNS is somewhere else.** When you add a root domain, the dashboard tells you it can't be connected directly and offers to connect `www.example.com` instead. Do that, then redirect the root domain to it as described below. You can also move your DNS to Cloudflare (it is free) and add the root domain afterwards.

### Redirect example.com to www {#redirect-to-www}

Once `www.example.com` is connected, make visitors who type `example.com` end up there. This is done at the provider where you manage the domain, not in SCNX. Look for a feature called **Forwarding**, **Redirect** or **Domain forwarding**, and set it up like this:

- **Destination:** `https://www.example.com`
- **Type:** permanent (301)
- **Masking:** off. Don't use "forward with masking", it breaks your site.

Where to find it:

- **GoDaddy:** open the domain's DNS page and use **Forwarding**.
- **Namecheap:** open **Domain List → Manage**, then **Redirect Domain**.
- **IONOS and others:** look in the domain's settings for a redirect or forwarding option.

Test both `http://example.com` and `https://example.com` afterwards. Some providers only redirect the HTTPS version if you enable it or pay for it.

## Step by step {#steps}

1. Open **Domains** in the Sites menu.
2. Under **Custom domains**, type your domain (for example `www.example.com`) and click **Add**. It appears with a **Pending DNS** badge and shows the two records to create.
3. Keep that page open and, in a second tab, sign in to your **domain provider** (whoever you bought the domain from, or wherever your DNS is managed).
4. Add the **CNAME** record and the **TXT** record using the values from your dashboard. See the provider examples below.
5. Give DNS a little time to update, then come back to the dashboard and click **Verify**.
6. When both records are found, the domain flips to **Active** and your site starts serving on it. HTTPS is set up automatically once your site is published. There is no certificate for you to buy or install.

Your site needs to be published for a custom domain to show it. If you have not published yet, you can still add and verify the domain. Visitors will see your site there once you [publish](/docs/sites/publishing). Until then, the domain has no HTTPS certificate, so your browser shows a connection or certificate error.

When we can tell who hosts your DNS, the dashboard says so above the records and adds a button that opens that provider's DNS settings. For some providers it also adds a short hint, for example to switch Cloudflare's proxy to **DNS only**. This help is optional. If we can't tell, you just see the two records.

### Adding the records at your provider {#provider-examples}

The idea is the same everywhere: create one CNAME record and one TXT record with the name and value shown in your dashboard. Only the wording of the fields differs.

:::note Full name or short name?
Your dashboard shows the **full** record names, like `www.example.com` and `_scnx-verify.www.example.com`. Most providers want only the part in front of your domain and add the rest themselves: `www` for the CNAME and `_scnx-verify.www` for the TXT record. If you type the full name into a field like that, you end up with `www.example.com.example.com`, which will not verify. When in doubt, use the short name.
:::

Here are three common providers as examples, for the domain `www.example.com`.

**Cloudflare**

1. Pick your domain, then open **DNS → Records**.
2. **Add record → CNAME.** Set **Name** to `www` and **Target** to `sites.scnx.app`.
3. Set the **Proxy status** to **DNS only** (grey cloud, not the orange one). This matters: with the orange proxy, our check cannot see your CNAME record and verification fails.
4. **Add record → TXT.** Set **Name** to `_scnx-verify.www` and **Content** to the TXT value from your dashboard.
5. Save both, then return to SCNX and click **Verify**.

**Namecheap**

1. Open **Domain List → Manage → Advanced DNS**.
2. **Add New Record → CNAME Record.** Put `www` in **Host** and `sites.scnx.app` in **Value**.
3. **Add New Record → TXT Record.** Put `_scnx-verify.www` in **Host** and the TXT value in **Value**.
4. Leave TTL on **Automatic**, save both, then click **Verify** in SCNX.

**GoDaddy**

1. Open **My Products → Domain → DNS / Manage DNS**.
2. **Add → CNAME.** Put `www` in **Name** and `sites.scnx.app` in **Value**.
3. **Add → TXT.** Put `_scnx-verify.www` in **Name** and the TXT value in **Value**.
4. Save both, then click **Verify** in SCNX.

Any other provider (IONOS, Squarespace, OVH, Porkbun, and so on) works the same way: find where you manage DNS records, add one CNAME and one TXT with the values from your dashboard.

### Common DNS mistakes {#dns-mistakes}

| Mistake                                                                                           | Fix                                                                                |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| The full name was typed into a field that adds your domain, giving `www.example.com.example.com`  | Use only `www` and `_scnx-verify.www`                                              |
| On Cloudflare the CNAME has the orange proxy cloud                                                | Switch it to **DNS only**                                                          |
| An A or other record with the same name already exists, so the CNAME can't be saved or isn't used | Remove the old record for that name, if nothing else needs it                      |
| The TXT value was shortened or has extra characters                                               | Copy the whole value with the copy button, starting with `scnx-site-verification=` |
| The root domain `example.com` at a provider other than Cloudflare                                 | Connect `www.example.com` and [redirect the root domain](#redirect-to-www)         |

## How do I check my domain? {#verify}

After you have added both records, click **Verify** next to your domain.

- If both records are found, you see **Your domain is verified and active!** and the badge turns to **Active**.
- If a record is still missing, the check tells you which one, and each record in the list is marked **Found** or **Not found**. The CNAME and the TXT record have different fixes, so check the one it names and try again.

DNS changes are not instant. They usually apply within a few minutes, but they can take longer depending on your provider and the record's TTL, up to a day or so in the slowest cases. If a first **Verify** does not pass, wait a little and try again rather than changing the records. As long as the values match what your dashboard shows, they will be found once DNS has caught up.

## What do the domain statuses mean? {#status}

Each domain shows one of three badges:

| Badge              | What it means                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Pending DNS**    | The domain is added but not verified yet. Your site is not served on it. The two records to create are shown below it. |
| **Active**         | Both records were found. Your site is live on this domain, and the dashboard shows since when.                         |
| **Checks failing** | The domain is active, but our last regular check could not confirm its records. It still serves your site for now.     |

On an active domain, click **Show DNS records** to see the two records again.

### Messages after Verify or Add {#messages}

**"We couldn't find either DNS record yet. New records can take a while to spread. Check both below and try again."**
Cause: Neither record is visible yet.
Fix: Check both records, wait, try again.

**"We found your TXT record, but not the CNAME record. Check the CNAME below and try again."**
Cause: The routing record is missing or wrong.
Fix: Point the CNAME at `sites.scnx.app`, and on Cloudflare use **DNS only**.

**"Your domain points at us, but we couldn't find the TXT record that proves it's yours. Check the TXT record below and try again."**
Cause: The TXT record is missing or wrong.
Fix: Check the name starts with `_scnx-verify.` and the value is complete.

**"We found your TXT record, but your domain doesn't point at us yet. Check the ALIAS record below and try again."**
Cause: Root domain without the routing record.
Fix: Add the record pointing to `sites.scnx.app`.

**"That check didn't pass, but your domain is still active."**
Cause: A regular or manual check failed once.
Fix: Check your records, then verify again.

**"That doesn't look like a valid domain. Please check it and try again."**
Cause: Typo, or something like `https://` or a path in the field.
Fix: Enter only the domain, like `www.example.com`.

**"That domain is already in use."**
Cause: It is connected to a site already.
Fix: Remove it there first.

**"That domain is reserved and can't be used."**
Cause: It is one we keep for ourselves.
Fix: Use your own domain.

**"... can't be connected directly"**
Cause: A root domain outside Cloudflare.
Fix: Use **Connect www.** and redirect the root.

## After it is active {#after}

Once a domain is active, we check its records again every few hours.

- **Leave both records in place.** If the CNAME or TXT record is later removed or changed at your provider, the domain shows **Checks failing**. One failed check can be a temporary blip. If two checks in a row fail, the domain stops serving your site and goes back to **Pending DNS**. Your site is still reachable at its `scnx.site` address, and the domain becomes active again by itself once the records are back, at the next check or when you click **Verify**. This protects your domain from being taken over by someone else if it ever stops pointing at us.
- **An unverified domain is released after 14 days.** If you add a domain but never finish the DNS setup, we remove it after two weeks so it does not sit around half-connected. The dashboard counts down the days left. You can always add it again.

### Pick one address to share {#one-address}

Once a custom domain is active, your site is reachable at more than one address: your `scnx.site` address and each of your custom domains. Visitors on each address stay on that address. It is not forwarded to another one.

Each address also presents itself to search engines and link previews as the main version of your site. The links in your sitemap, the address shown in link previews on Discord and elsewhere, and the "this is the original page" hint for search engines all use whichever address the visitor or search engine came in on. Your addresses are not merged into one.

So pick one address, usually your custom domain, and use it everywhere you share your site: in your Discord server, on social media and in your bio. That way search engines and visitors see one consistent address.

## Removing a domain {#remove}

To disconnect a domain, click the trash icon (**Remove domain**) next to it and confirm. Visitors will no longer reach your site at that address. You can delete the DNS records at your provider afterwards.

Removing a domain also works when your server has lost its Sites access (see [If your server loses access](/docs/sites/intro#access-lost)). Adding and verifying domains does not.

## Embeds {#embeds}

The **Embeds** card at the bottom of the Domains page shows your own link previews on your site, at addresses starting with `/embeds/`. It needs the **Edit & publish website** permission. How it works, and what visitors and Discord see, is explained in [Showing your embeds on your site](/docs/sites/small-features#embed-links).

![The Embeds card on the Domains page with one connected embed and the Connect embed button.](@site/docs/assets/sites/en/embeds-card.png)

## Troubleshooting {#troubleshooting}

- **Verify keeps failing.** Confirm both records exist and their values exactly match your dashboard. Check that you did not type the full name into a field that adds your domain by itself. On Cloudflare, make sure the CNAME is **DNS only** (grey cloud). Then wait a few minutes and try again.
- **Only the CNAME or only the TXT is found.** Add the missing one. Both are required.
- **I want to use my root domain.** Root domains like `example.com` work when your DNS is hosted at Cloudflare. Otherwise connect `www.example.com` and redirect the root domain to it. See [Root domains](#root-domains).
- **The domain is active, but the site does not show, or the browser shows a certificate error.** Publish your site. The certificate is only issued for a published site.
- **It worked, then the site went offline on the custom domain.** A record was probably removed or changed at your provider. Put both records back and the domain becomes active again on its own. Your `scnx.site` address keeps working throughout.
- **"That domain is already in use."** The domain is already connected to a site. Each domain can only be connected to one site at a time.
- **The buttons are missing for me.** Adding, checking and removing custom domains needs the **Domains, rollback & delete** permission (or **Website Administrator**). Ask the server owner or a co-owner.
