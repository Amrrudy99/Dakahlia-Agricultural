import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';

export default function QualityPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  return (
    <>
      <PageHero
        bg="/assets/img/qc-line.jpg"
        backHref={h('/')}
        backLabel={t('quality.backLink')}
        eyebrow={t('quality.eyebrow')}
        title={t('quality.title')}
        lead={t('quality.lead')}
        watermark="CERTIFIED"
      />

      <section className="sec sec--dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow eyebrow--light">{t('quality.certsEyebrow')}</p>
            <h2 className="h-lg">{t('quality.certsHeading')}</h2>
          </div>
          <div className="certdex rv rv-d1">
            {['BRCGS', 'GLOBALG.A.P.', 'ISO 22000:2018', 'ISO 9001:2015', 'SMETA / Sedex', 'GRASP',
              'Fair Trade', 'LEAF Marque', 'Rainforest Alliance', 'SPRING', 'Halal', t('quality.euMrlCompliant')]
              .map((name, i) => (
                <div className="certrow" key={i}>
                  <span className="certrow__no" aria-hidden="true" />
                  <span className="certrow__name">{name}</span>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{t('quality.processEyebrow')}</p>
            <h2 className="h-lg">{t('quality.processHeading')}</h2>
            <p className="lead" style={{ marginTop: '20px' }}>{t('quality.processLead')}</p>
          </div>
          <div className="pipeline rv" style={{ borderColor: 'var(--line)', background: 'var(--line)' }}>
            <div className="pstep" style={{ background: '#fff', color: 'var(--charcoal)' }}>
              <div className="pstep__n" aria-hidden="true" />
              <h3>{t('quality.step1Title')}</h3>
              <p style={{ color: 'var(--steel)' }}>{t('quality.step1Desc')}</p>
            </div>
            <div className="pstep" style={{ background: '#fff', color: 'var(--charcoal)' }}>
              <div className="pstep__n" aria-hidden="true" />
              <h3 dangerouslySetInnerHTML={{ __html: t('quality.step2TitleHtml') }} />
              <p style={{ color: 'var(--steel)' }}>{t('quality.step2Desc')}</p>
            </div>
            <div className="pstep" style={{ background: '#fff', color: 'var(--charcoal)' }}>
              <div className="pstep__n" aria-hidden="true" />
              <h3>{t('quality.step3Title')}</h3>
              <p style={{ color: 'var(--steel)' }}>{t('quality.step3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--white">
        <div className="wrap">
          <div className="ctaband">
            <div>
              <p className="eyebrow">{t('quality.ctaEyebrow')}</p>
              <h2 className="h-md">{t('quality.ctaHeading')}</h2>
            </div>
            <a className="btn" href={h('/contact/')}><span>{t('quality.ctaButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
