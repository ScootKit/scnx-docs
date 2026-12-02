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

// ---- guide cannibalisation rules (Task 5) ----

const QUERIES = {
    'discord-ticket-bot': {en: 'discord ticket bot', de: 'discord ticket bot einrichten'},
    'discord-level-bot': {en: 'discord level bot', de: 'discord level system bot'},
    'single-word': {en: 'giveaways', de: 'gewinnspiele'}
};
const withQueries = (root, queries = QUERIES) => {
    fs.mkdirSync(path.join(root, 'bin', 'data'), {recursive: true});
    fs.writeFileSync(path.join(root, 'bin', 'data', 'guide-queries.json'), JSON.stringify({version: 1, queries}));
    return root;
};
const LINKS = {version: 1, guides: {'discord-ticket-bot': {title: {en: 'a', de: 'b'}}}, docs: {'/docs/a/': ['discord-ticket-bot']}, hubs: []};
const withLinks = (root, links = LINKS) => {
    fs.mkdirSync(path.join(root, 'src', 'data'), {recursive: true});
    fs.writeFileSync(path.join(root, 'src', 'data', 'guide-links.json'), typeof links === 'string' ? links : JSON.stringify(links));
    return root;
};

test('CANNIBALISES_GUIDE: a title that contains the English query of a guide', () => {
    const root = withQueries(makeRepo({'a.md': page('Discord ticket bot settings', DESC)}));
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), ['CANNIBALISES_GUIDE']);
    assert.equal(auditTree(root, 'en').findings[0].level, 'error');
});

test('CANNIBALISES_GUIDE: equal titles, any case, hyphens and spaces alike', () => {
    const root = withQueries(makeRepo({
        'a.md': page('Discord Ticket-Bot', DESC),
        'b.md': page('DISCORD TICKET BOT', DESC.replace('sensible', 'fine'))
    }));
    const result = auditTree(root, 'en');
    assert.ok(codes(result, 'a.md').includes('CANNIBALISES_GUIDE'));
    assert.deepEqual(codes(result, 'b.md'), ['CANNIBALISES_GUIDE']);
});

test('CANNIBALISES_GUIDE: the German tree is checked against the German query only', () => {
    const root = withQueries(makeRepo({
        'a.md': page('Discord Ticket Bot einrichten und anpassen', DESC),
        'b.md': page('Discord level bot anpassen', DESC.replace('sensible', 'fine'))
    }, 'de'));
    const result = auditTree(root, 'de');
    assert.deepEqual(codes(result, 'a.md'), ['CANNIBALISES_GUIDE']);
    assert.deepEqual(codes(result, 'b.md'), []);
});

test('CANNIBALISES_GUIDE: the English tree ignores the German query', () => {
    const root = withQueries(makeRepo({'a.md': page('Discord level system bot setup', DESC)}));
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), []);
});

test('CANNIBALISES_GUIDE: a query shorter than two words is never matched', () => {
    const root = withQueries(makeRepo({'a.md': page('Giveaways in the community module', DESC)}));
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), []);
});

test('CANNIBALISES_GUIDE: a query is matched as whole words, not inside other words', () => {
    const root = withQueries(makeRepo({'a.md': page('Discord ticket botany guide', DESC)}));
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), []);
});

test('CANNIBALISES_GUIDE: the H1 counts when the frontmatter title is missing, funnel:false pages are exempt', () => {
    const root = withQueries(makeRepo({
        'a.md': `---\ndescription: "${DESC}"\n---\n\n# Discord ticket bot guide\n`,
        'b.md': page('Discord ticket bot settings', DESC.replace('sensible', 'fine'), 'funnel: false\n')
    }));
    const result = auditTree(root, 'en');
    assert.ok(codes(result, 'a.md').includes('CANNIBALISES_GUIDE'));
    assert.deepEqual(codes(result, 'b.md'), []);
});

test('without a queries file there is no CANNIBALISES_GUIDE', () => {
    const root = makeRepo({'a.md': page('Discord ticket bot settings', DESC)});
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), []);
});

test('extraQueries are added to the committed queries', () => {
    const root = withQueries(makeRepo({'a.md': page('Discord giveaway bot basics', DESC)}));
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), []);
    const result = auditTree(root, 'en', {extraQueries: {'discord-giveaway-bot': {en: 'discord giveaway bot', de: 'discord gewinnspiel bot'}}});
    assert.deepEqual(codes(result, 'a.md'), ['CANNIBALISES_GUIDE']);
});

