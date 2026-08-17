# Dakahlia Agricultural Development — Website

A component-based **Next.js (App Router)** site, statically exported. Bilingual
**English (LTR)** and **Arabic (RTL)**, with every page built from shared
components so the design — header, footer, spacing, typography — is identical
across the whole site by construction.

## Commands

```bash
npm install
npm run dev      # local dev server (http://localhost:3000)
npm run build    # static export → out/
```

Deploy the `out/` folder to any static host (Vercel, Netlify, nginx, S3…).

## How consistency is guaranteed

Every page is composed the same way:

```
Route (app/…/page.jsx)
  → Shell (Header + MobMenu + <main> + Footer + SiteScripts)
      → a View (HomePage, AboutPage, a product view, …)
```

No page renders its own header/footer/chrome — they all go through **`Shell`**.
All navigation, product and brand data lives in **one file** (`src/lib/nav.js`),
which `Header`, `MobMenu` and `Footer` all read from. Change a nav item once →
it updates everywhere.

## Structure

```
src/
  app/                      # routes (App Router) — thin wrappers only
    (en)/…                  # English tree, root layout → <html lang="en" dir="ltr">
      page.jsx              # /                → HomePage
      about/page.jsx        # /about/          → AboutPage
      products/[slug]/…     # /products/*      → product views (7, from generateStaticParams)
      …
    (ar)/ar/…               # Arabic tree, root layout → <html lang="ar" dir="rtl">
      page.jsx, about/…     # mirrors the EN tree under /ar
    not-found.jsx           # global 404 → out/404.html

  components/               # reusable building blocks
    BaseLayout.jsx          # <html>/<head>/<body> shell (fonts, CSS, has-hero)
    Shell.jsx               # Header + MobMenu + main + Footer + SiteScripts
    Header.jsx              # top nav (client): dropdown, search, hide/solid on scroll
    MobMenu.jsx, Footer.jsx
    PageHero.jsx            # shared hero for interior pages
    SiteScripts.jsx         # progressive-enhancement JS (reveals, counters, tabs, menu)
    product.jsx             # ProductLayout + SpecTable, DataTable, VarCard, Chips, …

  views/                    # one component per page, parameterised by `locale`
    HomePage.jsx, AboutPage.jsx, BrandsPage.jsx, QualityPage.jsx,
    SustainabilityPage.jsx, ContactPage.jsx, NotFoundPage.jsx
    products.jsx            # the 7 product views + slug→view registry

  lib/
    i18n.js                 # makeT(locale), localeHref, dir — reads locales/*.json
    nav.js                  # single source of truth: NAV, PRODUCTS, BRANDS, CONTACT

  locales/en.json, ar.json  # all copy, one key set per language
  styles/site.css           # design system (tokens + components)
  styles/pages.css          # page-specific + header enhancements
  styles/fonts.css          # @import Google Fonts (used by the 404)
```

## Adding things

- **A nav link** → edit `src/lib/nav.js` (`NAV`). Header, mobile menu update automatically.
- **A product** → add to `PRODUCTS` in `nav.js`, add a view + registry entry in
  `views/products.jsx`, and the copy under `products.<key>` in both locale files.
  Its route (`/products/<slug>/`) is generated automatically.
- **A new page** → add a view in `views/`, then a thin `page.jsx` in both
  `app/(en)/…` and `app/(ar)/ar/…` that renders `<Shell><YourView/></Shell>`.
- **Copy / translations** → edit `src/locales/en.json` and `ar.json` (same keys).

## The header

One `Header` component, identical on every page: a frosted bar that sits
transparent over each page's dark hero and turns solid (and hides on scroll-down)
once the hero scrolls away. It includes the Products dropdown, a client-side
search overlay, the language switch, and mobile menu trigger — all driven by
`lib/nav.js`.
