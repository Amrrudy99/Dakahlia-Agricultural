import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, relative, sep } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const INCLUDE_RE = /<!--\s*#include\s+([^\s>]+)\s*-->/g;

// Every unique page in the site. Each becomes one build entry (English) plus
// one build-time-generated Arabic twin at ar/<path> — see generateBundle below.
const PAGES = [
  'index.html',
  'about.html',
  'brands.html',
  'quality.html',
  'sustainability.html',
  'contact.html',
  '404.html',
  'products/potatoes.html',
  'products/citrus.html',
  'products/grapes.html',
  'products/raisins.html',
  'products/dates.html',
  'products/olive-oil.html',
  'products/table-olives.html',
];

function expandIncludes(html, depth) {
  if (depth > 8) return html;
  return html.replace(INCLUDE_RE, (match, file) => {
    const full = resolve(root, file);
    if (!existsSync(full)) {
      throw new Error(`[html-includes] Partial not found: ${file} (looked for ${full})`);
    }
    return expandIncludes(readFileSync(full, 'utf-8'), depth + 1);
  });
}

// ---------------------------------------------------------------
// Minimal i18n substitution — no HTML parser, regex-based like the
// include mechanism above. Conventions:
//   data-i18n="key"                                -> textContent (escaped)
//   data-i18n="[attr]key;[attr2]key2;bareKey"       -> bracketed entries set
//                                                       attributes; one bare
//                                                       entry (no brackets)
//                                                       sets text content
//   data-i18n-html="key"                            -> innerHTML (trusted,
//                                                       for the few strings
//                                                       with inline markup)
// data-i18n(-html) targets must be "leaf" elements — never nest another
// element of the SAME tag name inside one, since matching is done with a
// backreference to the opening tag, not a real parser.
// ---------------------------------------------------------------
const VOID_TAGS = 'input|img|br|hr|meta|link';

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function parseAttrSpec(spec) {
  const parts = spec.split(';').map((s) => s.trim()).filter(Boolean);
  const attrs = [];
  let textKey = null;
  for (const part of parts) {
    const m = part.match(/^\[([^\]]+)\](.+)$/);
    if (m) attrs.push([m[1], m[2]]);
    else textKey = part;
  }
  return { attrs, textKey };
}

function applyAttrs(openAttrs, attrs, dict) {
  let out = openAttrs;
  for (const [attrName, attrKey] of attrs) {
    const val = getPath(dict, attrKey);
    if (val == null) continue;
    const escVal = escapeHtml(val).replace(/"/g, '&quot;');
    const attrRe = new RegExp(`\\s${attrName}="[^"]*"`);
    out = attrRe.test(out) ? out.replace(attrRe, ` ${attrName}="${escVal}"`) : `${out} ${attrName}="${escVal}"`;
  }
  return out;
}

function applyI18n(html, dict) {
  html = html.replace(
    new RegExp(`<(\\w+)([^>]*?)\\sdata-i18n-html="([^"]+)"([^>]*)>([\\s\\S]*?)<\\/\\1>`, 'g'),
    (m, tag, pre, key, post, inner) => {
      const val = getPath(dict, key);
      return `<${tag}${pre}${post}>${val == null ? inner : val}</${tag}>`;
    }
  );

  html = html.replace(
    new RegExp(`<(${VOID_TAGS})([^>]*?)\\sdata-i18n="([^"]+)"([^>]*?)(\\/?)>`, 'g'),
    (m, tag, pre, spec, post, selfClose) => {
      const { attrs } = parseAttrSpec(spec);
      return `<${tag}${applyAttrs(pre + post, attrs, dict)}${selfClose}>`;
    }
  );

  html = html.replace(
    /<(\w+)([^>]*?)\sdata-i18n="([^"]+)"([^>]*)>([\s\S]*?)<\/\1>/g,
    (m, tag, pre, spec, post, inner) => {
      const { attrs, textKey } = parseAttrSpec(spec);
      const openAttrs = applyAttrs(pre + post, attrs, dict);
      let newInner = inner;
      if (textKey) {
        const val = getPath(dict, textKey);
        if (val != null) newInner = escapeHtml(val);
      }
      return `<${tag}${openAttrs}>${newInner}</${tag}>`;
    }
  );

  return html;
}