test('--extra-queries on the CLI accepts a plain map and a {queries} wrapper', () => {
    const {spawnSync} = require('node:child_process');
    const script = path.join(__dirname, '..', '..', 'bin', 'audit-frontmatter.js');
    const root = makeRepo({'a.md': page('Discord giveaway bot basics', DESC)});
    const plain = path.join(root, 'plain.json');
    const wrapped = path.join(root, 'wrapped.json');
    const q = {'discord-giveaway-bot': {en: 'discord giveaway bot', de: 'discord gewinnspiel bot'}};
    fs.writeFileSync(plain, JSON.stringify(q));
    fs.writeFileSync(wrapped, JSON.stringify({version: 1, queries: q}));
    assert.equal(spawnSync('node', [script, '--root', root, '--locale', 'en'], {encoding: 'utf8'}).status, 0);
    for (const file of [plain, wrapped]) {
        const run = spawnSync('node', [script, '--root', root, '--locale', 'en', '--extra-queries', file, '--json'], {encoding: 'utf8'});
        assert.equal(run.status, 1);
        assert.equal(JSON.parse(run.stdout).en.findings[0].code, 'CANNIBALISES_GUIDE');
    }
    const missing = spawnSync('node', [script, '--root', root, '--extra-queries', path.join(root, 'nope.json')], {encoding: 'utf8'});
    assert.equal(missing.status, 2);
});

test('TITLE_HOW_TO: "How to" and "Wie " starts, and the whole words best, alternative and vs', () => {
    const root = makeRepo({
        'a.md': page('How to set up giveaways', DESC),
        'b.md': page('Best moderation options explained', DESC.replace('sensible', 'fine')),
        'c.md': page('Our bot vs another bot', DESC.replace('sensible', 'good')),
        'd.md': page('A modern alternative for your server', DESC.replace('sensible', 'nice')),
        'e.md': page('Bestseller and vsync notes', DESC.replace('sensible', 'clear'))
    });
    const result = auditTree(root, 'en');
    for (const f of ['a.md', 'b.md', 'c.md', 'd.md']) assert.deepEqual(codes(result, f), ['TITLE_HOW_TO'], f);
    assert.deepEqual(codes(result, 'e.md'), []);
    assert.equal(result.findings.find((f) => f.code === 'TITLE_HOW_TO').level, 'error');
});

test('TITLE_HOW_TO in the German tree: Wie, beste, Alternative, gegen', () => {
    const root = makeRepo({
        'a.md': page('Wie richte ich Giveaways ein', DESC),
        'b.md': page('Die beste Moderation fuer Server', DESC.replace('sensible', 'fine')),
        'c.md': page('Eine Alternative zu anderen Bots', DESC.replace('sensible', 'good')),
        'd.md': page('Schutz gegen Raids einrichten', DESC.replace('sensible', 'nice')),
        'e.md': page('Wiederherstellung von Backups', DESC.replace('sensible', 'clear'))
    }, 'de');
    const result = auditTree(root, 'de');
    for (const f of ['a.md', 'b.md', 'c.md', 'd.md']) assert.deepEqual(codes(result, f), ['TITLE_HOW_TO'], f);
    assert.deepEqual(codes(result, 'e.md'), []);
});

test('CANONICAL_OVERRIDE: canonical_url and noindex on a page that is not funnel:false', () => {
    const root = makeRepo({
        'a.md': page('A good page title', DESC, 'canonical_url: https://example.com/x\n'),
        'b.md': page('Another good title', DESC.replace('sensible', 'fine'), 'noindex: true\n'),
        'c.md': page('Third good page title', DESC.replace('sensible', 'good'), 'noindex: false\n'),
        'd.md': page('Fourth good page title', DESC.replace('sensible', 'nice'), 'funnel: false\nnoindex: true\n')
    });
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'a.md'), ['CANONICAL_OVERRIDE']);
    assert.deepEqual(codes(result, 'b.md'), ['CANONICAL_OVERRIDE']);
    assert.deepEqual(codes(result, 'c.md'), []);
    assert.deepEqual(codes(result, 'd.md'), []);
});

