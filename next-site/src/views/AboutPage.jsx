import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';
import Ghost from '@/components/Ghost';

// One continuous wire spanning both columns — not two separate fragments.
// It loops big through a badge over Vision, waves across the middle, then
// loops (mirrored) through a badge over Mission. Drawn once on scroll-reveal,
// then a second dashed trace flows continuously along the same path,
// slowly, like a current running through it.
const WIRE_D = 'M-20,110 C40,20 90,190 150,110 C190,55 260,35 285,90 C310,145 235,175 195,125 C165,88 195,30 250,40 C320,55 370,90 400,100 C460,115 540,115 600,100 C630,90 680,55 750,40 C805,30 835,88 805,125 C765,175 690,145 715,90 C740,35 810,55 850,110 C910,190 960,20 1020,110';

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="vmwire__mark" aria-hidden="true">
      <path d="M20 20 L20 5 A15 15 0 0 1 35 20 Z" fill="var(--green-600)" />
      <path d="M8 20 A12 12 0 0 0 20 32 A12 12 0 0 0 29.5 26.5" stroke="var(--green-600)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function WireBadge() {
  return (
    <div className="vmwire rv rv-d1">
      <svg viewBox="-20 0 1040 210" className="vmwire__svg" fill="none" aria-hidden="true">
        <path className="vmwire__trace" d={WIRE_D} pathLength="1" stroke="var(--navy)" strokeWidth="1.8" strokeLinecap="round" />
        <path className="vmwire__flow" d={WIRE_D} stroke="var(--green-600)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="vmwire__badge vmwire__badge--a"><BrandMark /></span>
      <span className="vmwire__badge vmwire__badge--b"><BrandMark /></span>
    </div>
  );
}

export default function AboutPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const values = ['integrity', 'respect', 'growth', 'excellence', 'ownership'];
  return (
    <>
      <PageHero
        bg="/assets/img/story-1.jpg"
        backHref={h('/')}
        backLabel={t('about.backLink')}
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        lead={t('about.lead')}
        watermark="STORY"
      />

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="grid2">
            <div className="rv">
              <p className="eyebrow">{t('about.storyEyebrow')}</p>
              <h2 className="h-lg">{t('about.storyHeading')}</h2>
              <div className="lead" style={{ marginTop: '28px' }}>
                <p>{t('about.storyP1')}</p>
                <p dangerouslySetInnerHTML={{ __html: t('about.storyP2Html') }} />
              </div>
              <div className="quote">
                <q>{t('about.quote')}</q>
                <cite>{t('about.quoteCite')}</cite>
              </div>
              <p style={{ maxWidth: '56ch' }}>{t('about.storyP3')}</p>
              <p style={{ maxWidth: '56ch' }}>{t('about.storyP4')}</p>
              <div style={{ marginTop: '34px' }}><a className="link-ar" href={h('/') + '#products'}><span>{t('about.seePortfolio')}</span> <span className="ar">→</span></a></div>
            </div>
            <div className="rv rv-d2 storymedia">
              <img className="storymedia__a" src="/assets/img/story-1.jpg" alt="A Dakahlia team member in branded uniform holding freshly picked green seedless grapes" loading="lazy" />
              <img className="storymedia__b" src="/assets/img/story-2.jpg" alt="Crates of freshly harvested potatoes at the edge of a Dakahlia field" loading="lazy" />
              <div className="storymedia__stat">
                <div className="storymedia__v">100<span>+</span></div>
                <div className="storymedia__k">{t('about.clientsCaption')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--dark">
        <Ghost light pos="top-end">SCALE</Ghost>
        <div className="wrap">
          <p className="eyebrow eyebrow--light rv">{t('about.scaleEyebrow')}</p>
          <div className="scaleband rv rv-d1">
            {['s1', 's2', 's3', 's4'].map((s) => (
              <div className="scalestat" key={s}>
                <div className="scalestat__v">{t('about.scale.' + s + 'v')}</div>
                <div className="scalestat__k">{t('about.scale.' + s + 'k')}</div>
                <div className="scalestat__s">{t('about.scale.' + s + 's')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--white">
        <Ghost pos="top-start">VISION</Ghost>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{t('about.visionEyebrow')}</p>
            <h2 className="h-lg">{t('about.visionHeading')}</h2>
            <p className="lead" style={{ marginTop: '20px' }}>{t('about.visionLead')}</p>
          </div>
          <WireBadge />
          <div className="vmgrid" style={{ marginBottom: 'clamp(44px,5vw,68px)' }}>
            <div className="vmcol vmcol--a">
              <span className="vmcol__n" aria-hidden="true" />
              <p className="eyebrow">{t('about.visionLabel')}</p>
              <p className="lead" style={{ marginTop: '14px' }}>{t('about.visionText')}</p>
            </div>
            <div className="vmcol vmcol--b">
              <span className="vmcol__n" aria-hidden="true" />
              <p className="eyebrow">{t('about.missionLabel')}</p>
              <p className="lead" style={{ marginTop: '14px' }}>{t('about.missionText')}</p>
            </div>
          </div>
          <p className="eyebrow rv" style={{ marginBottom: '4px' }}>{t('about.valuesHeading')}</p>
          <ul className="valuesrow rv rv-d1">
            {values.map((v) => (
              <li key={v} className="valuesrow__item">
                <span className="valuesrow__n" aria-hidden="true" />
                {t('about.values.' + v)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--dark">
        <Ghost light pos="mid-end">JOURNEY</Ghost>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow eyebrow--light">{t('about.timelineEyebrow')}</p>
            <h2 className="h-lg">{t('about.timelineHeading')}</h2>
          </div>
          <ol className="roadmap rv rv-d1">
            {['m1', 'm2', 'm3', 'm4', 'm5'].map((m, i) => (
              <li className="rmile" key={m}>
                <span className="rmile__dot" aria-hidden="true" />
                <div className="rmile__year">{t('about.timeline.' + m + '.year')}</div>
                <h3 className="rmile__title">{t('about.timeline.' + m + '.title')}</h3>
                <p className="rmile__desc">{t('about.timeline.' + m + '.desc')}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="grid2" style={{ alignItems: 'center' }}>
            <div className="rv">
              <p className="eyebrow">{t('about.teamEyebrow')}</p>
              <h2 className="h-lg">{t('about.teamHeading')}</h2>
              <p className="lead" style={{ marginTop: '22px' }}>{t('about.teamLead')}</p>
              <p style={{ maxWidth: '56ch' }}>{t('about.teamP1')}</p>
              <p style={{ maxWidth: '56ch' }}>{t('about.teamP2')}</p>
            </div>
            <div className="rv rv-d2 teammedia">
              <img src="/assets/img/people.jpg" alt="Dakahlia team members working together in the field" loading="lazy" />
              <div className="teammedia__stat">
                <div className="teammedia__v">{t('about.teamStatValue')}<span>+</span></div>
                <div className="teammedia__k">{t('about.teamStatCaption')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--forest">
        <div className="wrap">
          <div className="ctaband" style={{ background: 'transparent', borderColor: 'var(--line-dark)' }}>
            <div>
              <p className="eyebrow eyebrow--light">{t('about.ctaEyebrow')}</p>
              <h2 className="h-md" style={{ color: '#fff' }}>{t('about.ctaHeading')}</h2>
            </div>
            <a className="btn btn--leaf" href={h('/contact/')}><span>{t('about.ctaButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
