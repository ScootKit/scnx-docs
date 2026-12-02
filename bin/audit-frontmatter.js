#!/usr/bin/env node
'use strict';

// Audits docs titles and descriptions against docs-seo-rules (constants below).
// Usage: node bin/audit-frontmatter.js [--locale en|de|all] [--changed <git-ref>] [--json] [--summary] [--root <dir>]
//        [--extra-queries <json>]
// --changed <ref> audits only the files this branch changed since it left <ref> (the merge base, plus uncommitted work).
// --extra-queries adds guide search phrases ({slug: {en, de}} or {queries: {...}}) to the committed
// bin/data/guide-queries.json, to audit against guides that are not released yet. Never commit that file.
// Exit code 1 when an error finding exists.

const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {parseDoc, effectiveTitle} = require('./lib/frontmatter');
const {listDocFiles, docsRoot, docRoute} = require('./lib/routes');
const {titleMatchesQuery, readQueriesFile, queriesFor, words} = require('./lib/queries');
const {TITLE_MIN_WORDS, TITLE_MAX_CHARS, DESC_MIN_CHARS, DESC_MAX_CHARS} = require('./lib/rules');


const LOCALES = ['en', 'de'];
const GUIDE_LINKS_FILE = 'src/data/guide-links.json';
const GUIDE_QUERIES_FILE = 'bin/data/guide-queries.json';
const GUIDE_URL = /scnx\.xyz\/(?:de\/)?guides\/([a-z0-9][a-z0-9-]*)/g;
// Per tree: how-to openings and comparison words that belong to guides, not to docs titles.
const HOW_TO = {
    en: {start: /^how to\b/i, words: new Set(['best', 'alternative', 'alternatives', 'vs', 'versus'])},
    de: {start: /^wie\s/i, words: new Set(['beste', 'besten', 'bester', 'bestes', 'alternative', 'alternativen', 'gegen'])}
};

function norm(value) {
    return String(value).trim().replace(/\s+/g, ' ').toLowerCase();
}

function str(value) {
    return typeof value === 'string' ? value.trim() : '';
}

/** Returns a reason string when the page is outside the audit, else null. */
function skipReason(rel, doc) {
    if (rel === 'scnx-api' || rel.startsWith('scnx-api/')) return 'scnx-api';
    const funnel = doc.data.funnel;
    if (funnel === false || funnel === 'false') return 'funnel-false';
    if ((doc.body || '').includes('<OutdatedWarning')) return 'outdated';
    return null;
}

function finding(ctx, rel, code, level, message) {
    return {file: ctx.prefix + rel, code, level, message};
}

function isTruthy(value) {
    return value !== undefined && value !== false && value !== 'false' && value !== '';
}

function listOf(value) {
    if (Array.isArray(value)) return value.filter((v) => typeof v === 'string');
    return typeof value === 'string' && value !== '' ? [value] : [];
}

/** A docs page must stay indexable at its own URL, unless it is out of the funnel (funnel: false). */
function canonicalFindings(rel, doc, ctx) {
    const robots = typeof doc.data.robots === 'string' ? doc.data.robots : '';
    if (!('canonical_url' in doc.data) && !isTruthy(doc.data.noindex) && !/noindex/i.test(robots)) return [];
    return [finding(ctx, rel, 'CANONICAL_OVERRIDE', 'error', 'canonical_url or noindex on a page that is not funnel: false')];
}

function guideFindings(rel, doc, title, ctx) {
    const out = [];
    const locale = ctx.locale || 'en';
    if (title !== '') {
        for (const {slug, query} of ctx.queries || []) {
            if (titleMatchesQuery(title, query)) {
                out.push(finding(ctx, rel, 'CANNIBALISES_GUIDE', 'error', `Title matches the search phrase "${query}" of guide ${slug}: "${title}"`));
            }
        }
        const rule = HOW_TO[locale] || HOW_TO.en;
        const hit = rule.start.test(title) ? 'how-to opening' : words(title).find((w) => rule.words.has(w));
        if (hit) out.push(finding(ctx, rel, 'TITLE_HOW_TO', 'error', `Title reads like a guide (${hit}): "${title}"`));
    }
    const linked = new Set([...(doc.body || '').matchAll(GUIDE_URL)].map((m) => m[1]));
    const inline = new Set(listOf(doc.data.inline_guides));
    for (const slug of linked) {
        if (!inline.has(slug)) out.push(finding(ctx, rel, 'INLINE_GUIDE_MISMATCH', 'error', `Body links to guide ${slug} but inline_guides does not list it`));
    }
    for (const slug of inline) {
        if (!linked.has(slug)) out.push(finding(ctx, rel, 'INLINE_GUIDE_MISMATCH', 'error', `inline_guides lists ${slug} but the body does not link to it`));
    }
    return out;
}

