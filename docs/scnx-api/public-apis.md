---
unlisted: false
---

# SCNX Public APIs

## Server Status Incidents

- Endpoint: GET `https://scnx.app/api/incidents`.
- Gets the current incidents, maintenances and notices of the [SCNX status page](https://status.scootkit.com), including
  detailed updates and localizations.
- For a compact summary of the current status, use `https://status.scootkit.com/api/v1/summary`.
- No authorization needed. Rate limits apply.

## Custom Bot Modules

- Endpoint: GET `https://scnx.app/api/scn/modules` (or `https://scnx.app/api/scn/beta-modules` for modules in the beta version)
- Returns SCNX Dashboard environment data for the default branch (usually the current stable branch), including
  approximateEnableBotCount based on latest stats calls.
- You may not save values of the `approximateEnableBotCount` key in objects to create historical graphs, analyze usage
  patterns or other purposes that goes above displaying this information to end users.
- The `author` key should not be used to determine module ownership or copyright details. If a `scnxOrgID` key is present in the `author` object, use the [get marketplace organization](#marketplace-org) call.
- No authorization needed. Rate limits apply.

## Get Marketplace organization {#marketplace-org}

- Endpoint: GET `https://scnx.app/api/marketplace/organizations/:id`
- Returns SCNX Marketplace organization data for a marketplace organization. `:id` can be the organization's ID or its slug.
- No authorization needed for the organization itself. The asset endpoints
  `https://scnx.app/api/marketplace/organizations/:id/dynamic-images` and
  `https://scnx.app/api/marketplace/organizations/:id/modules` require a signed-in SCNX session.
