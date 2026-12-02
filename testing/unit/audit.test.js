'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {auditTree, summarize, auditPage} = require('../../bin/audit-frontmatter');

const DESC = 'This description has a sensible length and says what the page lists and when to read it.';
const repeat = (n, ch = 'x') => ch.repeat(n);

function makeRepo(files, locale = 'en') {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-'));
    const base = locale === 'en' ? path.join(root, 'docs')
        : path.join(root, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current');
    for (const [rel, content] of Object.entries(files)) {
        const file = path.join(base, rel);
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.writeFileSync(file, content);
    }
    return root;
}
const page = (title, description, extra = '') =>
    `---\n${title === null ? '' : `title: "${title}"\n`}${description === null ? '' : `description: "${description}"\n`}${extra}---\n\n# Heading\n`;
const codes = (result, file) => result.findings.filter((f) => f.file.endsWith(file)).map((f) => f.code).sort();

test('a clean page has no findings', () => {
    const root = makeRepo({'a.md': page('A good page title', DESC)});
    const result = auditTree(root, 'en');
    assert.deepEqual(result.findings, []);
    assert.equal(result.pages, 1);
});

test('a missing description gives DESC_MISSING and nothing about length', () => {
    const root = makeRepo({'a.md': page('A good page title', null)});
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), ['DESC_MISSING']);
});

test('a missing frontmatter title gives TITLE_MISSING, the H1 still drives the other title checks', () => {
    const root = makeRepo({'a.md': `---\ndescription: "${DESC}"\n---\n\n# A proper heading here\n`});
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), ['TITLE_MISSING']);
});

test('a page without any frontmatter gets both missing codes', () => {
    const root = makeRepo({'a.md': '# A proper heading here\n\ntext'});
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), ['DESC_MISSING', 'TITLE_MISSING']);
});

test('titles under three words are TITLE_SHORT (error)', () => {
    const root = makeRepo({'a.md': page('Two words', DESC), 'b.md': page('Exactly three words', DESC.replace('sensible', 'fine'))});
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'a.md'), ['TITLE_SHORT']);
    assert.deepEqual(codes(result, 'b.md'), []);
    assert.equal(result.findings[0].level, 'error');
});

test('the same title twice gives TITLE_DUPLICATE on both pages, case-insensitive', () => {
    const root = makeRepo({
        'a.md': page('Integrations', DESC),
        'b.md': page('integrations', DESC.replace('sensible', 'fine'))
    });
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'a.md'), ['TITLE_DUPLICATE', 'TITLE_SHORT']);
    assert.deepEqual(codes(result, 'b.md'), ['TITLE_DUPLICATE', 'TITLE_SHORT']);
});

test('the same description twice gives DESC_DUPLICATE on both pages', () => {
    const root = makeRepo({'a.md': page('First good page title', DESC), 'b.md': page('Second good page title', DESC)});
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'a.md'), ['DESC_DUPLICATE']);
    assert.deepEqual(codes(result, 'b.md'), ['DESC_DUPLICATE']);
});

test('a title of 48 characters is fine, 49 is TITLE_LONG (warn)', () => {
    const t48 = `${repeat(21)} ${repeat(12)} ${repeat(13)}`;
    const t49 = `${repeat(22)} ${repeat(12)} ${repeat(13)}`;
    assert.equal(t48.length, 48);
    assert.equal(t49.length, 49);
    const root = makeRepo({'a.md': page(t48, DESC), 'b.md': page(t49, DESC.replace('sensible', 'fine'))});
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'a.md'), []);
    assert.deepEqual(codes(result, 'b.md'), ['TITLE_LONG']);
    assert.equal(result.findings.find((f) => f.code === 'TITLE_LONG').level, 'warn');
});

test('description length bounds are 70 to 160 inclusive', () => {
    const d = (n, tag) => `${tag} ${repeat(n - tag.length - 1, 'd')}`;
    const root = makeRepo({
        'd69.md': page('A good page title one', d(69, 'aa')),
        'd70.md': page('A good page title two', d(70, 'bb')),
        'd160.md': page('A good page title three', d(160, 'cc')),
        'd161.md': page('A good page title four', d(161, 'dd'))
    });
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'd69.md'), ['DESC_LENGTH']);
    assert.deepEqual(codes(result, 'd70.md'), []);
    assert.deepEqual(codes(result, 'd160.md'), []);
    assert.deepEqual(codes(result, 'd161.md'), ['DESC_LENGTH']);
});

