// ────────────────────────────────────────────────────────────
// Single source of truth for site navigation, products, brands
// and contact details. Header, MobMenu and Footer all derive from
// this, so every page stays perfectly consistent by construction.
// `i18n` values are dotted keys into locales/*.json (see lib/i18n).
// ────────────────────────────────────────────────────────────

// Primary top-nav (desktop header + mobile menu).
// Main nav follows the official content doc: Our Story · Products · News ·
// Sustainability · Contact. (Brands, Quality and Gallery remain in the footer.)
export const NAV = [
  { i18n: 'nav.story', href: '/about/' },
  { i18n: 'nav.products', href: '/#products', dropdown: true },
  { i18n: 'nav.news', href: '/news/' },
  { i18n: 'nav.sustainability', href: '/sustainability/' },
  { i18n: 'nav.contact', href: '/contact/' },
];

// The 7 products — powers the header dropdown, the footer list and
// (via views/products) the product routes.
export const PRODUCTS = [
  { slug: 'potatoes', i18n: 'common.products.potatoes' },
  { slug: 'sweet-potatoes', i18n: 'common.products.sweetPotatoes' },
  { slug: 'citrus', i18n: 'common.products.citrus' },
  { slug: 'grapes', i18n: 'common.products.grapes' },
  { slug: 'raisins', i18n: 'common.products.raisins' },
  { slug: 'dates', i18n: 'common.products.dates' },
  { slug: 'olive-oil', i18n: 'common.products.oliveOil' },
  { slug: 'table-olives', i18n: 'common.products.tableOlives' },
];

// Footer "Company" column.
export const FOOTER_COMPANY = [
  { i18n: 'nav.story', href: '/about/' },
  { i18n: 'nav.sustainability', href: '/sustainability/' },
  { i18n: 'nav.quality', href: '/quality/', suffix: ' & Certifications' },
  { i18n: 'nav.news', href: '/news/' },
  { i18n: 'nav.companyProfile', href: '/company-profile/' },
  { i18n: 'nav.contact', href: '/contact/' },
];

// Footer "Brands" column (anchors into /brands/).
export const BRANDS = [
  { i18n: 'common.brands.harvestMoon', anchor: 'harvest-moon' },
  { i18n: 'common.brands.citrusRise', anchor: 'citrus-rise' },
  { i18n: 'common.brands.fayruze', anchor: 'fayruze' },
  { i18n: 'common.brands.desertGold', anchor: 'desert-gold' },
  { i18n: 'common.brands.pickleTree', anchor: 'pickle-tree' },
  { i18n: 'common.brands.cleosGarden', anchor: 'cleos-garden' },
];

export const CONTACT = {
  sales: 'export.sales@dakahlia.com',
  general: 'info@dakahlia.com',
  linkedin: 'https://www.linkedin.com/company/dakahlia-agricultural-development-co-/',
};

// Social channels shown on the Contact page. Only verified links are listed;
// add Facebook/Instagram URLs here once confirmed and they render automatically.
export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/dakahlia-agricultural-development-co-/' },
];

// Where we operate — region-level, derived from published company facts
// (HQ in Egypt; farms in Minya and the Nubariya / Western Desert reclamation
// areas). No street address or phone is invented here.
export const LOCATIONS = [
  { i18n: 'contact.locations.hqLabel', i18nValue: 'contact.locations.hq' },
  { i18n: 'contact.locations.farmsLabel', i18nValue: 'contact.locations.farms' },
];