function auditPage(rel, doc, ctx) {
    const reason = skipReason(rel, doc);
    if (reason === 'funnel-false') return [];
    if (reason) return canonicalFindings(rel, doc, ctx);
    const out = [...canonicalFindings(rel, doc, ctx)];
    const title = effectiveTitle(doc);
    const description = str(doc.data.description);

    if (str(doc.data.title) === '') {
        out.push(finding(ctx, rel, 'TITLE_MISSING', 'error', 'No title in the frontmatter'));
    }
    if (title !== '') {
        const words = title.split(/\s+/).length;
        if (words < TITLE_MIN_WORDS) {
            out.push(finding(ctx, rel, 'TITLE_SHORT', 'error', `Title has ${words} word(s), at least ${TITLE_MIN_WORDS} needed: "${title}"`));
        }
        if (title.length > TITLE_MAX_CHARS) {
            out.push(finding(ctx, rel, 'TITLE_LONG', 'warn', `Title has ${title.length} characters, at most ${TITLE_MAX_CHARS} recommended`));
        }
        if ((ctx.titleCounts.get(norm(title)) || 0) > 1) {
            out.push(finding(ctx, rel, 'TITLE_DUPLICATE', 'error', `Title is used on more than one page: "${title}"`));
        }
    }
    if (description === '') {
        out.push(finding(ctx, rel, 'DESC_MISSING', 'error', 'No description in the frontmatter'));
    } else {
        if (description.length < DESC_MIN_CHARS || description.length > DESC_MAX_CHARS) {
            out.push(finding(ctx, rel, 'DESC_LENGTH', 'error', `Description has ${description.length} characters, ${DESC_MIN_CHARS} to ${DESC_MAX_CHARS} needed`));
        }
        if ((ctx.descCounts.get(norm(description)) || 0) > 1) {
            out.push(finding(ctx, rel, 'DESC_DUPLICATE', 'error', 'Description is used on more than one page'));
        }
    }
    out.push(...guideFindings(rel, doc, title, ctx));
    return out;
}

function prefixFor(root, locale) {
    return path.relative(root, docsRoot(root, locale)).split(path.sep).join('/') + '/';
}

function readEntries(root, locale) {
    const base = docsRoot(root, locale);
    return listDocFiles(root, locale).map((rel) => ({rel, doc: parseDoc(fs.readFileSync(path.join(base, rel), 'utf8'))}));
}

function routesOf(entries) {
    return new Set(entries.map(({rel, doc}) => docRoute(rel, doc.data, 'en')));
}

/** Checks the shipped guide-links.json against the English pages. No file, no findings. */
function auditGuideLinks(root, routes) {
    const file = path.join(root, GUIDE_LINKS_FILE);
    if (!fs.existsSync(file)) return [];
    const stale = (message) => ({file: GUIDE_LINKS_FILE, code: 'GUIDE_LINKS_STALE', level: 'error', message});
    let links;
    try {
        links = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
        return [stale(`guide-links.json does not parse: ${error.message}`)];
    }
    if (!links || typeof links !== 'object' || typeof links.docs !== 'object' || typeof links.guides !== 'object' || !Array.isArray(links.hubs)) {
        return [stale('guide-links.json has no guides, docs and hubs')];
    }
    const known = routes || routesOf(readEntries(root, 'en'));
    const out = [];
    for (const [route, slugs] of Object.entries(links.docs)) {
        if (!known.has(route)) out.push(stale(`docs path ${route} matches no page`));
        for (const slug of slugs) {
            if (!links.guides[slug]) out.push(stale(`docs path ${route} lists unknown guide ${slug}`));
        }
    }
    for (const hub of links.hubs) {
        if (![...known].some((route) => route.startsWith(hub.prefix))) out.push(stale(`hub prefix ${hub.prefix} matches no page`));
    }
    return out;
}

function auditTree(root, locale, options = {}) {
    const entries = readEntries(root, locale);
    const queryMap = {...readQueriesFile(path.join(root, GUIDE_QUERIES_FILE)), ...(options.extraQueries || {})};
    const ctx = {
        titleCounts: new Map(), descCounts: new Map(), prefix: prefixFor(root, locale),
        locale, queries: queriesFor(queryMap, locale)
    };
    const skipped = [];
    const active = [];
    for (const entry of entries) {
        const reason = skipReason(entry.rel, entry.doc);
        if (reason) skipped.push({file: ctx.prefix + entry.rel, reason});
        else active.push(entry);
    }
    for (const {doc} of active) {
        const title = effectiveTitle(doc);
        if (title !== '') ctx.titleCounts.set(norm(title), (ctx.titleCounts.get(norm(title)) || 0) + 1);
        const description = str(doc.data.description);
        if (description !== '') ctx.descCounts.set(norm(description), (ctx.descCounts.get(norm(description)) || 0) + 1);
    }
    const findings = [];
    // auditPage skips most rules for skipped pages itself; canonical_url and noindex are still reported.
    for (const {rel, doc} of entries) findings.push(...auditPage(rel, doc, ctx));
    if (locale === 'en') findings.push(...auditGuideLinks(root, routesOf(entries)));
    return {pages: entries.length, skipped, findings};
}