test('CANONICAL_OVERRIDE is also reported on pages that are skipped for other reasons', () => {
    const root = makeRepo({'scnx-api/a.md': page('A good page title', DESC, 'canonical_url: https://example.com/x\n')});
    assert.deepEqual(codes(auditTree(root, 'en'), 'a.md'), ['CANONICAL_OVERRIDE']);
});

test('INLINE_GUIDE_MISMATCH: a body link without inline_guides, and an inline_guides entry without a link', () => {
    const body = (text) => `\n${text}\n`;
    const root = makeRepo({
        'a.md': page('A good page title', DESC) + body('See [the guide](https://scnx.xyz/guides/discord-ticket-bot).'),
        'b.md': page('Another good title', DESC.replace('sensible', 'fine'), 'inline_guides: [discord-ticket-bot]\n') + body('No link here.'),
        'c.md': page('Third good page title', DESC.replace('sensible', 'good'), 'inline_guides: [discord-ticket-bot]\n') + body('[g](https://scnx.xyz/guides/discord-ticket-bot)'),
        'd.md': page('Fourth good page title', DESC.replace('sensible', 'nice')) + body('[g](https://scnx.xyz/guides/other-guide)')
    });
    const result = auditTree(root, 'en');
    assert.deepEqual(codes(result, 'a.md'), ['INLINE_GUIDE_MISMATCH']);
    assert.deepEqual(codes(result, 'b.md'), ['INLINE_GUIDE_MISMATCH']);
    assert.deepEqual(codes(result, 'c.md'), []);
    assert.deepEqual(codes(result, 'd.md'), ['INLINE_GUIDE_MISMATCH']);
});

test('INLINE_GUIDE_MISMATCH: German links under /de/guides/ count too', () => {
    const root = makeRepo({
        'a.md': page('A good page title', DESC) + '\n[g](https://scnx.xyz/de/guides/discord-ticket-bot)\n'
    }, 'de');
    assert.deepEqual(codes(auditTree(root, 'de'), 'a.md'), ['INLINE_GUIDE_MISMATCH']);
});

test('GUIDE_LINKS_STALE: a docs key that matches no page', () => {
    const root = withLinks(makeRepo({'a.md': page('A good page title', DESC)}), {...LINKS, docs: {'/docs/a/': ['discord-ticket-bot'], '/docs/gone/': ['discord-ticket-bot']}});
    const stale = auditTree(root, 'en').findings.filter((f) => f.code === 'GUIDE_LINKS_STALE');
    assert.equal(stale.length, 1);
    assert.equal(stale[0].file, 'src/data/guide-links.json');
    assert.equal(stale[0].level, 'error');
    assert.match(stale[0].message, /\/docs\/gone\//);
});

test('GUIDE_LINKS_STALE: the file does not parse, or lists an unknown slug', () => {
    const broken = withLinks(makeRepo({'a.md': page('A good page title', DESC)}), '{not json');
    assert.deepEqual(auditTree(broken, 'en').findings.map((f) => f.code), ['GUIDE_LINKS_STALE']);
    const unknown = withLinks(makeRepo({'a.md': page('A good page title', DESC)}), {...LINKS, docs: {'/docs/a/': ['missing-guide']}});
    assert.deepEqual(auditTree(unknown, 'en').findings.map((f) => f.code), ['GUIDE_LINKS_STALE']);
});

test('GUIDE_LINKS_STALE: routes follow slug and folder notes, a matching page is fine, the German tree does not repeat it', () => {
    const files = {'guide/guide.md': page('A good page title', DESC), 'b.md': page('Another good title', DESC.replace('sensible', 'fine'), 'slug: /custom/\n')};
    const root = withLinks(makeRepo(files), {...LINKS, docs: {'/docs/guide/': ['discord-ticket-bot'], '/docs/custom/': ['discord-ticket-bot']}});
    assert.deepEqual(auditTree(root, 'en').findings, []);
    const de = withLinks(makeRepo({'a.md': page('A good page title', DESC)}, 'de'), '{broken');
    assert.deepEqual(auditTree(de, 'de').findings, []);
});

test('GUIDE_LINKS_STALE is reported by the CLI even for --locale de', () => {
    const {spawnSync} = require('node:child_process');
    const script = path.join(__dirname, '..', '..', 'bin', 'audit-frontmatter.js');
    const root = withLinks(makeRepo({'a.md': page('A good page title', DESC)}, 'de'), '{broken');
    const run = spawnSync('node', [script, '--root', root, '--locale', 'de', '--json'], {encoding: 'utf8'});
    assert.equal(run.status, 1);
    assert.ok(JSON.parse(run.stdout).de.findings.some((f) => f.code === 'GUIDE_LINKS_STALE'));
});

function gitIn(cwd, ...args) {
    const {execFileSync} = require('node:child_process');
    return execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args], {cwd, encoding: 'utf8'});
}

