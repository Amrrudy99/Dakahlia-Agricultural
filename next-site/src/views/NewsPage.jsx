import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';

export default function NewsPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  return (
    <>
      <PageHero
        bg="/assets/img/packhouse.jpg"
        backHref={h('/')}
        backLabel={t('news.backLink')}
        eyebrow={t('news.eyebrow')}
        title={t('news.title')}
        lead={t('news.lead')}
        watermark="NEWS"
      />

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="news-empty rv">
            <h2 className="h-md">{t('news.emptyTitle')}</h2>
            <p className="lead" style={{ marginTop: '18px', maxWidth: '58ch' }}>{t('news.emptyText')}</p>
            <div style={{ marginTop: '30px' }}>
              <a className="link-ar" href={h('/contact/')}><span>{t('news.ctaButton')}</span> <span className="ar">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--forest">
        <div className="wrap">
          <div className="ctaband" style={{ background: 'transparent', borderColor: 'var(--line-dark)' }}>
            <div>
              <p className="eyebrow eyebrow--light">{t('news.ctaEyebrow')}</p>
              <h2 className="h-md" style={{ color: '#fff' }}>{t('news.ctaHeading')}</h2>
            </div>
            <a className="btn btn--leaf" href={h('/contact/')}><span>{t('news.ctaButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