function topDir(file) {
    const marker = file.indexOf('/current/');
    const rel = marker === -1 ? file.replace(/^docs\//, '') : file.slice(marker + '/current/'.length);
    const parts = rel.split('/');
    return parts.length > 1 ? parts[0] : '(root)';
}

function summarize(result) {
    const byCode = {};
    const byDir = {};
    for (const f of result.findings) {
        byCode[f.code] = (byCode[f.code] || 0) + 1;
        const dir = topDir(f.file);
        byDir[dir] = byDir[dir] || {};
        byDir[dir][f.code] = (byDir[dir][f.code] || 0) + 1;
    }
    return {pages: result.pages, skipped: result.skipped.length, byCode, byDir};
}

function changedFiles(root, ref) {
    const git = (args) => execFileSync('git', args, {cwd: root, encoding: 'utf8'}).split('\n').filter(Boolean);
    // Diff against the merge base, so files that only changed on the base branch since are not audited.
    // The working tree is included, so a local run sees uncommitted edits too.
    const base = git(['merge-base', ref, 'HEAD'])[0];
    const changed = git(['diff', '--name-only', '--diff-filter=ACMR', base, '--']);
    const untracked = git(['ls-files', '--others', '--exclude-standard']);
    return new Set([...changed, ...untracked]);
}

function parseArgs(argv) {
    const args = {locale: 'all', changed: null, json: false, summary: false, root: path.join(__dirname, '..'), extraQueries: null};
    const valueOf = (i, flag, what) => {
        const value = argv[i + 1];
        if (value === undefined || value.startsWith('--')) throw new Error(`${flag} needs ${what}`);
        return value;
    };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--json') args.json = true;
        else if (a === '--summary') args.summary = true;
        else if (a === '--locale') args.locale = valueOf(i++, a, 'a value');
        else if (a === '--changed') args.changed = valueOf(i++, a, 'a git ref');
        else if (a === '--root') args.root = path.resolve(valueOf(i++, a, 'a directory'));
        else if (a === '--extra-queries') args.extraQueries = valueOf(i++, a, 'a file');
        else throw new Error(`Unknown argument: ${a}`);
    }
    if (args.locale !== 'all' && !LOCALES.includes(args.locale)) throw new Error(`Unknown locale: ${args.locale}`);
    return args;
}

function printSummary(locale, result) {
    const s = summarize(result);
    console.log(`== ${locale}: ${s.pages} pages, ${s.skipped} skipped, ${result.findings.length} findings`);
    for (const [code, count] of Object.entries(s.byCode).sort()) console.log(`  ${code.padEnd(16)} ${count}`);
    console.log('  by top-level directory:');
    for (const [dir, codes] of Object.entries(s.byDir).sort()) {
        const total = Object.values(codes).reduce((a, b) => a + b, 0);
        const detail = Object.entries(codes).sort().map(([c, n]) => `${c}=${n}`).join(' ');
        console.log(`    ${dir.padEnd(22)} ${String(total).padStart(4)}  ${detail}`);
    }
}

function main(argv) {
    const args = parseArgs(argv);
    const locales = args.locale === 'all' ? LOCALES : [args.locale];
    const changed = args.changed ? changedFiles(args.root, args.changed) : null;
    const extraQueries = args.extraQueries ? readQueriesFile(path.resolve(args.extraQueries), {required: true}) : {};
    const results = {};
    let hasError = false;
    for (const locale of locales) {
        const result = auditTree(args.root, locale, {extraQueries});
        // The guide links file is checked with the English tree; a German-only run still reports it.
        if (locale !== 'en' && !locales.includes('en') && locale === locales[0]) result.findings.push(...auditGuideLinks(args.root));
        if (changed) {
            result.findings = result.findings.filter((f) => changed.has(f.file));
            result.skipped = result.skipped.filter((f) => changed.has(f.file));
        }
        results[locale] = result;
        if (result.findings.some((f) => f.level === 'error')) hasError = true;
    }
    if (args.json) {
        console.log(JSON.stringify(results, null, 2));
    } else if (args.summary) {
        for (const locale of locales) printSummary(locale, results[locale]);
    } else {
        for (const locale of locales) {
            for (const f of results[locale].findings) console.log(`${f.file}: ${f.level} ${f.code} ${f.message}`);
        }
        const total = locales.reduce((n, l) => n + results[l].findings.length, 0);
        console.log(`${total} finding(s)`);
    }
    return hasError ? 1 : 0;
}

if (require.main === module) {
    try {
        process.exitCode = main(process.argv.slice(2));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 2;
    }
}

module.exports = {
    auditPage, auditTree, auditGuideLinks, summarize, skipReason,
    TITLE_MIN_WORDS, TITLE_MAX_CHARS, DESC_MIN_CHARS, DESC_MAX_CHARS
};
