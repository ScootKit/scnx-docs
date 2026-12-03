'use strict';

// Search title and description overrides for the generated Custom Commands reference pages.
// The data lives in bin/data/ccv3-reference-meta.json:
//   {version: 1, en: {"<path below the docs tree root>": {title, description}}, de: {...}}
// Keys look like "custom-commands/reference/triggers/bot-user.md". The generator calls applyMeta()
// on every page it writes, so the strings survive a regeneration.

const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_META = path.join(__dirname, '..', 'data', 'ccv3-reference-meta.json');
const PAGE_PREFIX = 'custom-commands/';

// Without `file` the default meta file is used, and it may be absent (no overrides then). A caller
// that was handed the path explicitly (the generator's --meta) passes {required: true}: a missing file
// then throws, so a typo cannot silently regenerate pages without their search copy.
function loadMeta(file, {required = false} = {}) {
    const f = file || DEFAULT_META;
    if (!fs.existsSync(f)) {
        if (required) throw new Error(`Meta file not found: ${f}`);
        return {version: 1};
    }
    return JSON.parse(fs.readFileSync(f, 'utf8'));
}

function metaKey(rel) {
    return PAGE_PREFIX + rel;
}

function entryFor(meta, locale, rel) {
    const entries = meta && meta[locale];
    if (!entries) return null;
    const e = entries[metaKey(rel)];
    return e && typeof e === 'object' ? e : null;
}

function quote(value) {
    return JSON.stringify(String(value).replace(/\s*\n+\s*/g, ' '));
}

// Replaces the title and description lines in the frontmatter of `content`. Every other line, the
// field order and the body stay as they are. Without an entry, or without a field, nothing changes.
function applyMeta(content, entry) {
    if (!entry) return content;
    const lines = content.split('\n');
    if (lines[0] !== '---') return content;
    const end = lines.indexOf('---', 1);
    if (end < 0) return content;
    for (const key of ['title', 'description']) {
        if (typeof entry[key] !== 'string') continue;
        for (let i = 1; i < end; i++) {
            if (lines[i].startsWith(key + ': ')) {
                lines[i] = `${key}: ${quote(entry[key])}`;
                break;
            }
        }
    }
    return lines.join('\n');
}

module.exports = {DEFAULT_META, loadMeta, metaKey, entryFor, applyMeta, quote};
