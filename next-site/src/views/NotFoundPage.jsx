import { makeT, localeHref } from '@/lib/i18n';

export default function NotFoundPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const chips = [
    ['potatoes', '/products/potatoes/'],
    ['citrus', '/products/citrus/'],
    ['grapes', '/products/grapes/'],
    ['raisins', '/products/raisins/'],
    ['dates', '/products/dates/'],
    ['oliveOil', '/products/olive-oil/'],
    ['tableOlives', '/products/table-olives/'],
  ];
  return (
    <>
      <section className="nf-hero">
        <div className="nf-hero__bg"></div>
        <div className="nf-ghost" aria-hidden="true">404</div>
        <div className="wrap">
          <div className="nf-hero__in">
            <p className="eyebrow eyebrow--light" style={{ justifyContent: 'center' }}>{t('notFound.eyebrow')}</p>
            <h1 className="h-xl nf-hero__title">{t('notFound.title')}</h1>
            <p className="lead nf-hero__sub">{t('notFound.lead')}</p>
            <div className="nf-actions">
              <a className="btn" href={h('/')}>{t('notFound.backHome')} <span className="ar">→</span></a>
              <a className="btn btn--ghost" href={h('/#products')}>{t('notFound.exploreProducts')}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="nf-links">
            <p className="eyebrow" style={{ justifyContent: 'center' }}>{t('notFound.quickLinksEyebrow')}</p>
            <h2 className="h-lg">{t('notFound.quickLinksHeading')}</h2>
            <div className="chips" style={{ justifyContent: 'center' }}>
              {chips.map(([k, href]) => (
                <a className="chip" href={h(href)} key={k}>{t('common.products.' + k)}</a>
              ))}
            </div>
            <p className="nf-note" dangerouslySetInnerHTML={{ __html: t('notFound.note') }} />
          </div>
        </div>
      </section>
    </>
  );
}
