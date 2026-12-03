#!/usr/bin/env node
'use strict';

// Applies title and description edits to docs frontmatter, all or nothing.
// Usage: node bin/apply-frontmatter.js <edits.json> [--dry-run] [--root <dir>]
// edits.json maps repo-relative paths to {title?, description?}. The body is never touched.

const fs = require('node:fs');
const path = require('node:path');
const {parseDoc, effectiveTitle, setKeys} = require('./lib/frontmatter');
const {TITLE_MAX_CHARS, DESC_MIN_CHARS, DESC_MAX_CHARS} = require('./lib/rules');

const ALLOWED_PATH = [
    /^docs\/.+\.mdx?$/,
    /^i18n\/[^/]+\/docusaurus-plugin-content-docs\/current\/.+\.mdx?$/
];
const ALLOWED_KEYS = ['title', 'description'];
const FORBIDDEN = [
    [/\u2014/, 'an em dash'],
    [/\u2013/, 'an en dash'],
    [/[\u2018\u2019\u201A\u201B\u201C\u201D\u201E\u201F]/, 'a smart quote'],
    [/[\u00A0\u202F\u2007]/, 'a non-breaking space'],
    [/[\r\n\u2028\u2029]/, 'a newline']
];

function checkPath(root, rel) {
    if (typeof rel !== 'string' || rel === '') return 'path is empty';
    if (rel.includes('\\') || rel.split('/').some((seg) => seg === '..' || seg === '.' || seg === '')) {
        return 'path must be a clean repo-relative path';
    }
    if (!ALLOWED_PATH.some((re) => re.test(rel))) {
        return 'path is outside docs/ and i18n/*/docusaurus-plugin-content-docs/current/ (md and mdx only)';
    }
    const abs = path.resolve(root, rel);
    if (!abs.startsWith(path.resolve(root) + path.sep)) return 'path escapes the repository';
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return 'unknown path, no such file';
    return null;
}

function checkEdit(edit) {
    const problems = [];
    if (edit === null || typeof edit !== 'object' || Array.isArray(edit)) return ['edit must be an object with title and/or description'];
    const keys = Object.keys(edit);
    if (keys.length === 0) problems.push('edit has no keys');
    for (const key of keys) {
        if (!ALLOWED_KEYS.includes(key)) {
            problems.push(`key "${key}" is not allowed, only title and description`);
            continue;
        }
        const value = edit[key];
        if (typeof value !== 'string') {
            problems.push(`${key} must be a string`);
            continue;
        }
        for (const [re, label] of FORBIDDEN) {
            if (re.test(value)) problems.push(`${key} contains ${label}: ${JSON.stringify(value)}`);
        }
        if (value.trim() === '') problems.push(`${key} is empty`);
        if (key === 'title' && value.length > TITLE_MAX_CHARS) {
            problems.push(`title has ${value.length} characters, at most ${TITLE_MAX_CHARS} allowed: ${JSON.stringify(value)}`);
        }
        if (key === 'description' && (value.length < DESC_MIN_CHARS || value.length > DESC_MAX_CHARS)) {
            problems.push(`description has ${value.length} characters, ${DESC_MIN_CHARS} to ${DESC_MAX_CHARS} needed: ${JSON.stringify(value)}`);
        }
    }
    return problems;
}

function nextText(text, edit) {
    const doc = parseDoc(text);
    const keys = {};
    if (typeof edit.title === 'string' && doc.data.title !== edit.title) {
        keys.title = edit.title;
        const old = effectiveTitle(doc);
        const hasLabel = typeof doc.data.sidebar_label === 'string' && doc.data.sidebar_label.trim() !== '';
        if (!hasLabel && old !== '' && old !== edit.title) keys.sidebar_label = old;
    }
    if (typeof edit.description === 'string' && doc.data.description !== edit.description) {
        keys.description = edit.description;
    }
    return Object.keys(keys).length ? setKeys(text, keys) : text;
}

function applyEdits(root, edits, opts = {}) {
    if (edits === null || typeof edits !== 'object' || Array.isArray(edits)) {
        throw new Error('Refused: edits must be an object mapping paths to {title, description}');
    }
    const problems = [];
    const plan = [];
    for (const [rel, edit] of Object.entries(edits)) {
        const pathProblem = checkPath(root, rel);
        if (pathProblem) {
            problems.push(`${rel}: ${pathProblem}`);
            continue;
        }
        const editProblems = checkEdit(edit);
        if (editProblems.length) {
            problems.push(...editProblems.map((p) => `${rel}: ${p}`));
            continue;
        }
        const abs = path.resolve(root, rel);
        const text = fs.readFileSync(abs, 'utf8');
        plan.push({rel, abs, text, next: nextText(text, edit)});
    }
    if (problems.length) {
        throw new Error(`Refused, nothing written:\n${problems.map((p) => '  ' + p).join('\n')}`);
    }
    const changed = [];
    const unchanged = [];
    for (const item of plan) (item.next === item.text ? unchanged : changed).push(item.rel);
    if (!opts.dryRun) {
        for (const item of plan) if (item.next !== item.text) fs.writeFileSync(item.abs, item.next);
    }
    return {changed, unchanged};
}

function parseArgs(argv) {
    const args = {file: null, dryRun: false, root: path.join(__dirname, '..')};
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--dry-run') args.dryRun = true;
        else if (a === '--root') args.root = path.resolve(argv[++i] ?? '');
        else if (a.startsWith('--')) throw new Error(`Unknown argument: ${a}`);
        else if (args.file === null) args.file = a;
        else throw new Error(`Unexpected argument: ${a}`);
    }
    if (!args.file) throw new Error('Usage: node bin/apply-frontmatter.js <edits.json> [--dry-run]');
    return args;
}

function main(argv) {
    const args = parseArgs(argv);
    const edits = JSON.parse(fs.readFileSync(args.file, 'utf8'));
    const result = applyEdits(args.root, edits, {dryRun: args.dryRun});
    console.log(`${args.dryRun ? 'Dry run: ' : ''}${result.changed.length} changed, ${result.unchanged.length} unchanged`);
    for (const rel of result.changed) console.log(`  changed ${rel}`);
}

if (require.main === module) {
    try {
        main(process.argv.slice(2));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = {applyEdits};
