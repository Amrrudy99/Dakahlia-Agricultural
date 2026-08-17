import { makeT, localeHref } from '@/lib/i18n';
import Ghost from '@/components/Ghost';

const MAIL = 'export.sales@dakahlia.com';
const WATERMARK = { potatoes: 'POTATOES', citrus: 'CITRUS', grapes: 'GRAPES', raisins: 'RAISINS', dates: 'DATES', oliveOil: 'OLIVE', tableOlives: 'OLIVES' };

export function Chips({ items }) {
  return <div className="chips">{items.map((c, i) => <span className="chip" key={i}>{c}</span>)}</div>;
}

// var-card with arbitrary children (title, desc, chips, foot line…)
export function VarCard({ children }) {
  return <div className="var-card glass">{children}</div>;
}

export function Foot({ label, text }) {
  return (
    <p className="muted" style={{ fontSize: '12.5px', marginTop: '16px' }}>
      <strong>{label}</strong> <span>{text}</span>
    </p>
  );
}

export function H3({ children, html, m = '40px 0 20px' }) {
  if (html) return <h3 className="h-md" style={{ margin: m }} dangerouslySetInnerHTML={{ __html: html }} />;
  return <h3 className="h-md" style={{ margin: m }}>{children}</h3>;
}

// 2-column spec table (single spanning caption header)
export function SpecTable({ caption, rows }) {
  return (
    <div className="table-wrap glass">
      <table className="spec-table">
        <thead><tr><th colSpan={2}>{caption}</th></tr></thead>
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={i}><td className="k">{k}</td><td className="v">{v}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// generic multi-column table; rows are arrays of cells (first cell = .k, rest = .v)
export function DataTable({ headers, rows, style }) {
  return (
    <div className="table-wrap glass">
      <table className="spec-table" style={style}>
        <thead><tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i}>{cells.map((c, j) => <td key={j} className={j === 0 ? 'k' : 'v'}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Three "why buyers choose it" highlight tiles.
function Highlights({ t, P }) {
  const items = ['h1', 'h2', 'h3'];
  return (
    <>
      <H3 m="44px 0 22px">{t('products.ui.highlightsHeading')}</H3>
      <div className="highlights">
        {items.map((n) => (
          <div className="hl glass" key={n}>
            <h4 className="hl__t">{P('highlights.' + n + 't')}</h4>
            <p className="hl__d">{P('highlights.' + n + 'd')}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function Sidebar({ t, prefix, certs, contactHref }) {
  const s = (k) => t(prefix + '.' + k);
  return (
    <div>
      <div className="p-side glass">
        <h3 className="h-sm" style={{ color: 'var(--navy)', marginBottom: '14px' }}>{s('heading')}</h3>
        <p className="muted" style={{ fontSize: '14px', marginBottom: '24px' }}>{s('desc')}</p>
        <a className="btn btn--dark" href={contactHref} style={{ width: '100%', justifyContent: 'center', marginBottom: '14px' }}><span>{s('requestQuote')}</span> <span className="ar">→</span></a>
        <a className="btn btn--outline" href={`mailto:${MAIL}`} style={{ width: '100%', justifyContent: 'center' }}>{s('emailSales')}</a>
        <div style={{ marginTop: '34px', borderTop: '1px solid var(--line)', paddingTop: '24px', fontSize: '13px', lineHeight: 1.6 }}>
          <p><strong>{s('directContactLabel')}</strong><br /><a href={`mailto:${MAIL}`} style={{ color: 'var(--green-600)', fontWeight: 600 }}>{MAIL}</a></p>
          <p><strong>{s('certificationsLabel')}</strong> {certs}</p>
        </div>
      </div>
    </div>
  );
}

// Full product page shell: cinematic hero + glass at-a-glance strip, then a
// themed (accent-tinted) two-column body of glass surfaces.
// `accent` = [c1, c2] drives the per-product glow; defaults to the brand green.
export default function ProductLayout({ locale, pkey, img, certs, accent = ['#5FA33D', '#C8A96E'], brief = false, hero = true, children }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const P = (k) => t('products.' + pkey + '.' + k);
  const glance = ['a1', 'a2', 'a3'];
  const themeVars = { '--accent': accent[0], '--accent2': accent[1] };

  return (
    <div className="p-page" style={themeVars}>
      {hero && (
      <section className="p-hero p-hero--product">
        <div className="p-hero__bg" style={{ backgroundImage: `url('${img}')` }} />
        <div className="p-hero__scrim" />
        <Ghost light pos="mid-end">{WATERMARK[pkey] || ''}</Ghost>
        <div className="wrap p-hero__in">
          <a className="back-link" href={h('/#products')} style={{ color: 'rgba(255,255,255,.72)' }}><span className="ar-back">←</span> <span>{P('backLink')}</span></a>
          <p className="eyebrow eyebrow--light" style={{ marginBottom: '12px', marginTop: '18px' }}>{P('eyebrow')}</p>
          <h1 className="h-xl p-hero__title">{P('title')}</h1>
          <p className="p-hero__tagline">{P('tagline')}</p>

          {!brief && (
            <div className="p-glance">
              {glance.map((g) => (
                <div className="p-glance__tile glass glass--dark" key={g}>
                  <div className="p-glance__k">{P('atGlance.' + g + 'k')}</div>
                  <div className="p-glance__v">{P('atGlance.' + g + 'v')}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      )}

      <div className="p-page__glow" aria-hidden="true" />

      <section className="sec p-body">
        <div className="wrap">
          <div className="p-grid">
            <div>
              <h2 className="h-lg" style={{ marginBottom: '20px' }}>{P('heading')}</h2>
              <p className="lead">{P('lead')}</p>
              <p>{P('intro')}</p>
              {!brief && <Highlights t={t} P={P} />}
              {children}
            </div>
            <Sidebar t={t} prefix={'products.' + pkey + '.sidebar'} certs={certs} contactHref={h('/#contact')} />
          </div>
        </div>
      </section>
    </div>
  );
}