test('scnx-api pages, funnel:false pages and OutdatedWarning pages are skipped, not audited', () => {
    const root = makeRepo({
        'scnx-api/reference/x.md': '# X\n',
        'billing.md': page('Billing', null, 'funnel: false\n'),
        'old.md': `# Old\n\n<OutdatedWarning />\n`,
        'ok.md': page('A good page title', DESC)
    });
    const result = auditTree(root, 'en');
    assert.deepEqual(result.findings, []);
    assert.equal(result.pages, 4);
    assert.deepEqual(result.skipped.map((s) => s.reason).sort(), ['funnel-false', 'outdated', 'scnx-api']);
});

test('skipped pages do not count as duplicates', () => {
    const root = makeRepo({
        'scnx-api/a.md': page('Shared title of words', DESC),
        'ok.md': page('Shared title of words', DESC)
    });
    assert.deepEqual(auditTree(root, 'en').findings, []);
});

test('duplicates are computed per locale tree', () => {
    const en = makeRepo({'a.md': page('Shared title of words', DESC)});
    const de = path.join(en, 'i18n', 'de', 'docusaurus-plugin-content-docs', 'current');
    fs.mkdirSync(de, {recursive: true});
    fs.writeFileSync(path.join(de, 'a.md'), page('Shared title of words', DESC));
    assert.deepEqual(auditTree(en, 'en').findings, []);
    assert.deepEqual(auditTree(en, 'de').findings, []);
});

test('finding files are repo-relative paths', () => {
    const root = makeRepo({'x/a.md': page('Two words', DESC)});
    assert.equal(auditTree(root, 'en').findings[0].file, 'docs/x/a.md');
    const deRoot = makeRepo({'x/a.md': page('Two words', DESC)}, 'de');
    assert.equal(auditTree(deRoot, 'de').findings[0].file, 'i18n/de/docusaurus-plugin-content-docs/current/x/a.md');
});

test('summarize counts per code and per top-level directory for a tiny tree', () => {
    const root = makeRepo({
        'root.md': page('A good page title', null),            // DESC_MISSING
        'guilds/a.md': page('Integrations', DESC),             // TITLE_SHORT, TITLE_DUPLICATE
        'guilds/b.md': page('Integrations', DESC.replace('sensible', 'fine')), // TITLE_SHORT, TITLE_DUPLICATE
        'guilds/c.md': page('A good page title c', DESC.replace('sensible', 'fair')),
        'scnx-api/z.md': '# Z\n'
    });
    const result = auditTree(root, 'en');
    const summary = summarize(result);
    assert.equal(summary.pages, 5);
    assert.equal(summary.skipped, 1);
    assert.equal(summary.byCode.DESC_MISSING, 1);
    assert.equal(summary.byCode.TITLE_SHORT, 2);
    assert.equal(summary.byCode.TITLE_DUPLICATE, 2);
    assert.equal(summary.byDir.guilds.TITLE_SHORT, 2);
    assert.equal(summary.byDir['(root)'].DESC_MISSING, 1);
});

test('auditPage returns [] for a skipped page', () => {
    const {parseDoc} = require('../../bin/lib/frontmatter');
    const doc = parseDoc('---\nfunnel: false\n---\n# X');
    assert.deepEqual(auditPage('x.md', doc, {titleCounts: new Map(), descCounts: new Map(), prefix: 'docs/'}), []);
});

test('the CLI exits 1 when an error exists and 0 when clean, and prints JSON', () => {
    const {spawnSync} = require('node:child_process');
    const script = path.join(__dirname, '..', '..', 'bin', 'audit-frontmatter.js');
    const bad = makeRepo({'a.md': page('Two words', DESC)});
    const good = makeRepo({'a.md': page('A good page title', DESC)});
    assert.equal(spawnSync('node', [script, '--root', bad, '--locale', 'en'], {encoding: 'utf8'}).status, 1);
    assert.equal(spawnSync('node', [script, '--root', good, '--locale', 'en'], {encoding: 'utf8'}).status, 0);
    const json = spawnSync('node', [script, '--root', bad, '--locale', 'en', '--json'], {encoding: 'utf8'});
    assert.equal(JSON.parse(json.stdout).en.findings[0].code, 'TITLE_SHORT');
});
