import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';
import ExportMap from '@/components/ExportMap';
import { SOCIALS, LOCATIONS } from '@/lib/nav';

export default function ContactPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const f = (k) => t('contact.form.' + k);
  return (
    <>
      <PageHero
        bg="/assets/img/packhouse.jpg"
        backHref={h('/')}
        backLabel={t('contact.backLink')}
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        lead={t('contact.lead')}
        watermark="CONNECT"
      />

      <ExportMap locale={locale} />

      <section className="sec contact">
        <div className="wrap">
          <div className="grid2" style={{ alignItems: 'start' }}>
            <form className="form rv" id="contactForm" noValidate
              data-msg-validate={f('errNameEmail')}
              data-msg-sending={f('sending')}>
              <div className="form__row">
                <div className="field"><label htmlFor="f-name">{f('name')}</label><input id="f-name" name="name" type="text" required placeholder={f('namePlaceholder')} /></div>
                <div className="field"><label htmlFor="f-company">{f('company')}</label><input id="f-company" name="company" type="text" placeholder={f('companyPlaceholder')} /></div>
              </div>
              <div className="form__row">
                <div className="field"><label htmlFor="f-email">{f('email')}</label><input id="f-email" name="email" type="email" required placeholder={f('emailPlaceholder')} /></div>
                <div className="field"><label htmlFor="f-country">{f('country')}</label><input id="f-country" name="country" type="text" placeholder={f('countryPlaceholder')} /></div>
              </div>
              <div className="field">
                <label htmlFor="f-product">{f('productLabel')}</label>
                <select id="f-product" name="product" defaultValue="">
                  <option value="">{f('selectPlaceholder')}</option>
                  <option>{f('optPotatoes')}</option>
                  <option>{f('optCitrus')}</option>
                  <option>{f('optGrapes')}</option>
                  <option>{f('optRaisins')}</option>
                  <option>{f('optDates')}</option>
                  <option>{f('optOliveOil')}</option>
                  <option>{f('optTableOlives')}</option>
                  <option>{f('optPrivateLabel')}</option>
                  <option>{f('optOther')}</option>
                </select>
              </div>
              <div className="field"><label htmlFor="f-msg">{f('message')}</label><textarea id="f-msg" name="message" placeholder={f('messagePlaceholder')}></textarea></div>
              <div>
                <button className="btn btn--leaf" type="submit"><span>{f('submit')}</span> <span className="ar">→</span></button>
                <p className="formnote" id="formNote" role="status"></p>
              </div>
            </form>

            <div className="rv rv-d2">
              <div className="cinfo">
                <div className="cinfo__k">{t('contact.cinfo.exportSalesLabel')}</div>
                <a href="mailto:export.sales@dakahlia.com">export.sales@dakahlia.com</a>
              </div>
              <div className="cinfo">
                <div className="cinfo__k">{t('contact.cinfo.generalLabel')}</div>
                <a href="mailto:info@dakahlia.com">info@dakahlia.com</a>
              </div>
              <div className="cinfo">
                <div className="cinfo__k">{t('contact.cinfo.followLabel')}</div>
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener">{s.label} <span className="ar">→</span></a>
                ))}
              </div>
              {LOCATIONS.map((loc) => (
                <div className="cinfo" key={loc.i18n}>
                  <div className="cinfo__k">{t(loc.i18n)}</div>
                  <p style={{ fontSize: '14.5px', color: 'rgba(255,255,255,.75)' }}>{t(loc.i18nValue)}</p>
                </div>
              ))}
              <div className="cinfo">
                <div className="cinfo__k">{t('contact.cinfo.servingLabel')}</div>
                <p style={{ fontSize: '14.5px', color: 'rgba(255,255,255,.75)' }}>{t('contact.cinfo.servingText')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
