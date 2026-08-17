import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';
import { PRODUCTS, CONTACT, LOCATIONS } from '@/lib/nav';

const PROFILE_PDF = '/assets/downloads/dakahlia-company-profile.pdf';

const CERTS = [
  'BRCGS', 'GLOBALG.A.P.', 'ISO 22000:2018', 'ISO 9001:2015', 'SMETA / Sedex', 'GRASP',
  'Fair Trade', 'LEAF Marque', 'Rainforest Alliance', 'SPRING', 'Halal',
];

const SCALE_KEYS = ['s1', 's2', 's3', 's4'];
const REACH_KEYS = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12'];
const FACT_KEYS = ['Founded', 'Hq', 'Feddans', 'Countries'];

const PRODUCT_IMG = {
  potatoes: '/assets/img/p-potatoes.jpg',
  'sweet-potatoes': '/assets/img/packhouse.jpg',
  citrus: '/assets/img/p-citrus.jpg',
  grapes: '/assets/img/p-grapes.jpg',
  raisins: '/assets/img/p-raisins.jpg',
  dates: '/assets/img/p-dates.jpg',
  'olive-oil': '/assets/img/p-oliveoil.jpg',
  'table-olives': '/assets/img/p-olives.jpg',
};

export default function CompanyProfilePage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const cp = (k) => t('companyProfile.' + k);

  return (
    <>
      <PageHero
        bg="/assets/img/packhouse.jpg"
        backHref={h('/')}
        backLabel={cp('backLink')}
        eyebrow={cp('eyebrow')}
        title={cp('title')}
        lead={cp('lead')}
        watermark={cp('watermark')}
      />

      {/* QUICK FACTS — corporate data-sheet header */}
      <section className="stats">
        <div className="wrap">
          <div className="stats__grid">
            {FACT_KEYS.map((k) => (
              <div className="stat" key={k}>
                <div className="stat__n">
                  {cp('fact' + k + 'V')}
                  {cp('fact' + k + 'Suffix') !== 'companyProfile.fact' + k + 'Suffix' && <span className="u">{cp('fact' + k + 'Suffix')}</span>}
                </div>
                <div className="stat__l">{cp('fact' + k + 'K')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
      <section className="sec sec--white" style={{ paddingBlock: 'clamp(36px,4vw,56px)' }}>
        <div className="wrap">
          <div className="rv no-print" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
            <a className="btn btn--leaf" href={PROFILE_PDF} download>
              <span>{cp('downloadLabel')}</span> <span className="ar">→</span>
            </a>
            <p className="muted" style={{ fontSize: '13px', maxWidth: '40ch' }}>{cp('downloadNote')}</p>
          </div>
        </div>
      </section>

      {/* OVERVIEW — image + pull quote + narrative */}
      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="grid2">
            <div className="rv">
              <img src="/assets/img/story-1.jpg" alt="A Dakahlia team member in branded uniform holding freshly picked green seedless grapes" style={{ borderRadius: 'var(--r)', width: '100%' }} loading="lazy" />
            </div>
            <div className="rv rv-d1">
              <p className="eyebrow">{cp('overviewEyebrow')}</p>
              <h2 className="h-lg">{cp('overviewHeading')}</h2>
              <div className="quote" style={{ marginTop: '22px' }}>
                <q>{t('about.quote')}</q>
                <cite>{cp('overviewQuoteCite')}</cite>
              </div>
              <p style={{ maxWidth: '56ch' }}>{t('about.storyP1')}</p>
              <p style={{ maxWidth: '56ch' }} dangerouslySetInnerHTML={{ __html: t('about.storyP2Html') }} />
            </div>
          </div>
          <div className="lead rv rv-d1" style={{ maxWidth: '72ch', marginTop: 'clamp(28px,4vw,44px)', display: 'grid', gap: '18px' }}>
            <p>{t('about.storyP3')}</p>
            <p>{t('about.storyP4')}</p>
          </div>
        </div>
      </section>

      {/* SCALE */}
      <section className="sec sec--dark">
        <div className="wrap">
          <p className="eyebrow eyebrow--light rv">{cp('scaleEyebrow')}</p>
          <h2 className="h-lg rv" style={{ marginBottom: 'clamp(28px,4vw,44px)' }}>{cp('scaleHeading')}</h2>
          <div className="scaleband rv rv-d1">
            {SCALE_KEYS.map((s) => (
              <div className="scalestat" key={s}>
                <div className="scalestat__v">{t('about.scale.' + s + 'v')}</div>
                <div className="scalestat__k">{t('about.scale.' + s + 'k')}</div>
                <div className="scalestat__s">{t('about.scale.' + s + 's')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS — badge grid */}
      <section className="sec sec--dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow eyebrow--light">{cp('certsEyebrow')}</p>
            <h2 className="h-lg">{cp('certsHeading')}</h2>
          </div>
          <div className="certgrid rv rv-d1">
            {CERTS.map((name, i) => (
              <div className="certcell certcell--text" key={i}>{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT RANGE — image catalog */}
      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{cp('productsEyebrow')}</p>
            <h2 className="h-lg">{cp('productsHeading')}</h2>
          </div>
          <div className="prodgrid rv rv-d1">
            {PRODUCTS.map((p) => (
              <a key={p.slug} className="pcard" href={h('/products/' + p.slug + '/')}>
                <img src={PRODUCT_IMG[p.slug]} alt={t(p.i18n)} loading="lazy" />
                <div className="pcard__body">
                  <div className="pcard__t">{t(p.i18n)}</div>
                  <div className="pcard__go"><span>{t('home.products.viewProduct')}</span> <span className="ar">→</span></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL REACH */}
      <section className="sec sec--dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow eyebrow--light">{cp('reachEyebrow')}</p>
            <h2 className="h-lg">{cp('reachHeading')}</h2>
          </div>
          <div className="certdex rv rv-d1">
            {REACH_KEYS.map((k, i) => (
              <div className="certrow" key={k}>
                <span className="certrow__no" aria-hidden="true" />
                <span className="certrow__name">{t('contact.exportMap.' + k)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec sec--white">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{cp('contactEyebrow')}</p>
            <h2 className="h-lg">{cp('contactHeading')}</h2>
          </div>
          <div className="grid2 rv rv-d1" style={{ marginBottom: 0 }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: '10px' }}>{t('contact.cinfo.exportSalesLabel')}</p>
              <a className="link-ar" href={`mailto:${CONTACT.sales}`}><span>{CONTACT.sales}</span> <span className="ar">→</span></a>
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: '10px' }}>{t(LOCATIONS[0].i18n)}</p>
              <p className="muted">{t(LOCATIONS[0].i18nValue)}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
