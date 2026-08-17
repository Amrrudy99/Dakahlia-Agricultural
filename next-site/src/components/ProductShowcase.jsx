'use client';
import { useState } from 'react';
import { makeT, localeHref } from '@/lib/i18n';
import Ghost from '@/components/Ghost';

// Single-stage color-block slider. One big panel whose background gradient
// crossfades to the active product's own accentColor as you navigate —
// rather than a row of separately-colored cards. Content (image, name,
// stat, CTA) re-mounts per slide (via key={slug}) to pick up a small
// fade/rise-in animation on every change.
const PRODUCTS = [
  { slug: 'potatoes', pkey: 'potatoes', img: '/assets/products/potatoes.png', color: '#A97D3B' },
  { slug: 'citrus', pkey: 'citrus', img: '/assets/products/citrus.png', color: '#D9701F' },
  { slug: 'grapes', pkey: 'grapes', img: '/assets/products/grapes.png', color: '#5B3876' },
  { slug: 'dates', pkey: 'dates', img: '/assets/products/dates.png', color: '#6B3A18' },
  { slug: 'raisins', pkey: 'raisins', img: '/assets/products/raisins.png', color: '#6E4A1E' },
  { slug: 'olive-oil', pkey: 'oliveOil', img: '/assets/products/olive-oil.png', color: '#6B6B2E' },
  { slug: 'table-olives', pkey: 'tableOlives', img: '/assets/products/table-olives.png', color: '#3F5C2E' },
];

export default function ProductShowcase({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const [active, setActive] = useState(0);

  const n = PRODUCTS.length;
  const goTo = (i) => setActive(((i % n) + n) % n);
  const current = PRODUCTS[active];
  const S = (k) => t('home.showcase.' + current.pkey + '.' + k);

  return (
    <section className="sec sec--white showcase" id="products">
      <Ghost pos="mid-start">HARVEST</Ghost>
      <div className="wrap">
        <div className="sec-head rv">
          <p className="eyebrow">{t('home.showcase.eyebrow')}</p>
          <h2 className="h-lg">{t('home.showcase.heading')}</h2>
          <p className="lead" style={{ marginTop: '20px' }}>{t('home.showcase.lead')}</p>
        </div>

        <div className="showblock rv rv-d1" style={{ '--pc': current.color }}>
          <button
            type="button"
            className="showblock__arrow showblock__arrow--prev"
            onClick={() => goTo(active - 1)}
            aria-label={t('home.showcase.prev')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
          </button>

          <div className="showblock__inner">
            <div className="showblock__art" key={current.slug + '-art'}>
              <img src={current.img} alt={t('common.products.' + current.pkey)} />
            </div>
            <div className="showblock__body" key={current.slug + '-body'}>
              <span className="showblock__index">{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
              <span className="showblock__stage">{S('stage')}</span>
              <h3 className="showblock__name">{t('common.products.' + current.pkey)}</h3>
              <div className="showblock__stat">
                <b>{S('statValue')}</b>
                <span>{S('statLabel')}</span>
              </div>
              <a className="showblock__go" href={h('/products/' + current.slug + '/')}>
                <span>{t('home.products.viewProduct')}</span> <span className="ar">→</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            className="showblock__arrow showblock__arrow--next"
            onClick={() => goTo(active + 1)}
            aria-label={t('home.showcase.next')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>

        <div className="showcase__dots" role="tablist" aria-label={t('home.showcase.heading')}>
          {PRODUCTS.map((p, i) => (
            <button
              type="button"
              key={p.slug}
              role="tab"
              aria-selected={i === active}
              aria-label={t('common.products.' + p.pkey)}
              className={'showcase__dot' + (i === active ? ' is-active' : '')}
              style={{ '--pc': p.color }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
