'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {parseDoc, effectiveTitle, setKeys} = require('../../bin/lib/frontmatter');

test('parseDoc reads plain, quoted and boolean values', () => {
    const doc = parseDoc([
        '---',
        'sidebar_position: 3',
        'title: "Custom Bot: modules"',
        "sidebar_label: 'It''s here'",
        'funnel: false',
        'unlisted: true',
        '---',
        '',
        '# Heading',
        ''
    ].join('\n'));
    assert.equal(doc.hasFrontmatter, true);
    assert.equal(doc.data.sidebar_position, '3');
    assert.equal(doc.data.title, 'Custom Bot: modules');
    assert.equal(doc.data.sidebar_label, "It's here");
    assert.equal(doc.data.funnel, false);
    assert.equal(doc.data.unlisted, true);
    assert.equal(doc.body, '\n# Heading\n');
});

test('parseDoc reads a folded description block as one string', () => {
    const doc = parseDoc([
        '---',
        'description: >',
        '  First line of the text',
        '  and the second line.',
        'title: After',
        '---',
        'Body'
    ].join('\n'));
    assert.equal(doc.data.description, 'First line of the text and the second line.');
    assert.equal(doc.data.title, 'After');
    assert.equal(doc.body, 'Body');
});

test('parseDoc reads literal blocks and lists', () => {
    const doc = parseDoc([
        '---',
        'note: |',
        '  one',
        '  two',
        'tags: [a, "b c", d]',
        'inline_guides:',
        '  - first-guide',
        '  - second-guide',
        '---',
        'x'
    ].join('\n'));
    assert.equal(doc.data.note, 'one\ntwo');
    assert.deepEqual(doc.data.tags, ['a', 'b c', 'd']);
    assert.deepEqual(doc.data.inline_guides, ['first-guide', 'second-guide']);
});

test('parseDoc keeps unknown shapes verbatim and handles pages without frontmatter', () => {
    const doc = parseDoc('---\ncolors:\n  a: 1\n  b: 2\n---\nBody');
    assert.equal(typeof doc.data.colors, 'string');
    assert.match(doc.data.colors, /a: 1/);
    const plain = parseDoc('# Only a heading\n\nText');
    assert.equal(plain.hasFrontmatter, false);
    assert.deepEqual(plain.data, {});
    assert.equal(plain.body, '# Only a heading\n\nText');
    // a horizontal rule later in the page is not frontmatter
    assert.equal(parseDoc('# T\n\n---\n\nmore').hasFrontmatter, false);
});

test('parseDoc handles CRLF line endings', () => {
    const doc = parseDoc('---\r\ntitle: Windows page title\r\n---\r\nBody');
    assert.equal(doc.data.title, 'Windows page title');
    assert.equal(doc.body, 'Body');
});

test('effectiveTitle prefers the frontmatter title', () => {
    assert.equal(effectiveTitle(parseDoc('---\ntitle: From frontmatter\n---\n# Heading')), 'From frontmatter');
});

test('effectiveTitle returns the first H1 without its heading id', () => {
    assert.equal(effectiveTitle(parseDoc('Intro\n\n# Features {#features}\n\n# Second')), 'Features');
    assert.equal(effectiveTitle(parseDoc('## Not it\n')), '');
});

test('setKeys adds a description to a page without frontmatter', () => {
    const out = setKeys('# Page\n\nText\n', {description: 'A description'});
    assert.equal(out, '---\ndescription: "A description"\n---\n\n# Page\n\nText\n');
    assert.equal(parseDoc(out).data.description, 'A description');
});

test('setKeys replaces an existing title and keeps the other keys in order', () => {
    const src = '---\nsidebar_position: 3\ntitle: Old\nsidebar_label: Label\n---\n\n# H\n';
    const out = setKeys(src, {title: 'New title here'});
    assert.equal(out, '---\nsidebar_position: 3\ntitle: "New title here"\nsidebar_label: Label\n---\n\n# H\n');
});

test('setKeys appends new keys after the existing ones', () => {
    const src = '---\nsidebar_position: 3\ntitle: Old\n---\nBody\n';
    const out = setKeys(src, {description: 'D'});
    assert.equal(out, '---\nsidebar_position: 3\ntitle: Old\ndescription: "D"\n---\nBody\n');
});

test('setKeys replaces a folded block completely', () => {
    const src = '---\ndescription: >\n  old line one\n  old line two\ntitle: Keep\n---\nBody';
    const out = setKeys(src, {description: 'Fresh'});
    assert.equal(out, '---\ndescription: "Fresh"\ntitle: Keep\n---\nBody');
});

test('setKeys escapes a double quote and a backslash', () => {
    const out = setKeys('---\ntitle: x\n---\n', {description: 'Say "hi" to C:\\bot'});
    assert.match(out, /^description: "Say \\"hi\\" to C:\\\\bot"$/m);
    assert.equal(parseDoc(out).data.description, 'Say "hi" to C:\\bot');
});

test('setKeys is idempotent', () => {
    const keys = {title: 'A title of words', description: 'Some "quoted" description'};
    const once = setKeys('# H\n\ntext', keys);
    assert.equal(setKeys(once, keys), once);
    const withFm = setKeys('---\nsidebar_position: 1\n---\n# H', keys);
    assert.equal(setKeys(withFm, keys), withFm);
});

test('setKeys keeps CRLF line endings', () => {
    const out = setKeys('---\r\ntitle: Old\r\n---\r\nBody', {description: 'D'});
    assert.equal(out, '---\r\ntitle: Old\r\ndescription: "D"\r\n---\r\nBody');
});
