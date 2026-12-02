'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync, spawnSync} = require('node:child_process');
const {applyEdits} = require('../../bin/apply-frontmatter');
const {parseDoc} = require('../../bin/lib/frontmatter');

const DESC = 'This description has a sensible length and says what the page lists and when to read it.';
const NEW_TITLE = 'Discord giveaway bot guide';

function makeRepo(files) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'apply-'));
    for (const [rel, content] of Object.entries(files)) {
        const file = path.join(root, rel);
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.writeFileSync(file, content);
    }
    return root;
}
const read = (root, rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const H1_ONLY = '---\nsidebar_position: 2\n---\n\n# Giveaways {#giveaways}\n\nBody text stays.\n\n- item\n';

test('a new title on an H1-only page adds the old title as sidebar_label and keeps the body', () => {
    const root = makeRepo({'docs/giveaways.md': H1_ONLY});
    const result = applyEdits(root, {'docs/giveaways.md': {title: NEW_TITLE, description: DESC}});
    assert.deepEqual(result, {changed: ['docs/giveaways.md'], unchanged: []});
    const out = read(root, 'docs/giveaways.md');
    const doc = parseDoc(out);
    assert.equal(doc.data.title, NEW_TITLE);
    assert.equal(doc.data.sidebar_label, 'Giveaways');
    assert.equal(doc.data.description, DESC);
    assert.equal(doc.data.sidebar_position, '2');
    assert.equal(doc.body, parseDoc(H1_ONLY).body);
});

test('the old frontmatter title becomes the sidebar_label', () => {
    const root = makeRepo({'docs/a.md': '---\ntitle: Old title here\n---\n\n# Something else\n'});
    applyEdits(root, {'docs/a.md': {title: NEW_TITLE}});
    const doc = parseDoc(read(root, 'docs/a.md'));
    assert.equal(doc.data.title, NEW_TITLE);
    assert.equal(doc.data.sidebar_label, 'Old title here');
});

test('an existing sidebar_label is kept', () => {
    const root = makeRepo({'docs/a.md': '---\ntitle: Old\nsidebar_label: Short\n---\n\n# Old\n'});
    applyEdits(root, {'docs/a.md': {title: NEW_TITLE}});
    const doc = parseDoc(read(root, 'docs/a.md'));
    assert.equal(doc.data.sidebar_label, 'Short');
    assert.equal(doc.data.title, NEW_TITLE);
});

test('no sidebar_label is added when the new title equals the old effective title', () => {
    const root = makeRepo({'docs/a.md': '---\nsidebar_position: 1\n---\n\n# Giveaway bot guide\n'});
    const result = applyEdits(root, {'docs/a.md': {title: 'Giveaway bot guide'}});
    assert.deepEqual(result.changed, ['docs/a.md']);
    const doc = parseDoc(read(root, 'docs/a.md'));
    assert.equal(doc.data.title, 'Giveaway bot guide');
    assert.equal('sidebar_label' in doc.data, false);
});

test('a description-only edit adds no sidebar_label', () => {
    const root = makeRepo({'docs/a.md': H1_ONLY});
    applyEdits(root, {'docs/a.md': {description: DESC}});
    const doc = parseDoc(read(root, 'docs/a.md'));
    assert.equal(doc.data.description, DESC);
    assert.equal('sidebar_label' in doc.data, false);
    assert.equal('title' in doc.data, false);
});

test('applying the same edits twice changes nothing the second time', () => {
    const root = makeRepo({'docs/a.md': H1_ONLY, 'docs/b.mdx': '---\ntitle: Plain\n---\nText\n'});
    const edits = {
        'docs/a.md': {title: NEW_TITLE, description: DESC},
        'docs/b.mdx': {title: 'Another useful title', description: DESC}
    };
    const first = applyEdits(root, edits);
    assert.deepEqual(first.changed.sort(), ['docs/a.md', 'docs/b.mdx']);
    const snapshot = [read(root, 'docs/a.md'), read(root, 'docs/b.mdx')];
    const second = applyEdits(root, edits);
    assert.deepEqual(second, {changed: [], unchanged: ['docs/a.md', 'docs/b.mdx']});
    assert.deepEqual([read(root, 'docs/a.md'), read(root, 'docs/b.mdx')], snapshot);
});

test('german pages under i18n are allowed', () => {
    const rel = 'i18n/de/docusaurus-plugin-content-docs/current/giveaways.md';
    const root = makeRepo({[rel]: '---\ntitle: Gewinnspiele\n---\n\n# Gewinnspiele\n'});
    const result = applyEdits(root, {[rel]: {title: 'Gewinnspiel-Bot einrichten'}});
    assert.deepEqual(result.changed, [rel]);
    assert.equal(parseDoc(read(root, rel)).data.sidebar_label, 'Gewinnspiele');
});

const REFUSED = {
    'em dash': {title: 'Giveaways \u2014 how to'},
    'en dash': {title: 'Giveaways \u2013 how to'},
    'curly double quote': {title: 'The \u201Cgiveaway\u201D guide'},
    'curly single quote': {title: 'It\u2019s a giveaway guide'},
    'non-breaking space': {title: 'Giveaway\u00A0bot guide'},
    'newline in title': {title: 'Giveaway\nbot guide'},
    'newline in description': {description: DESC + '\nmore'},
    'em dash in description': {description: DESC + ' \u2014 yes'},
    '161 character description': {description: 'x'.repeat(161)},
    '69 character description': {description: 'x'.repeat(69)},
    '49 character title': {title: 'x'.repeat(49)},
    'unknown key': {title: NEW_TITLE, sidebar_position: '3'},
    'non-string value': {title: 5}
};
for (const [name, edit] of Object.entries(REFUSED)) {
    test(`refuses ${name} and writes nothing`, () => {
        const root = makeRepo({'docs/a.md': H1_ONLY, 'docs/ok.md': H1_ONLY});
        const before = read(root, 'docs/a.md');
        assert.throws(
            () => applyEdits(root, {'docs/ok.md': {title: NEW_TITLE}, 'docs/a.md': edit}),
            /docs\/a\.md/
        );
        assert.equal(read(root, 'docs/a.md'), before);
        assert.equal(read(root, 'docs/ok.md'), H1_ONLY, 'the valid edit must not be written either');
    });
}

test('accepts boundary lengths (160 description, 48 title)', () => {
    const root = makeRepo({'docs/a.md': H1_ONLY});
    applyEdits(root, {'docs/a.md': {title: 'x'.repeat(48), description: 'y'.repeat(160)}});
    const doc = parseDoc(read(root, 'docs/a.md'));
    assert.equal(doc.data.title.length, 48);
    assert.equal(doc.data.description.length, 160);
});

test('refuses paths outside the docs trees', () => {
    const root = makeRepo({
        'src/pages/index.js': 'export default 1;\n',
        'blog/post.md': '---\ntitle: x\n---\n',
        'docs/a.md': H1_ONLY,
        'i18n/de/docusaurus-theme-classic/footer.md': 'x\n',
        'docs/notes.txt': 'x\n'
    });
    for (const bad of [
        'src/pages/index.js', 'blog/post.md', 'i18n/de/docusaurus-theme-classic/footer.md',
        'docs/notes.txt', '../outside.md', 'docs/../blog/post.md', '/etc/passwd', 'docs/missing.md'
    ]) {
        const before = read(root, 'docs/a.md');
        assert.throws(() => applyEdits(root, {[bad]: {title: NEW_TITLE}, 'docs/a.md': {title: NEW_TITLE}}), (e) => e.message.includes(bad), bad);
        assert.equal(read(root, 'docs/a.md'), before, bad);
    }
    assert.equal(read(root, 'src/pages/index.js'), 'export default 1;\n');
});

test('dry run writes nothing but reports what would change', () => {
    const root = makeRepo({'docs/a.md': H1_ONLY});
    const result = applyEdits(root, {'docs/a.md': {title: NEW_TITLE}}, {dryRun: true});
    assert.deepEqual(result.changed, ['docs/a.md']);
    assert.equal(read(root, 'docs/a.md'), H1_ONLY);
});

test('CRLF files keep CRLF line endings and body', () => {
    const src = '---\r\ntitle: Old\r\n---\r\n\r\n# Old\r\n\r\nBody\r\n';
    const root = makeRepo({'docs/a.md': src});
    applyEdits(root, {'docs/a.md': {title: NEW_TITLE}});
    const out = read(root, 'docs/a.md');
    assert.ok(out.endsWith('---\r\n\r\n# Old\r\n\r\nBody\r\n'));
    assert.equal(parseDoc(out).data.title, NEW_TITLE);
});

test('the CLI applies edits, prints counts and exits non-zero on refusal', () => {
    const root = makeRepo({'docs/a.md': H1_ONLY, 'docs/b.md': H1_ONLY});
    const cli = path.join(__dirname, '..', '..', 'bin', 'apply-frontmatter.js');
    const good = path.join(root, 'good.json');
    fs.writeFileSync(good, JSON.stringify({'docs/a.md': {title: NEW_TITLE}}));
    const dry = spawnSync('node', [cli, good, '--dry-run', '--root', root], {encoding: 'utf8'});
    assert.equal(dry.status, 0, dry.stderr);
    assert.match(dry.stdout, /1 changed/);
    assert.equal(read(root, 'docs/a.md'), H1_ONLY);
    const real = execFileSync('node', [cli, good, '--root', root], {encoding: 'utf8'});
    assert.match(real, /1 changed, 0 unchanged/);
    const bad = path.join(root, 'bad.json');
    fs.writeFileSync(bad, JSON.stringify({'docs/b.md': {title: 'A \u2014 B title'}}));
    const refused = spawnSync('node', [cli, bad, '--root', root], {encoding: 'utf8'});
    assert.notEqual(refused.status, 0);
    assert.match(refused.stderr, /docs\/b\.md/);
    assert.equal(read(root, 'docs/b.md'), H1_ONLY);
});
