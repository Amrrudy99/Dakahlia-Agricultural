import { makeT } from '@/lib/i18n';
import GlobeMap from '@/components/GlobeMap';

const REGION_KEYS = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12'];

// Which products ship to each region — drawn from each product page's
// own markets copy (potatoes/citrus/grapes/dates marketsV, etc.).
const REGION_PRODUCTS = {
  r1: ['potatoes', 'citrus', 'grapes', 'oliveOil'],   // Europe
  r2: ['citrus', 'grapes', 'potatoes'],               // United Kingdom
  r3: ['potatoes', 'citrus', 'raisins'],              // Russia
  r4: ['grapes', 'dates'],                            // CIS
  r5: ['dates', 'oliveOil', 'tableOlives', 'grapes'], // Middle East
  r6: ['potatoes', 'citrus', 'grapes', 'dates'],      // Asia
  r7: ['citrus', 'raisins', 'dates'],                 // North America
  r8: ['citrus', 'grapes'],                           // Brazil
  r9: ['citrus', 'grapes'],                           // Peru
  r10: ['citrus', 'grapes'],                          // Argentina
  r11: ['citrus', 'grapes'],                          // Chile
  r12: ['citrus', 'grapes'],                          // Colombia
};

export default function ExportMap({ locale }) {
  const t = makeT(locale);
  const m = (k) => t('contact.exportMap.' + k);
  const p = (slug) => t('common.products.' + slug);

  const labels = {
    ariaLabel: m('heading'),
    exportsLabel: m('exportsLabel'),
    ...Object.fromEntries(REGION_KEYS.map((k) => [k, m(k)])),
  };

  const products = Object.fromEntries(
    REGION_KEYS.map((k) => [k, REGION_PRODUCTS[k].map(p)])
  );

  return (
    <section className="sec sec--dark exportmap" id="export-map">
      <div className="wrap">
        <div className="sec-head rv">
          <p className="eyebrow eyebrow--light">{m('eyebrow')}</p>
          <h2 className="h-lg">{m('heading')}</h2>
          <p className="lead" style={{ color: 'rgba(255,255,255,.72)', marginTop: '18px' }}>{m('lead')}</p>
          <p className="exportmap__hint">{m('hoverHint')}</p>
        </div>

        <div className="exportmap__stage rv rv-d1">
          <div className="exportmap__globewrap">
            <GlobeMap labels={labels} products={products} />
          </div>

          <ul className="exportmap__legend">
            <li className="exportmap__legenditem exportmap__legenditem--hub">
              <span className="exportmap__swatch exportmap__swatch--hub" aria-hidden="true" />
              {m('hub')}
            </li>
            {REGION_KEYS.map((k) => (
              <li className="exportmap__legenditem" key={k}>
                <span className="exportmap__swatch" aria-hidden="true" />
                {m(k)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
