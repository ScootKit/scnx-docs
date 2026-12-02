'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const {docRoute, listDocFiles} = require('../../bin/lib/routes');

const REPO = path.join(__dirname, '..', '..');

test('docRoute maps plain files to a docs path with leading and trailing slash', () => {
    assert.equal(docRoute('custom-bot.md', {}), '/docs/custom-bot/');
    assert.equal(docRoute('setup.md', {}), '/docs/setup/');
    assert.equal(docRoute('scnx/guilds/trusted-admins.md', {}), '/docs/scnx/guilds/trusted-admins/');
    assert.equal(docRoute('sites/editor.mdx', {}), '/docs/sites/editor/');
});

test('docRoute resolves folder notes (index, README and same-name files) to the folder', () => {
    assert.equal(docRoute('custom-commands/reference/triggers/bot-integrations/index.md', {}),
        '/docs/custom-commands/reference/triggers/bot-integrations/');
    assert.equal(docRoute('custom-bot/modules/fun/fun.md', {}), '/docs/custom-bot/modules/fun/');
    assert.equal(docRoute('custom-bot/modules/moderation/moderation.md', {}), '/docs/custom-bot/modules/moderation/');
    assert.equal(docRoute('guide/README.md', {}), '/docs/guide/');
    assert.equal(docRoute('index.md', {}), '/docs/');
});

test('docRoute does not collapse a page next to a folder of the same name', () => {
    // docs/custom-bot.md and docs/custom-bot/intro.md are two different routes
    assert.equal(docRoute('custom-bot.md', {}), '/docs/custom-bot/');
    assert.equal(docRoute('custom-bot/intro.md', {}), '/docs/custom-bot/intro/');
});

test('docRoute honours the frontmatter slug like Docusaurus', () => {
    assert.equal(docRoute('custom-bot/intro.md', {slug: '/start'}), '/docs/start/');
    assert.equal(docRoute('custom-bot/intro.md', {slug: 'begin'}), '/docs/custom-bot/begin/');
    assert.equal(docRoute('custom-bot/intro.md', {slug: './begin'}), '/docs/custom-bot/begin/');
    assert.equal(docRoute('custom-bot/intro.md', {slug: '/'}), '/docs/');
});

test('docRoute strips number prefixes and honours the frontmatter id', () => {
    assert.equal(docRoute('01-start/02-first.md', {}), '/docs/start/first/');
    assert.equal(docRoute('a/b.md', {id: 'other'}), '/docs/a/other/');
});

test('docRoute prefixes the locale when given', () => {
    assert.equal(docRoute('custom-bot.md', {}, 'de'), '/de/docs/custom-bot/');
    assert.equal(docRoute('custom-bot.md', {}, 'en'), '/docs/custom-bot/');
});

test('listDocFiles lists real markdown files of both trees, sorted and relative', () => {
    const en = listDocFiles(REPO, 'en');
    const de = listDocFiles(REPO, 'de');
    assert.ok(en.includes('custom-bot.md'));
    assert.ok(en.includes('custom-bot/modules/fun/fun.md'));
    assert.ok(de.includes('custom-bot.md'));
    assert.deepEqual(en, [...en].sort());
    assert.ok(en.every((f) => /\.mdx?$/.test(f) && !f.includes('assets/')));
    assert.deepEqual(listDocFiles(REPO, 'it'), []);
});

test('every real English doc has a unique route', () => {
    const seen = new Map();
    for (const file of listDocFiles(REPO, 'en')) {
        const route = docRoute(file, {});
        assert.ok(!seen.has(route), `${file} and ${seen.get(route)} share ${route}`);
        seen.set(route, file);
    }
});