test('--changed audits only what the branch changed, not what changed on the base branch since', () => {
    const {spawnSync} = require('node:child_process');
    const script = path.join(__dirname, '..', '..', 'bin', 'audit-frontmatter.js');
    // b.md is bad from the start and only fixed on main afterwards. The branch never touches it, so it must not be audited.
    // A plain two-dot diff against main would list it (the branch still has the bad copy) and report an extra finding.
    const root = makeRepo({'a.md': page('A good page title', DESC), 'b.md': page('Another good title', null), 'c.md': page('Third good page title', DESC.replace('sensible', 'clear'))});
    gitIn(root, 'init', '-q', '-b', 'main');
    gitIn(root, 'add', '.');
    gitIn(root, 'commit', '-q', '-m', 'base');
    gitIn(root, 'checkout', '-q', '-b', 'feature');
    fs.writeFileSync(path.join(root, 'docs', 'a.md'), page('A good page title', null));
    gitIn(root, 'commit', '-q', '-am', 'branch change');
    gitIn(root, 'checkout', '-q', 'main');
    fs.writeFileSync(path.join(root, 'docs', 'b.md'), page('Another good title', DESC.replace('sensible', 'fine')));
    gitIn(root, 'commit', '-q', '-am', 'base moved on');
    gitIn(root, 'checkout', '-q', 'feature');
    const run = () => spawnSync('node', [script, '--root', root, '--locale', 'en', '--changed', 'main', '--json'], {encoding: 'utf8'});
    let out = run();
    assert.equal(out.status, 1);
    assert.deepEqual(JSON.parse(out.stdout).en.findings.map((f) => f.file), ['docs/a.md']);
    // An uncommitted change on the branch is still seen by a local run.
    fs.writeFileSync(path.join(root, 'docs', 'c.md'), page('Third good page title', null));
    out = run();
    assert.deepEqual(JSON.parse(out.stdout).en.findings.map((f) => f.file).sort(), ['docs/a.md', 'docs/c.md']);
});

test('--changed without a value exits 2 with a clear message', () => {
    const {spawnSync} = require('node:child_process');
    const script = path.join(__dirname, '..', '..', 'bin', 'audit-frontmatter.js');
    const root = makeRepo({'a.md': page('A good page title', DESC)});
    for (const argv of [['--changed'], ['--changed', '--json'], ['--locale', 'en', '--changed']]) {
        const run = spawnSync('node', [script, '--root', root, ...argv], {encoding: 'utf8'});
        assert.equal(run.status, 2, argv.join(' '));
        assert.match(run.stderr, /--changed needs a git ref/);
    }
});

test('--locale and --extra-queries without a value also exit 2', () => {
    const {spawnSync} = require('node:child_process');
    const script = path.join(__dirname, '..', '..', 'bin', 'audit-frontmatter.js');
    const root = makeRepo({'a.md': page('A good page title', DESC)});
    assert.equal(spawnSync('node', [script, '--root', root, '--extra-queries', '--json'], {encoding: 'utf8'}).status, 2);
    assert.equal(spawnSync('node', [script, '--root', root, '--locale', '--json'], {encoding: 'utf8'}).status, 2);
});

test('the audit CI step needs no npm install: only Node built-ins and relative requires', () => {
    const bin = path.join(__dirname, '..', '..', 'bin');
    const files = [path.join(bin, 'audit-frontmatter.js'), ...fs.readdirSync(path.join(bin, 'lib')).map((f) => path.join(bin, 'lib', f))];
    for (const file of files) {
        const specs = [...fs.readFileSync(file, 'utf8').matchAll(/\brequire\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]);
        for (const spec of specs) {
            assert.ok(spec.startsWith('node:') || spec.startsWith('./') || spec.startsWith('../'), `${path.basename(file)} requires ${spec}`);
        }
    }
});
