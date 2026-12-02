'use strict';

// Guide search phrases ("queries") and the matching rule that keeps docs titles from competing
// with the guides on scnx.xyz. The committed file bin/data/guide-queries.json holds the phrases of
// released guides only; --extra-queries lets an operator audit against more phrases without
// committing them.

const fs = require('node:fs');

const MIN_QUERY_WORDS = 2;

/** Lower-cased words; every run of non-letters and non-digits (hyphens, spaces, punctuation) separates words. */
function words(text) {
    return String(text).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

/** True when the title equals the query or contains it as whole words. Queries under two words never match. */
function titleMatchesQuery(title, query) {
    const q = words(query);
    if (q.length < MIN_QUERY_WORDS) return false;
    const t = words(title);
    for (let i = 0; i + q.length <= t.length; i++) {
        if (q.every((word, j) => t[i + j] === word)) return true;
    }
    return false;
}

/** Reads {slug: {en, de}} or {queries: {slug: {en, de}}}. A missing file gives {} unless required. */
function readQueriesFile(file, {required = false} = {}) {
    if (!fs.existsSync(file)) {
        if (required) throw new Error(`Queries file not found: ${file}`);
        return {};
    }
    let data;
    try {
        data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
        throw new Error(`Queries file ${file} does not parse: ${error.message}`);
    }
    const map = data && typeof data === 'object' && data.queries && typeof data.queries === 'object' ? data.queries : data;
    if (!map || typeof map !== 'object' || Array.isArray(map)) throw new Error(`Queries file ${file} is not a map of slug to {en, de}`);
    return map;
}

/** Flat list of {slug, query} for one locale; slugs without a phrase in that locale are left out. */
function queriesFor(map, locale) {
    const out = [];
    for (const [slug, phrases] of Object.entries(map || {})) {
        const query = phrases && typeof phrases[locale] === 'string' ? phrases[locale].trim() : '';
        if (query !== '') out.push({slug, query});
    }
    return out;
}

module.exports = {words, titleMatchesQuery, readQueriesFile, queriesFor, MIN_QUERY_WORDS};