function setHtmlTagLocale(html, locale, dict) {
  const lang = dict.meta?.lang || locale;
  const dir = dict.meta?.dir || (locale === 'ar' ? 'rtl' : 'ltr');
  return html.replace(/<html\b([^>]*)>/, (m, attrs) => {
    let out = attrs.replace(/\slang="[^"]*"/, '').replace(/\sdir="[^"]*"/, '');
    out += ` lang="${lang}" dir="${dir}"`;
    return `<html${out}>`;
  });
}

function loadLocale(locale) {
  const file = resolve(root, 'locales', `${locale}.json`);
  return JSON.parse(readFileSync(file, 'utf-8'));
}

// Every internal absolute link (href="/...") gets prefixed with /ar when
// rendering the Arabic twin, so in-page navigation stays in-language.
// Asset paths (/assets/...) and already-prefixed (/ar/...) links are left
// alone. This is a blanket rewrite, separate from data-i18n text/attrs.
function localizeInternalLinks(html, locale) {
  if (locale !== 'ar') return html;
  return html.replace(/href="\/(?!ar\/|assets\/)([^"]*)"/g, 'href="/ar/$1"');
}

// <a data-i18n-switch>label</a> — the language-toggle link(s). Its href is
// computed (this page's own path in the OTHER locale), not looked up from
// the dict by key, since it depends on which page is currently rendering.
function applyLangSwitch(html, locale, pagePath, dict) {
  const otherHref = locale === 'en' ? `/ar/${pagePath}` : `/${pagePath}`;
  const label = escapeHtml(dict.meta.langSwitchLabel);
  return html.replace(/<a([^>]*?)\sdata-i18n-switch([^>]*)>([\s\S]*?)<\/a>/g, (m, pre, post) => {
    const attrs = (pre + post).replace(/\shref="[^"]*"/, '');
    return `<a${attrs} href="${otherHref}">${label}</a>`;
  });
}

function renderForLocale(html, locale, pagePath) {
  const dict = loadLocale(locale);
  let out = expandIncludes(html, 0);
  out = applyI18n(out, dict);
  out = localizeInternalLinks(out, locale);
  out = applyLangSwitch(out, locale, pagePath, dict);
  out = setHtmlTagLocale(out, locale, dict);
  return out;
}

// Maps a requested /ar/<path> back to its English source template's
// relative path (used both to read the template and to compute the switch).
function pagePathForAr(urlPath) {
  let rel = urlPath.replace(/^\/ar\/?/, '');
  if (rel === '' || rel === '/') rel = 'index.html';
  return rel;
}

function htmlI18n() {
  return {
    name: 'html-i18n',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const rel = ctx?.filename ? relative(root, ctx.filename).split(sep).join('/') : 'index.html';
        return renderForLocale(html, 'en', rel);
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        const urlPath = req.url.split('?')[0];
        if (!urlPath.startsWith('/ar/')) return next();
        if (!urlPath.endsWith('.html') && urlPath !== '/ar/' && urlPath !== '/ar') return next();

        const rel = pagePathForAr(urlPath);
        const templatePath = resolve(root, rel);
        if (!existsSync(templatePath)) return next();

        try {
          const raw = readFileSync(templatePath, 'utf-8');
          const html = renderForLocale(raw, 'ar', rel);
          res.setHeader('Content-Type', 'text/html');
          res.end(html);
        } catch (err) {
          next(err);
        }
      });
    },
    generateBundle() {
      const localesDir = resolve(root, 'locales');
      this.addWatchFile(resolve(localesDir, 'en.json'));
      this.addWatchFile(resolve(localesDir, 'ar.json'));

      for (const rel of PAGES) {
        const templatePath = resolve(root, rel);
        const raw = readFileSync(templatePath, 'utf-8');
        const arHtml = renderForLocale(raw, 'ar', rel);
        this.emitFile({ type: 'asset', fileName: `ar/${rel}`, source: arHtml });
      }
    },
  };
}

function page(...segments) {
  return resolve(root, ...segments);
}

export default {
  plugins: [htmlI18n()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        PAGES.map((rel) => [rel.replace(/\.html$/, '').replace(/[\\/]/g, '_'), page(rel)])
      ),
    },
  },
};
