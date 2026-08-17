# Premium Agricultural Product Showcase — Design Prompt

## Objective

Create a premium, editorial-style **Product Showcase** section inspired by the attached visual reference.

Use the reference image only as a visual design reference for:

- Layout
- Composition
- Proportions
- Typography hierarchy
- Spacing
- Product-image treatment
- Color relationships
- Overall premium aesthetic

Do **not** copy the exact content. Build a flexible, reusable system that works consistently across **every product in the company's portfolio**.

---

## Design Direction

The product cards should feel:

- Premium
- Minimal
- Editorial
- Organic
- Modern
- Sophisticated
- Visually rich without being crowded
- Strongly connected to agriculture and fresh produce

Use:

- Large rounded corners
- Generous whitespace
- Bold, clean typography
- Realistic product photography
- Product-specific natural colors
- Subtle depth and shadows
- Strong visual hierarchy

The final experience should feel appropriate for a high-end corporate agribusiness website.

---

# Product Card System

Every product must follow the same core design system while having its own visual identity.

Each card should contain the following:

## 1. Product Name

Position:

- Top-left
- Large
- Bold
- Highly visible

Products:

- Potatoes
- Olive
- Olive Oil
- Medjool Dates
- Sun-Dried Raisins
- Red Grapes
- Dark Grapes
- White Grapes
- Citrus

The product name should immediately communicate what the card represents.

---

## 2. Production Stage

Place a small secondary label directly below the product name.

Possible values:

- Cultivation
- Plant
- Harvest
- Production
- Packing
- Processing
- Export

Keep this label subtle and visually subordinate to the product name.

---

## 3. Hero Product Visual

The product image is the visual hero of every card.

Use:

- High-resolution realistic agricultural photography
- Cleanly isolated products where appropriate
- Transparent-background product imagery when suitable
- Natural colors
- Realistic proportions
- Subtle natural shadows

The hero product should appear naturally positioned within the card, creating a premium editorial composition rather than a standard ecommerce product shot.

---

## 4. Supporting Product Elements

Add subtle secondary product imagery when appropriate.

Examples:

- Leaves
- Branches
- Individual fruits
- Sliced produce
- Agricultural materials
- Small product clusters

These elements should:

- Create visual depth
- Support the hero image
- Reinforce product recognition
- Remain visually subordinate

Do not overcrowd the card.

---

## 5. Key Statistic / Product Fact

Place a compact rounded information block near the bottom-left.

The block should contain one important product-specific fact.

Examples:

**+5,000**  
*feddans*

**150 kg**  
*drums*

**Cold Pressed**  
*Extraction*

**12+**  
*Export Markets*

The information block should use a tonal variation of the card's background color.

The statistic should be:

- Short
- Powerful
- Easy to scan
- Product-specific

---

# Color System

Do not use one background color for every product.

Each product should have its own sophisticated, natural color palette based on the product itself.

### Example Product Palettes

| Product | Suggested Direction |
|---|---|
| Potatoes | Warm golden / amber |
| Green Olives | Deep olive green |
| Olive Oil | Light olive / muted lime |
| Green Grapes | Botanical green |
| Red Grapes | Deep burgundy / wine |
| Citrus | Warm orange / yellow |
| Medjool Dates | Deep brown / caramel |
| Sun-Dried Raisins | Deep raisin / warm brown |
| Red Grapes | Deep burgundy / wine |
| Dark Grapes | Deep purple / plum |
| White Grapes | Soft green / pale gold |
| Citrus | Warm orange / yellow |

Colors should feel:

- Premium
- Natural
- Slightly muted
- Sophisticated
- Agricultural

Avoid overly bright or artificial colors.

### Card Color Logic

For every product:

- **Background:** Primary product color
- **Statistic block:** Darker or lighter tonal variation
- **Typography:** High-contrast white or dark text based on accessibility
- **Product photography:** Natural, realistic colors

---

# Layout

## Desktop

When space allows:

- Display 3 cards in a row
- Equal visual weight
- Equal card height
- Large rounded corners
- Consistent internal padding
- Consistent typography hierarchy
- Consistent statistic placement

The cards should feel like one cohesive visual system.

Do not make each product card look like a separate design.

---

## Mobile

Convert the layout into either:

- Horizontal swipeable carousel

or:

- Vertically stacked cards

Maintain:

- Product hierarchy
- Image prominence
- Statistic placement
- Generous spacing
- Rounded card treatment

Never make the cards feel cramped.

---

# Image Composition

The product imagery must be highly polished.

For every product:

- Use realistic high-resolution agricultural imagery
- Isolate the product cleanly where appropriate
- Add subtle natural contact/drop shadows
- Use multiple product elements when visually appropriate
- Vary the scale between hero and supporting elements
- Create depth through slight overlaps
- Preserve realistic product textures
- Keep colors natural
- Avoid distortion

Do not use:

- Flat icons
- Generic illustrations
- Generic stock-photo compositions
- Unrealistic product colors
- Artificial-looking 3D objects

The visual language should resemble premium food-brand and agricultural corporate photography.

---

# Typography

Use a modern premium sans-serif typeface.

### Hierarchy

**PRODUCT NAME**

Large, bold, confident.

**PRODUCTION STAGE**

Small, subtle, secondary.

**KEY STATISTIC**

Large, medium-bold, visually prominent.

**STATISTIC LABEL**

Small, elegant, understated.

Typography should feel contemporary and premium while remaining highly readable.

---

# Data-Driven Component Architecture

The design must support any number of products.

Do not hardcode the layout around only a subset of products.

The component must support the complete portfolio:

