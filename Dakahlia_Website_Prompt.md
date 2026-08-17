# Dakahlia Agricultural Development — Website Generation Prompt

---

## Brief Overview

Build a full, single-page HTML/CSS/JS corporate website for **Dakahlia Agricultural Development** — an Egyptian premium agricultural exporter founded in 1999, managing 20,000+ feddans, exporting 3,000+ containers annually to 50+ countries. Products include potatoes, citrus, table grapes, raisins (Desert Gold brand), Medjool dates, olive oil, and table olives (Pickle Tree brand). Sub-brands include Harvest Moon, Citrus Rise, and Fayruze.

---

## Visual Identity & Aesthetic Direction

Design language: **"Egyptian desert luxury meets modern agri-tech precision."**

Think vast open fields, golden-hour light, deep earth tones contrasted with clinical white space. This is NOT a farmer's market — it's a global B2B exporter that competes with European agricultural conglomerates.

---

## Color Palette

| Name | Hex |
|---|---|
| Deep sand / earth | `#C8A96E` |
| Forest canopy green | `#2D5016` |
| Warm off-white parchment | `#F8F4EE` |
| Near-black charcoal | `#1A1A18` |
| Dusty clay accent | `#8B4A2B` |
| Cool steel (data / certifications) | `#4A5568` |

---

## Typography

| Role | Typeface | Usage |
|---|---|---|
| Display | Cormorant Garamond | Ultra-light headlines, large and commanding |
| Body | Inter | Clean, modern, 16px base |
| Labels / eyebrows | Inter uppercase | Tracked at 0.15em |

---

## Signature Element

A full-bleed hero with a parallax aerial potato/citrus field at golden hour, overlaid with a large transparent crop name that scrolls at a different rate than the headline — creates a sense of depth and scale that evokes Dakahlia's 20,000+ feddan footprint.

---

## Page Sections

### 1. Navigation
- Sticky, minimal
- Logo placeholder left, nav links right: **Our Story | Products | Quality | Sustainability | Contact**
- CTA button: **"Partner With Us"** in clay accent (`#8B4A2B`)

---

### 2. Hero
- Full-viewport section
- Headline in Cormorant Garamond ultra-light:
  > *"Growing Premium Egyptian Produce for the World."*
- Subline in Inter:
  > *"20,000+ Feddans. 50+ Countries. One Standard: Excellence."*
- Two CTAs: **"Explore Products"** (primary filled) + **"Our Story"** (ghost outline)
- Animated scroll indicator at bottom

---

### 3. Stats Bar
- Horizontal strip with 4 animated counters triggered on scroll entry:
  - `+3,000 Containers`
  - `+50 Countries`
  - `20,000+ Feddans`
  - `+25 Years`
- Earth/sand palette (`#C8A96E`) on charcoal background (`#1A1A18`)

---

### 4. Our Story
- **Left:** Full brand narrative — Al Anani family origins, 750 feddans, founded 1999, 25+ years of growth, 20,000+ feddans today, vertically integrated model (farming → packhouses → cold chain → logistics → export), 80,000 tons annually, 50+ countries, 5 continents
- **Right:** Stacked imagery — farmer holding potatoes + aerial field at sunset
- Pull quote styled large in Cormorant Garamond:
  > *"Quality begins long before harvest."*

---

### 5. Products Grid
- Full-width section
- Header: **"A Portfolio Built for Global Markets"**
- Six product cards in a 3×2 CSS grid:

| Card | Product |
|---|---|
| 1 | Potatoes |
| 2 | Citrus |
| 3 | Table Grapes |
| 4 | Raisins (Desert Gold) |
| 5 | Medjool Dates |
| 6 | Olive Oil & Table Olives |

- Each card: product image background, overlay on hover showing key varieties + season, **"View Product →"** arrow link
- Use uploaded product photography where available

---

### 6. Product Detail — Potatoes (Featured)
Include a full data-rich layout with sidebar image:

**Varieties by category:**
- Premium Salad: Jule, La Vie, Lea
- Table: Arizona, Bellini, Mondial, Panamera, Paradiso, Spunta, Vogue
- Processing: Agria, Caruso, Lady Rosetta, Napoleon, Hermes

**Export season:** January – June

**Markets:** Europe, Russia, Asia, MENA

