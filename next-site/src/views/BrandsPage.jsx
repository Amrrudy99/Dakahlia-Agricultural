import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';

export default function BrandsPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const brands = [
    { id: 'harvest-moon', logo: 'harvest-moon', alt: 'Harvest Moon', k: 'harvestMoon', href: '/products/citrus/' },
    { id: 'citrus-rise', logo: 'citrus-rise', alt: 'Citrus Rise', k: 'citrusRise', href: '/products/citrus/' },
    { id: 'fayruze', logo: 'fayruze', alt: 'Fayruze', k: 'fayruze', href: '/#products' },
    { id: 'desert-gold', logo: 'desert-gold', alt: 'Desert Gold', k: 'desertGold', href: '/products/raisins/' },
    { id: 'pickle-tree', logo: 'pickle-tree', alt: 'Pickle Tree', k: 'pickleTree', href: '/products/table-olives/' },
    { id: 'cleos-garden', logo: 'cleos-garden', alt: "Cleo's Garden", k: 'cleosGarden', href: '/products/olive-oil/' },
    { id: 'dakahlia-red', logo: 'dakahlia-red', alt: 'Dakahlia Red', k: 'dakahliaRed', href: '/#products' },
  ];
  return (
    <>
      <PageHero
        backHref={h('/')}
        backLabel={t('brands.backLink')}
        eyebrow={t('brands.eyebrow')}
        title={t('brands.title')}
        lead={t('brands.lead')}
        watermark="BRANDS"
      />

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="rv" style={{ display: 'grid', gap: '22px', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
            {brands.map((b) => (
              <div className="bcard" id={b.id} key={b.id}>
                <div className="bcard__logo"><img src={`/assets/brands/${b.logo}.svg`} alt={b.alt} /></div>
                <div className="bcard__cap">{t('brands.' + b.k + '.cap')}</div>
                <p className="muted">{t('brands.' + b.k + '.desc')}</p>
                <a className="link-ar" href={h(b.href)}><span>{t('brands.' + b.k + '.link')}</span> <span className="ar">→</span></a>
              </div>
            ))}

            <div className="bcard" id="private-label" style={{ background: 'var(--navy-950)', color: '#fff', borderColor: 'var(--navy-950)' }}>
              <div className="bcard__cap" style={{ color: 'var(--sand)' }}>{t('brands.privateLabel.cap')}</div>
              <div className="h-md" style={{ margin: '4px 0 12px' }}>{t('brands.privateLabel.title')}</div>
              <p style={{ color: 'rgba(255,255,255,.72)' }}>{t('brands.privateLabel.desc')}</p>
              <a className="link-ar link-ar--light" href={h('/contact/')}><span>{t('brands.privateLabel.link')}</span> <span className="ar">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--white">
        <div className="wrap">
          <div className="ctaband">
            <div>
              <p className="eyebrow">{t('brands.exploreEyebrow')}</p>
              <h2 className="h-md">{t('brands.exploreHeading')}</h2>
            </div>
            <a className="btn" href={h('/#products')}><span>{t('brands.exploreButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