- Potatoes
- Olive
- Olive Oil
- Medjool Dates
- Sun-Dried Raisins
- Red Grapes
- Dark Grapes
- White Grapes
- Citrus

Instead, create a reusable product-card component that accepts product data dynamically.

Suggested structure:

```text
ProductCard
├── productName
├── productionStage
├── backgroundColor
├── accentColor
├── heroImage
├── supportingImages[]
├── statistic
└── statisticLabel
```

Each product should receive its own:

- Product name
- Production stage
- Background color
- Accent color
- Hero image
- Supporting imagery
- Statistic
- Statistic label

The component rules, dimensions, spacing, typography, and interaction behavior should remain consistent.

---

# Product-Specific Visual Story

Every card should communicate something unique about the product.

## Potatoes

**Stage:** Plant

Visual direction:

- Fresh potatoes
- Agricultural foliage
- Natural harvest cues
- Premium field-to-market feeling

Example metric:

**+5,000**  
*feddans*

---

## Olive

**Stage:** Harvest

Visual direction:

- Fresh green olives
- Olive branches
- Natural leaves
- Harvest-oriented composition

Example metric:

Use the relevant company/product production figure.

---

## Olive Oil

**Stage:** Production

Visual direction:

- Fresh olives
- Olive branches
- Premium olive oil cues
- Extraction / production story

Example metric:

**Cold Pressed**  
*Extraction*

---

## Medjool Dates

**Stage:** Harvest

Visual direction:

- Premium Medjool dates
- Date clusters
- Palm-inspired agricultural cues
- Rich natural texture

Example metric:

Use the relevant company/product production figure.

---

## Sun-Dried Raisins

**Stage:** Processing

Visual direction:

- Premium sun-dried raisins
- Grape-to-raisin story
- Natural drying / processing cues
- Warm earthy visual language

Example metric:

Use the relevant company/product production figure.

---

## Red Grapes

**Stage:** Cultivation / Harvest

Visual direction:

- Rich red grape clusters
- Vineyard leaves
- Natural vine structure
- Fresh premium export-quality appearance

Example metric:

Use the relevant company/product production figure.

---

## Dark Grapes

**Stage:** Cultivation / Harvest

Visual direction:

- Deep purple / dark grape clusters
- Vineyard leaves
- Natural vine structure
- Premium dark-fruit composition

Example metric:

Use the relevant company/product production figure.

---

## White Grapes

**Stage:** Cultivation / Harvest

Visual direction:

- Light green / golden grape clusters
- Fresh vine leaves
- Natural vineyard composition
- Bright, clean agricultural feeling

Example metric:

Use the relevant company/product production figure.

---

## Citrus

**Stage:** Harvest

Visual direction:

- Oranges
- Lemons
- Citrus branches
- Fresh leaves
- Premium fresh-harvest composition

Example metric:

Use the relevant company/product production figure.

---

# Interaction

Add subtle premium interactions.

On hover:

- Slight card elevation
- Hero product gently scales
- Supporting elements move subtly
- Statistic block transitions subtly
- Background color remains stable

Use:

- Smooth 300–500ms transitions
- Restrained motion
- No excessive animation

The interaction should feel sophisticated and premium.

---

# Responsive Behavior

The component must be fully responsive.

### Large Desktop

- 3 cards per row
- Large visual compositions
- Full product imagery
- Comfortable spacing

### Tablet

- 2 cards per row where appropriate
- Maintain image scale
- Preserve hierarchy

### Mobile

- Swipeable horizontal carousel or single-column stack
- Maintain product visual prominence
- Preserve statistic block
- Reduce internal spacing proportionally
- Keep typography readable

---

# Design Rules

## DO

- Keep all cards visually consistent
- Make the product the hero
- Use strong visual hierarchy
- Use realistic agricultural imagery
- Use product-specific colors
- Use product-specific statistics
- Maintain generous whitespace
- Create premium editorial compositions
- Make every product immediately recognizable
- Design the component as a reusable system
- Preserve accessibility and readability

## DO NOT

- Create generic ecommerce cards
- Use standard Bootstrap-style cards
- Use white cards with generic borders
- Use icons as the primary product visual
- Overload cards with text
- Use random colors
- Use inconsistent card sizes
- Use excessive gradients
- Use generic stock photography
- Make every product visually identical
- Copy the reference image literally
- Sacrifice usability for visual decoration

---

# Overall Experience

The final section should look like a premium corporate agriculture website showcasing the company's complete product portfolio:

- Potatoes
- Olive
- Olive Oil
- Medjool Dates
- Sun-Dried Raisins
- Red Grapes
- Dark Grapes
- White Grapes
- Citrus

The core design principle is:

> **Every product has its own identity, but every product belongs to the same company.**

Prioritize, in order:

1. Visual quality
2. Product recognition
3. Design-system consistency
4. Premium agricultural branding
5. Clear information hierarchy
6. Responsive behavior
7. Reusable component architecture
8. Subtle interaction

---

# Stitch-Specific Instruction

Before generating the UI, analyze the attached reference image and extract its visual design language.

Do not reproduce the reference literally.

Instead, translate its:

- Card proportions
- Rounded geometry
- Typography scale
- Spacing system
- Product-image composition
- Color treatment
- Statistic block
- Editorial balance

into a scalable **Product Showcase Component**.

The resulting component must be data-driven and capable of rendering the company's complete product portfolio.

Each product should receive a unique:

- Color palette
- Product image composition
- Production stage
- Key statistic

while maintaining identical:

- Layout rules
- Spacing rules
- Typography hierarchy
- Card proportions
- Interaction behavior
- Responsive behavior

The final result should feel like a deliberately designed corporate product system, not a collection of unrelated cards.
