'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {normalizeDocPath, funnelFor, ctaHref} = require('../../src/funnel/lookup');

const LINKS = {
    version: 1,
    guides: {
        'discord-ticket-bot': {title: {en: 'Set up a ticket bot', de: 'Ticket-Bot einrichten'}},
        'discord-giveaway-bot': {title: {en: 'Run a giveaway', de: 'Giveaway-Bot einrichten'}}
    },
    docs: {
        '/docs/support-bot/ticket-system/intro/': ['discord-ticket-bot', 'discord-giveaway-bot'],
        '/docs/custom-bot/': ['discord-giveaway-bot']
    },
    hubs: [
        {prefix: '/docs/support-bot/ticket-system/', path: '/support-bot/ticket-system', label: {en: 'Ticket System', de: 'Ticket-System'}},
        {prefix: '/docs/support-bot/', path: '/support-bot', label: {en: 'Support Bot', de: 'Support-Bot'}}
    ]
};
const PAGE = '/docs/support-bot/ticket-system/intro/';

test('normalizeDocPath strips the base and keeps a leading and trailing slash', () => {
    assert.equal(normalizeDocPath('/de/docs/support-bot/ticket-system/intro/', '/de/'), PAGE);
    assert.equal(normalizeDocPath('/de/docs/support-bot/ticket-system/intro', '/de/'), PAGE);
    assert.equal(normalizeDocPath('/docs/support-bot/ticket-system/intro/', '/'), PAGE);
    assert.equal(normalizeDocPath('docs/custom-bot', '/'), '/docs/custom-bot/');
    assert.equal(normalizeDocPath('/de/', '/de/'), '/');
    assert.equal(normalizeDocPath('/de', '/de/'), '/');
});

test('normalizeDocPath leaves paths alone that do not start with the base', () => {
    assert.equal(normalizeDocPath('/docs/custom-bot/', '/de/'), '/docs/custom-bot/');
    assert.equal(normalizeDocPath('/design/docs/', '/de/'), '/design/docs/');
});

test('de links use /de/guides/ and the German title', () => {
    const out = funnelFor(PAGE, 'de', LINKS);
    assert.deepEqual(out.guides, [
        {slug: 'discord-ticket-bot', title: 'Ticket-Bot einrichten', href: 'https://scnx.xyz/de/guides/discord-ticket-bot'},
        {slug: 'discord-giveaway-bot', title: 'Giveaway-Bot einrichten', href: 'https://scnx.xyz/de/guides/discord-giveaway-bot'}
    ]);
});

test('en links use the English URL and title', () => {
    const out = funnelFor(PAGE, 'en', LINKS);
    assert.equal(out.guides[0].href, 'https://scnx.xyz/guides/discord-ticket-bot');
    assert.equal(out.guides[0].title, 'Set up a ticket bot');
});

test('it gets the English URL and title, never /it/', () => {
    const out = funnelFor(PAGE, 'it', LINKS);
    assert.equal(out.guides[0].href, 'https://scnx.xyz/guides/discord-ticket-bot');
    assert.equal(out.guides[0].title, 'Set up a ticket bot');
    assert.ok(!JSON.stringify(out).includes('/it/'));
    assert.equal(out.hub.href, 'https://scnx.xyz/support-bot/ticket-system');
    assert.equal(out.hub.label, 'Ticket System');
});

test('inline_guides removes the guide that the page already links in its text', () => {
    const out = funnelFor(PAGE, 'en', LINKS, {inline_guides: ['discord-giveaway-bot']});
    assert.deepEqual(out.guides.map((g) => g.slug), ['discord-ticket-bot']);
});

test('funnel: false returns no guides and no hub', () => {
    assert.deepEqual(funnelFor(PAGE, 'en', LINKS, {funnel: false}), {guides: [], hub: null});
});

test('the longest hub prefix wins and the hub link follows the locale', () => {
    const de = funnelFor(PAGE, 'de', LINKS);
    assert.deepEqual(de.hub, {label: 'Ticket-System', href: 'https://scnx.xyz/de/support-bot/ticket-system'});
    const en = funnelFor(PAGE, 'en', LINKS);
    assert.deepEqual(en.hub, {label: 'Ticket System', href: 'https://scnx.xyz/support-bot/ticket-system'});
});

test('the longest prefix wins even when the table is not sorted', () => {
    const unsorted = {...LINKS, hubs: [...LINKS.hubs].reverse()};
    assert.equal(funnelFor(PAGE, 'en', unsorted).hub.label, 'Ticket System');
});

test('a page with no hub returns hub null, and a page without guides returns an empty list', () => {
    const out = funnelFor('/docs/scnx/other/', 'en', LINKS);
    assert.deepEqual(out, {guides: [], hub: null});
    const hubOnly = funnelFor('/docs/support-bot/modmail/', 'en', LINKS);
    assert.deepEqual(hubOnly.guides, []);
    assert.equal(hubOnly.hub.label, 'Support Bot');
});

test('a slug in docs that is unknown in guides is left out', () => {
    const links = {...LINKS, docs: {[PAGE]: ['gone', 'discord-ticket-bot']}};
    assert.deepEqual(funnelFor(PAGE, 'en', links).guides.map((g) => g.slug), ['discord-ticket-bot']);
});

test('ctaHref carries the docs section', () => {
    assert.equal(ctaHref('de', '/docs/support-bot/x/'), 'https://scnx.app/de?ref=docs-support-bot');
    assert.equal(ctaHref('en', '/docs/'), 'https://scnx.app/en?ref=docs-docs');
    assert.ok(ctaHref('en', '/docs/').endsWith('?ref=docs-docs'));
    assert.equal(ctaHref('en', '/docs/custom-bot'), 'https://scnx.app/en?ref=docs-custom-bot');
});

test('lookup.js has no Node-only requires (it is bundled for the browser)', () => {
    const src = require('node:fs').readFileSync(require.resolve('../../src/funnel/lookup'), 'utf8');
    assert.ok(!/require\(/.test(src));
});

test('ctaHref works for the Italian locale', () => {
    assert.equal(ctaHref('it', '/docs/scnx/guilds/plans/'), 'https://scnx.app/it?ref=docs-scnx');
});

test('DocFunnel takes its rules from the lookup module instead of inlining them', () => {
    const src = require('node:fs').readFileSync(require.resolve('../../src/components/DocFunnel/index.js'), 'utf8');
    assert.match(src, /import\s*\{[^}]*\bfunnelFor\b[^}]*\}\s*from\s*'@site\/src\/funnel\/lookup'/);
    assert.match(src, /import\s*\{[^}]*\bctaHref\b[^}]*\}\s*from\s*'@site\/src\/funnel\/lookup'/);
    assert.match(src, /import\s*\{[^}]*\bnormalizeDocPath\b[^}]*\}\s*from\s*'@site\/src\/funnel\/lookup'/);
    assert.match(src, /@site\/src\/data\/guide-links\.json/);
    assert.ok(!/bin\/data/.test(src));
});