**Packaging formats:** 5 kg, 10 kg, 25 kg bags / 1,250 kg jumbo bins

**Private label:** Available

---

### 7. Quality & Certifications
- Dark section (charcoal background)
- Header: **"Certified at Every Stage"**
- Certification badges in horizontal scroll or grid:
  - BRCGS
  - ISO 22000:2018
  - ISO 9001:2015
  - GLOBALG.A.P.
  - SEDEX / SMETA
  - GRASP
  - Fair Trade
  - LEAF Marque
  - SPRING
  - Rainforest Alliance
  - Halal
- Three-column quality pipeline below:
  1. **Field Inspections** — Agronomists monitor crops from seed selection through growth
  2. **Packhouse QC** — Grading, sizing, and physical/chemical testing at every line
  3. **Pre-Shipment Verification** — Final inspection and documentation before every container

---

### 8. Sustainability
- Split layout
- **Left:** Large photo — Dakahlia worker in field (blue uniform, Dakahlia cap)
- **Right:** Four sustainability pillars as stacked animated bars:
  1. Water Efficiency — high-efficiency drip irrigation
  2. IPM Programs — minimize crop-protection product usage
  3. Community Investment — school in Minya farming region
  4. Cold Chain Optimization — reduced environmental logistics footprint
- Certification logos at bottom: LEAF Marque, SPRING, Rainforest Alliance

---

### 9. Sub-Brands Showcase
- Section header: **"Our Family of Brands"**
- Five brand logo cards on parchment background (`#F8F4EE`):

| Brand | Product |
|---|---|
| Harvest Moon | Citrus & oranges |
| Citrus Rise | Citrus |
| Fayruze | Mixed fresh produce |
| Desert Gold | Sun-dried raisins |
| Pickle Tree | Table olives |

---

### 10. Contact & Footer
- Full-width dark green section (`#2D5016`)
- Headline:
  > *"Ready to Build a Long-Term Partnership?"*
- **Left column:** Contact form — Name, Company, Country, Product Interest (dropdown), Message
- **Right column:** Direct contacts:
  - `export.sales@dakahlia.com`
  - `info@dakahlia.com`
  - LinkedIn: Dakahlia Agricultural Development
- **Bottom bar:** Slim footer with copyright line

---

## Interactions & Motion

- **Scroll reveals:** Intersection Observer on all section entries — fade-up, 0.6s ease
- **Counter animation:** Stats bar numbers count up when entering viewport
- **Product cards:** Subtle scale + overlay slide-up on hover
- **Sticky nav:** Transparent → solid background transition on scroll past hero
- **No autoplay video, no heavy libraries** — pure CSS + vanilla JS only

---

## Technical Requirements

- **Stack:** Single HTML file, vanilla CSS (CSS custom properties for all design tokens), vanilla JS
- **Fonts:** Google Fonts (Cormorant Garamond + Inter)
- **No frameworks** — no React, no Bootstrap, no Tailwind
- **Responsive:** Mobile-first, fully responsive down to 375px
- **Accessibility:** Proper heading hierarchy (h1 → h2 → h3), descriptive alt attributes on all images, keyboard-navigable navigation, `prefers-reduced-motion` respected

---

## Copy Tone

**Premium B2B. Confident, not boastful. Data-driven.**

The reader is a European or Asian retail buyer, food processor, or wholesale distributor. Avoid consumer-brand warmth — this is institutional trust-building. Every sentence should justify why a procurement manager should choose Dakahlia over a competitor.

---

## Key Brand Facts to Weave Throughout

- Founded: 1999 by the Al Anani family
- Land: 20,000+ feddans under cultivation
- Export volume: ~80,000 tonnes / year, 3,000+ containers
- Reach: 50+ countries, 5 continents, 100+ active clients
- Potato area: ~5,000 feddans
- Grape area: 738 feddans (expanding 100+ feddans/year)
- Citrus varieties: 19 commercial varieties, Sep–May season
- Raisins: produced in Minya, 20+ years
- Olive oil: Coratina + Koroneiki varieties, Minya farms, cold-pressed
- Certifications: BRCGS, ISO 22000, ISO 9001, GLOBALG.A.P., SEDEX, GRASP, Fair Trade, LEAF Marque, SPRING, Rainforest Alliance, Halal
