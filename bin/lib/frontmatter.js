'use strict';

// A small frontmatter reader/writer for the shapes used in this repo. It is not a YAML library:
// flat key/value pairs, quoted and plain scalars, folded and literal blocks, inline and block
// lists, booleans. Anything else (nested maps, anchors) is kept verbatim as a string.

const KEY_LINE = /^([A-Za-z0-9_.-]+):(?:[ \t]+(.*))?$/;

function splitFrontmatter(text) {
    const src = text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text;
    const lines = src.split('\n');
    if (lines[0].replace(/\r$/, '').trimEnd() !== '---') return null;
    for (let i = 1; i < lines.length; i++) {
        if (lines[i].replace(/\r$/, '').trimEnd() === '---') return {lines, end: i};
    }
    return null;
}

function stripCr(line) {
    return line.endsWith('\r') ? line.slice(0, -1) : line;
}

function unquoteDouble(raw) {
    const m = /^"((?:[^"\\]|\\.)*)"\s*(?:#.*)?$/.exec(raw);
    if (!m) return null;
    return m[1].replace(/\\(.)/g, (all, ch) => ({n: '\n', t: '\t', '"': '"', '\\': '\\', '/': '/'}[ch] ?? all));
}

function unquoteSingle(raw) {
    const m = /^'((?:[^']|'')*)'\s*(?:#.*)?$/.exec(raw);
    return m ? m[1].replace(/''/g, "'") : null;
}

function scalar(raw) {
    const value = raw.trim();
    if (value === '') return '';
    if (value[0] === '"') return unquoteDouble(value) ?? value;
    if (value[0] === "'") return unquoteSingle(value) ?? value;
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value.replace(/\s+#.*$/, '').trim();
}

function splitInlineList(inner) {
    const items = [];
    let current = '';
    let quote = null;
    for (let i = 0; i < inner.length; i++) {
        const ch = inner[i];
        if (quote) {
            current += ch;
            if (ch === '\\' && quote === '"') current += inner[++i] ?? '';
            else if (ch === quote) quote = null;
        } else if (ch === '"' || ch === "'") {
            quote = ch;
            current += ch;
        } else if (ch === ',') {
            items.push(current);
            current = '';
        } else {
            current += ch;
        }
    }
    if (current.trim() !== '') items.push(current);
    return items.map((item) => {
        const v = scalar(item);
        return typeof v === 'string' ? v : String(v);
    });
}

function blockScalar(indicator, rest) {
    const indents = rest.filter((l) => l.trim() !== '').map((l) => /^[ \t]*/.exec(l)[0].length);
    const indent = indents.length ? Math.min(...indents) : 0;
    const lines = rest.map((l) => (l.trim() === '' ? '' : l.slice(indent)));
    while (lines.length && lines[lines.length - 1] === '') lines.pop();
    if (indicator[0] === '|') return lines.join('\n');
    let out = '';
    lines.forEach((line, i) => {
        if (i === 0) out = line;
        else if (line === '') out += '\n';
        else if (lines[i - 1] === '' ) out += line;
        else out += ' ' + line;
    });
    return out;
}

function parseValue(first, rest) {
    const head = first.trim();
    const cont = rest.map((l) => l.trim()).filter((l) => l !== '');
    if (/^[>|][+-]?\d?\s*(#.*)?$/.test(head)) return blockScalar(head, rest);
    if (head === '' || head === '~') {
        if (cont.length && cont.every((l) => l.startsWith('- ') || l === '-')) {
            return cont.map((l) => scalar(l.slice(1)))
                .map((v) => (typeof v === 'string' ? v : String(v)));
        }
        if (cont.length) return rest.join('\n').replace(/^\n+|\s+$/g, '');
        return '';
    }
    if (head[0] === '[') {
        const joined = [head, ...cont].join(' ');
        const m = /^\[(.*)\]\s*(?:#.*)?$/.exec(joined);
        return m ? splitInlineList(m[1]) : joined;
    }
    if (head[0] === '{' || head[0] === '&' || head[0] === '*' || head[0] === '!') {
        return [head, ...rest].join('\n').trim();
    }
    if (head[0] === '"' || head[0] === "'") {
        const joined = [head, ...cont].join(' ');
        const parsed = scalar(joined);
        return parsed;
    }
    if (cont.length) return [head, ...cont].join(' ').replace(/\s+#.*$/, '').trim();
    return scalar(head);
}

function parseBlock(lines) {
    const data = {};
    let i = 0;
    while (i < lines.length) {
        const m = KEY_LINE.exec(stripCr(lines[i]));
        if (!m) { i++; continue; }
        const rest = [];
        let j = i + 1;
        while (j < lines.length) {
            const line = stripCr(lines[j]);
            if (line.trim() === '' || /^[ \t]/.test(line) || /^-(\s|$)/.test(line)) { rest.push(line); j++; } else break;
        }
        data[m[1]] = parseValue(m[2] ?? '', rest);
        i = j;
    }
    return data;
}

function parseDoc(text) {
    const split = splitFrontmatter(text);
    if (!split) return {data: {}, body: text, hasFrontmatter: false};
    const data = parseBlock(split.lines.slice(1, split.end));
    return {data, body: split.lines.slice(split.end + 1).join('\n'), hasFrontmatter: true};
}

function effectiveTitle(doc) {
    const title = doc.data && doc.data.title;
    if (typeof title === 'string' && title.trim() !== '') return title.trim();
    const m = /^# +(.+?)\s*$/m.exec(doc.body || '');
    if (!m) return '';
    return m[1].replace(/\s*\{#[^}]*\}\s*$/, '').trim();
}

function quote(value) {
    return '"' + String(value).replace(/\r?\n/g, ' ').replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
}

// Inserts or replaces scalar keys. Existing keys keep their position; new keys go last.
function setKeys(text, keys) {
    const eol = text.includes('\r\n') ? '\r\n' : '\n';
    const bom = text.charCodeAt(0) === 0xFEFF ? '\uFEFF' : '';
    const src = bom ? text.slice(1) : text;
    const entries = Object.entries(keys);
    const split = splitFrontmatter(src);
    if (!split) {
        const block = entries.map(([k, v]) => `${k}: ${quote(v)}`).join(eol);
        return `${bom}---${eol}${block}${eol}---${eol}${eol}${src}`;
    }
    const {lines} = split;
    let end = split.end;
    for (const [key, value] of entries) {
        const newLine = `${key}: ${quote(value)}${lines[0].endsWith('\r') ? '\r' : ''}`;
        let start = -1;
        for (let i = 1; i < end; i++) {
            const m = KEY_LINE.exec(stripCr(lines[i]));
            if (m && m[1] === key) { start = i; break; }
        }
        if (start === -1) {
            lines.splice(end, 0, newLine);
            end++;
            continue;
        }
        let stop = start + 1;
        while (stop < end) {
            const line = stripCr(lines[stop]);
            if (line.trim() === '' || /^[ \t]/.test(line) || /^-(\s|$)/.test(line)) stop++; else break;
        }
        while (stop > start + 1 && stripCr(lines[stop - 1]).trim() === '') stop--;
        lines.splice(start, stop - start, newLine);
        end -= (stop - start) - 1;
    }
    return bom + lines.join('\n');
}

module.exports = {parseDoc, effectiveTitle, setKeys};
