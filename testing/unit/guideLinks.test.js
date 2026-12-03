'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parseDoc} = require('../../bin/lib/frontmatter');
const {listDocFiles, docRoute, docsRoot} = require('../../bin/lib/routes');

const ROOT = path.join(__dirname, '..', '..');
const links = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'guide-links.json'), 'utf8'));

function englishRoutes() {
    const base = docsRoot(ROOT, 'en');
    return new Set(listDocFiles(ROOT, 'en').map((rel) => docRoute(rel, parseDoc(fs.readFileSync(path.join(base, rel), 'utf8')).data, 'en')));
}

test('the committed guide links have the expected shape and no search phrases', () => {
    assert.equal(links.version, 1);
    assert.ok(!('queries' in links));
    assert.ok(Array.isArray(links.hubs) && links.hubs.length > 0);
});

test('every guide has an English and a German title', () => {
    for (const [slug, guide] of Object.entries(links.guides)) {
        assert.ok(guide.title && guide.title.en && guide.title.de, `${slug} needs en and de titles`);
    }
});

test('every slug listed under docs exists in guides', () => {
    for (const [route, slugs] of Object.entries(links.docs)) {
        for (const slug of slugs) assert.ok(links.guides[slug], `${slug} (listed for ${route}) is not in guides`);
    }
});

test('every docs key is a real page of this repo', () => {
    const routes = englishRoutes();
    for (const route of Object.keys(links.docs)) assert.ok(routes.has(route), `${route} is not a docs page`);
});

test('every hub prefix matches at least one page', () => {
    const routes = [...englishRoutes()];
    for (const hub of links.hubs) {
        assert.ok(routes.some((r) => r.startsWith(hub.prefix)), `${hub.prefix} matches no page`);
        assert.ok(hub.label.en && hub.label.de);
    }
});
