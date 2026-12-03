'use strict';

// Route logic for the docs plugin, mirroring @docusaurus/plugin-content-docs (routeBasePath 'docs',
// trailingSlash true). File paths are relative to the docs tree root, so docs/custom-bot.md is
// 'custom-bot.md'. German pages live under /de/.

const fs = require('node:fs');
const path = require('node:path');

const NUMBER_PREFIX = /^(\d+)\s*[-_.]+\s*([^-_.\s].*)$/;

function stripNumberPrefix(segment) {
    const m = NUMBER_PREFIX.exec(segment);
    return m ? m[2] : segment;
}

function docsRoot(root, locale) {
    if (locale === 'en') return path.join(root, 'docs');
    return path.join(root, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current');
}

// Docusaurus ignores files and folders that start with an underscore, tests and node_modules.
function isExcluded(name) {
    return name.startsWith('_') || name === 'node_modules' || name === '__tests__' || /\.test\.(md|mdx)$/.test(name);
}

function listDocFiles(root, locale) {
    const base = docsRoot(root, locale);
    if (!fs.existsSync(base)) return [];
    const out = [];
    const walk = (dir, rel) => {
        for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
            if (isExcluded(entry.name)) continue;
            const relPath = rel ? `${rel}/${entry.name}` : entry.name;
            if (entry.isDirectory()) walk(path.join(dir, entry.name), relPath);
            else if (/\.mdx?$/.test(entry.name)) out.push(relPath);
        }
    };
    walk(base, '');
    return out.sort();
}

function docRoute(relFile, data = {}, locale = 'en') {
    const posix = relFile.split(path.sep).join('/');
    const parts = posix.split('/');
    const fileName = parts.pop().replace(/\.mdx?$/, '');
    const dirs = parts.map(stripNumberPrefix);
    const dirName = dirs.length ? dirs[dirs.length - 1] : '';
    const lowerFile = stripNumberPrefix(fileName).toLowerCase();
    const isCategoryIndex = lowerFile === 'index' || lowerFile === 'readme' || (dirName !== '' && lowerFile === dirName.toLowerCase());
    const baseId = stripNumberPrefix(typeof data.id === 'string' && data.id !== '' ? data.id : fileName);

    let slug;
    const fmSlug = typeof data.slug === 'string' && data.slug !== '' ? data.slug : null;
    if (fmSlug !== null) {
        slug = fmSlug.startsWith('/') ? fmSlug : path.posix.join('/', ...dirs, fmSlug);
    } else if (isCategoryIndex) {
        slug = '/' + dirs.join('/');
    } else {
        slug = '/' + [...dirs, baseId].join('/');
    }
    slug = path.posix.normalize(slug).replace(/^\/+|\/+$/g, '');
    const prefix = locale === 'en' ? '' : `/${locale}`;
    return `${prefix}/docs/${slug}${slug === '' ? '' : '/'}`;
}

module.exports = {docRoute, listDocFiles, docsRoot};
