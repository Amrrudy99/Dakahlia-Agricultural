import { makeT, localeHref, otherLocaleHref } from '@/lib/i18n';
import { NAV, CONTACT } from '@/lib/nav';

export default function MobMenu({ locale, path = '/' }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  return (
    <div className="mobmenu" id="mobmenu">
      {NAV.map((item) => (
        <a key={item.i18n} href={h(item.href)}>{t(item.i18n)}</a>
      ))}
      <a href={h('/contact/')}>{t('nav.contact')}</a>
      <a href={otherLocaleHref(locale, path)} className="lang-switch" style={{ color: 'var(--sand)', fontWeight: 600 }}>{t('meta.langSwitchLabel')}</a>
      <a className="btn btn--leaf" href={h('/contact/')}><span>{t('header.partnerCta')}</span> <span className="ar">→</span></a>
      <div className="mobmenu__contact">
        {CONTACT.sales}<br />{CONTACT.general}
      </div>
    </div>
  );
}
