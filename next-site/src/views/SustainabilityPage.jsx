import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';

export default function SustainabilityPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const pillars = [
    { key: 'water', w: '88%' },
    { key: 'ipm', w: '76%' },
    { key: 'community', w: '70%' },
    { key: 'coldChain', w: '82%' },
  ];
  return (
    <>
      <PageHero
        bg="/assets/img/palms.jpg"
        backHref={h('/')}
        backLabel={t('sustainability.backLink')}
        eyebrow={t('sustainability.eyebrow')}
        title={t('sustainability.title')}
        lead={t('sustainability.lead')}
        watermark="FUTURE"
      />

      <section className="sec sec--forest">
        <div className="wrap">
          <div className="grid2">
            <div className="rv">
              <img src="/assets/img/people.jpg" alt="A Dakahlia team member in branded uniform holding a crate of freshly harvested potatoes" style={{ borderRadius: 'var(--r)', width: '100%' }} loading="lazy" />
            </div>
            <div className="rv rv-d1">
              <p className="eyebrow eyebrow--light">{t('sustainability.pillarsEyebrow')}</p>
              <h2 className="h-lg">{t('sustainability.pillarsHeading')}</h2>
              <div className="pillars" style={{ marginTop: '22px' }}>
                {pillars.map((p) => (
                  <div className="pillar rv" key={p.key}>
                    <div className="pillar__hd">
                      <span className="pillar__t">{t('sustainability.' + p.key + '.title')}</span>
                      <span className="pillar__v">{t('sustainability.' + p.key + '.tag')}</span>
                    </div>
                    <p>{t('sustainability.' + p.key + '.desc')}</p>
                    <div className="bar"><i style={{ '--w': p.w }}></i></div>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: '30px', fontSize: '13.5px', color: 'rgba(255,255,255,.55)' }}>{t('sustainability.supportedBy')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--white">
        <div className="wrap">
          <div className="ctaband">
            <div>
              <p className="eyebrow">{t('sustainability.ctaEyebrow')}</p>
              <h2 className="h-md">{t('sustainability.ctaHeading')}</h2>
            </div>
            <a className="btn" href={h('/quality/')}><span>{t('sustainability.ctaButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
