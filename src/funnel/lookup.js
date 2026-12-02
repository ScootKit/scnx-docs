'use strict';

// Maps a docs page to the guides and the product hub it should link to. Plain CommonJS with no
// Node-only requires: the docs site bundles this file for the browser.

const SITE = 'https://scnx.xyz';
const APP = 'https://scnx.app';

function withSlashes(value) {
    let out = String(value || '').split(/[?#]/)[0];
    if (!out.startsWith('/')) out = '/' + out;
    if (!out.endsWith('/')) out += '/';
    return out;
}

/** '/de/docs/x/intro/' with base '/de/' becomes '/docs/x/intro/'. */
function normalizeDocPath(permalink, baseUrl) {
    const path = withSlashes(permalink);
    const base = withSlashes(baseUrl || '/');
    if (base === '/') return path;
    return path.startsWith(base) ? path.slice(base.length - 1) : path;
}

function isGerman(locale) {
    return locale === 'de';
}

function toList(value) {
    if (Array.isArray(value)) return value.filter((v) => typeof v === 'string');
    return typeof value === 'string' && value !== '' ? [value] : [];
}

function pickHub(docPath, hubs, locale) {
    let best = null;
    for (const hub of hubs || []) {
        if (!docPath.startsWith(hub.prefix)) continue;
        if (best === null || hub.prefix.length > best.prefix.length) best = hub;
    }
    if (best === null) return null;
    const label = (isGerman(locale) ? best.label.de : best.label.en) || best.label.en;
    return {label, href: `${SITE}${isGerman(locale) ? '/de' : ''}${best.path}`};
}

function funnelFor(docPath, locale, links, frontMatter) {
    const fm = frontMatter || {};
    if (fm.funnel === false || fm.funnel === 'false') return {guides: [], hub: null};
    const de = isGerman(locale);
    const inline = new Set(toList(fm.inline_guides));
    const guides = [];
    for (const slug of (links.docs && links.docs[docPath]) || []) {
        const guide = links.guides && links.guides[slug];
        if (!guide || inline.has(slug)) continue;
        guides.push({
            slug,
            title: (de ? guide.title.de : guide.title.en) || guide.title.en,
            href: `${SITE}${de ? '/de' : ''}/guides/${slug}`
        });
    }
    return {guides, hub: pickHub(docPath, links.hubs, locale)};
}

function ctaHref(locale, docPath) {
    const m = /^\/docs\/([^/]+)/.exec(docPath || '');
    return `${APP}/${locale}?ref=docs-${m ? m[1] : 'docs'}`;
}

module.exports = {normalizeDocPath, funnelFor, ctaHref};
