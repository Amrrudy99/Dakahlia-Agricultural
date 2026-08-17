'use client';
import { useEffect, useRef, useState } from 'react';
import { makeT, localeHref, otherLocaleHref } from '@/lib/i18n';
import { NAV, PRODUCTS } from '@/lib/nav';

const norm = (p) => (p || '/').split('#')[0].replace(/\/+$/, '') || '/';

export default function Header({ locale, path = '/' }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const here = norm(path);

  const [solid, setSolid] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchOpenRef = useRef(false);
  const inputRef = useRef(null);

  useEffect(() => { searchOpenRef.current = searchOpen; }, [searchOpen]);

  // `has-hero` is set on <body> server-side (every page opens on a dark hero),
  // so the frosted-over-hero header is identical from first paint on all pages.
  // The header stays fixed/visible on every page (no scroll-to-hide) — we only
  // toggle the solid background once the hero has scrolled away.
  useEffect(() => {
    const heroEl = document.querySelector('.hero, .p-hero, .nf-hero');
    const threshold = heroEl ? Math.max(heroEl.offsetHeight - 90, 40) : 40;

    const onScroll = () => setSolid(window.scrollY > threshold);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
      addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
      return () => { cancelAnimationFrame(id); removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
    }
  }, [searchOpen]);

  const active = (href) => (norm(h(href)) === here ? 'page' : undefined);

  // Language toggle: stay on the SAME page in the other language. Computed from
  // the live URL at click time (keeps any #hash), so it's always correct.
  const onLangSwitch = (e) => {
    e.preventDefault();
    const cur = window.location.pathname;
    const isAr = cur === '/ar' || cur.startsWith('/ar/');
    const target = (isAr ? cur.replace(/^\/ar/, '') || '/' : '/ar' + cur) + (window.location.hash || '');
    window.location.href = target;
  };

  const searchItems = [
    ...NAV.filter((n) => !n.dropdown).map((n) => ({ label: t(n.i18n), href: h(n.href), kind: t('header.companyKind') })),
    { label: t('nav.contact'), href: h('/contact/'), kind: t('header.companyKind') },
    ...PRODUCTS.map((p) => ({ label: t(p.i18n), href: h('/products/' + p.slug + '/'), kind: t('header.productKind') })),
  ];
  const q = query.trim().toLowerCase();
  const results = q ? searchItems.filter((i) => i.label.toLowerCase().includes(q)) : searchItems;

  return (
    <>
      <header className="hdr" id="hdr" data-solid={solid ? 'true' : 'false'}>
        <div className="wrap hdr__in">
          <a className="hdr__logo" href={h('/')} aria-label={t('header.homeAriaLabel')}>
            <img src="/assets/dakahlia-logo.png" alt={t('header.logoAlt')} />
          </a>
          <nav className="nav" aria-label="Primary">
            {NAV.map((item) =>
              item.dropdown ? (
                <div className="navdd" key={item.i18n}>
                  <a className="navdd__trigger" href={h(item.href)} aria-current={here.startsWith('/products') ? 'page' : undefined} aria-haspopup="true">
                    {t(item.i18n)}
                    <svg className="navdd__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </a>
                  <div className="navdd__panel" role="menu">
                    {PRODUCTS.map((p) => (
                      <a key={p.slug} role="menuitem" href={h('/products/' + p.slug + '/')}>
                        <span>{t(p.i18n)}</span> <span className="ar">→</span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a key={item.i18n} href={h(item.href)} aria-current={active(item.href)}>{t(item.i18n)}</a>
              )
            )}
          </nav>
          <div className="hdr__tools">
            <div className="langpill">
              <span className="langpill__cur">{t('meta.langCode')}</span>
              <span className="langpill__sep">/</span>
              <a href={otherLocaleHref(locale, path)} className="lang-switch" onClick={onLangSwitch}>{t('meta.langSwitchLabel')}</a>
            </div>
            <button type="button" className="searchbtn" aria-label={t('header.searchLabel')} aria-expanded={searchOpen} onClick={() => setSearchOpen(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
            <button type="button" className="burger" id="burger" aria-label={t('header.openMenu')} aria-expanded="false" aria-controls="mobmenu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="search" role="dialog" aria-modal="true" aria-label={t('header.searchLabel')}>
          <div className="search__backdrop" onClick={() => setSearchOpen(false)} />
          <div className="search__panel">
            <input
              ref={inputRef}
              className="search__input"
              type="search"
              value={query}
              placeholder={t('header.searchPlaceholder')}
              aria-label={t('header.searchLabel')}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) location.href = results[0].href; }}
            />
            <div className="search__results">
              {results.length ? results.map((r) => (
                <a key={r.href} href={r.href} onClick={() => setSearchOpen(false)}>
                  <span>{r.label}</span><span className="search__kind">{r.kind}</span>
                </a>
              )) : <div className="search__empty">{t('header.searchEmpty')}</div>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
