import { makeT, localeHref } from '@/lib/i18n';
import { FOOTER_COMPANY, PRODUCTS, BRANDS } from '@/lib/nav';

export default function Footer({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__top">
          <div>
            <img className="ftr__logo" src="/assets/dakahlia-logo-white.png" alt={t('header.logoAlt')} />
            <p style={{ maxWidth: '34ch', fontSize: '14px' }}>{t('footer.tagline')}</p>
          </div>
          <div>
            <h4>{t('footer.companyHeading')}</h4>
            <ul>
              {FOOTER_COMPANY.map((item) => (
                <li key={item.i18n}><a href={h(item.href)}>{t(item.i18n)}{item.suffix || ''}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t('footer.productsHeading')}</h4>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.slug}><a href={h('/products/' + p.slug + '/')}>{t(p.i18n)}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t('footer.brandsHeading')}</h4>
            <ul>
              {BRANDS.map((b) => (
                <li key={b.anchor}><a href={h('/brands/') + '#' + b.anchor}>{t(b.i18n)}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ftr__bar">
          <span dangerouslySetInnerHTML={{ __html: t('footer.copyrightHtml') }} />
          <span>{t('footer.established')}</span>
        </div>
      </div>
    </footer>
  );
}
