#!/usr/bin/env node
'use strict';

// Audits docs titles and descriptions against docs-seo-rules (constants below).
// Usage: node bin/audit-frontmatter.js [--locale en|de|all] [--changed <git-ref>] [--json] [--summary] [--root <dir>]
// Exit code 1 when an error finding exists.

const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {parseDoc, effectiveTitle} = require('./lib/frontmatter');
const {listDocFiles, docsRoot} = require('./lib/routes');

const TITLE_MIN_WORDS = 3;
const TITLE_MAX_CHARS = 48;
const DESC_MIN_CHARS = 70;
const DESC_MAX_CHARS = 160;

const LOCALES = ['en', 'de'];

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

function auditPage(rel, doc, ctx) {
    if (skipReason(rel, doc)) return [];
    const out = [];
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
    return out;
}

function prefixFor(root, locale) {
    return path.relative(root, docsRoot(root, locale)).split(path.sep).join('/') + '/';
}

function auditTree(root, locale) {
    const base = docsRoot(root, locale);
    const files = listDocFiles(root, locale);
    const entries = files.map((rel) => ({rel, doc: parseDoc(fs.readFileSync(path.join(base, rel), 'utf8'))}));
    const ctx = {titleCounts: new Map(), descCounts: new Map(), prefix: prefixFor(root, locale)};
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
    for (const {rel, doc} of active) findings.push(...auditPage(rel, doc, ctx));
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
    const changed = git(['diff', '--name-only', '--diff-filter=ACMR', ref, '--']);
    const untracked = git(['ls-files', '--others', '--exclude-standard']);
    return new Set([...changed, ...untracked]);
}

function parseArgs(argv) {
    const args = {locale: 'all', changed: null, json: false, summary: false, root: path.join(__dirname, '..')};
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--json') args.json = true;
        else if (a === '--summary') args.summary = true;
        else if (a === '--locale') args.locale = argv[++i];
        else if (a === '--changed') args.changed = argv[++i];
        else if (a === '--root') args.root = path.resolve(argv[++i]);
        else throw new Error(`Unknown argument: ${a}`);
    }
    if (args.locale !== 'all' && args.locale !== undefined && !LOCALES.includes(args.locale)) throw new Error(`Unknown locale: ${args.locale}`);
    if (args.changed === undefined) throw new Error('--changed needs a git ref');
    if (args.locale === undefined) throw new Error('--locale needs a value');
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
    const results = {};
    let hasError = false;
    for (const locale of locales) {
        const result = auditTree(args.root, locale);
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
    auditPage, auditTree, summarize, skipReason,
    TITLE_MIN_WORDS, TITLE_MAX_CHARS, DESC_MIN_CHARS, DESC_MAX_CHARS
};
