---
name: Commercial Integrity System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
  2xl: 3rem
  container-max: 1280px
  gutter: 1rem
---

## Brand & Style

The design system is engineered to project a sense of institutional stability and commercial efficiency. The brand personality is rooted in the "Intermediary as Guardian" concept—acting as the reliable bridge between local sellers and buyers. It balances high-utility e-commerce patterns with a modern, clean aesthetic to ensure the platform feels both innovative and established.

The chosen style is **Modern Corporate Minimalism**. It prioritizes high-quality whitespace to reduce cognitive load during the shopping experience, utilizing crisp borders and subtle tonal shifts rather than heavy shadows. This approach ensures that product imagery remains the focus while the UI provides a structured, secure framework for transactions. The emotional response is one of "effortless trust"—the interface stays out of the way, functioning with precision and transparency.

## Colors

The palette is anchored by **Slate Blue (#0f172a)**, a deep, authoritative primary color used for headers, navigation, and primary brand moments to evoke security and professionalism. 

The functional accent is **Emerald Green (#10b981)**, strategically reserved for conversion-centric actions: "Add to Cart," "Complete Purchase," and status indicators for successful transactions. This color provides a high-contrast "Go" signal that stands out against the deep primary.

Grays are pulled from the Slate scale to maintain a cool, professional temperature across all surfaces. Backgrounds utilize a very light tint to define the viewport, while surfaces like cards and modals remain pure white to maximize readability and cleanliness.

## Typography

This design system utilizes **Inter** across all roles to leverage its exceptional legibility and systematic feel. As a highly functional sans-serif, it reinforces the "utilitarian-premium" nature of the marketplace.

- **Display & Headlines:** Use tight letter-spacing and heavy weights to create a strong visual hierarchy for product titles and section headers.
- **Body Text:** Set with generous line heights to ensure product descriptions and shipping terms are easily digestible.
- **Labels:** Used for categories and metadata, often employing a slightly heavier weight (Medium/Semi-Bold) at smaller sizes to ensure clarity against varied backgrounds.

## Layout & Spacing

The system follows a **Mobile-First Fluid Grid** philosophy. It uses a 4px baseline increment to ensure mathematical harmony across all components.

- **Mobile (0-767px):** Single column layout with 1rem (16px) horizontal margins. Components like product cards stack vertically or use horizontal "overflow" carousels for categories.
- **Tablet (768-1023px):** Transition to a 6-column grid. Margins increase to 1.5rem.
- **Desktop (1024px+):** A 12-column fixed grid centered within the viewport. The maximum container width is 1280px to prevent excessive line lengths in product descriptions.

Spacing should be applied via CSS variables to maintain consistency. Padding within cards should typically be `md` (1rem), while vertical section spacing should be `2xl` (3rem) to provide clear visual separation between different shopping categories.

## Elevation & Depth

To maintain a minimalist and professional look, this design system avoids heavy drop shadows. Instead, it uses **Tonal Layering** and **Low-Contrast Outlines**.

- **Level 0 (Background):** Slate-50 (#f8fafc).
- **Level 1 (Cards/Surface):** Pure White (#ffffff) with a 1px border in Slate-200 (#e2e8f0). No shadow.
- **Level 2 (Hover/Active):** Pure White with a soft, ambient shadow (0px 4px 12px rgba(15, 23, 42, 0.05)) to indicate interactivity.
- **Level 3 (Modals/Popovers):** Pure White with a more defined shadow (0px 12px 24px rgba(15, 23, 42, 0.1)) to pull the element significantly forward.

Use backdrop blurs (12px) behind mobile navigation overlays to maintain context while focusing the user.

## Shapes

The shape language is **Soft**. It uses a conservative corner radius to appear modern without feeling overly "playful" or "childish," which is critical for building financial trust.

- **Standard Elements:** 0.25rem (4px) for input fields, checkboxes, and small buttons.
- **Containers:** 0.5rem (8px) for product cards and modals.
- **Badges/Chips:** 0.75rem (12px) or fully rounded for status indicators (e.g., "In Stock").

Avoid sharp 0px corners, as they can feel too aggressive for a consumer-facing local marketplace.

## Components

### Buttons
- **Primary:** Background Primary Blue (#0f172a), Text White. High-contrast, used for global actions.
- **CTA:** Background Emerald (#10b981), Text White. Reserved exclusively for "Add to Cart" and "Buy Now."
- **Secondary:** Border 1px Slate-200, Background White, Text Primary Blue. Used for "View Details" or "Filters."

### Input Fields
- Use a 1px Slate-200 border. On focus, the border should shift to Primary Blue with a 2px outer glow of the same color at 10% opacity. 
- Placeholder text should be in Slate-400.

### Cards
- Product cards must have a uniform aspect ratio for images (1:1). 
- Title and Price should be the most prominent typographic elements within the card.

### Navigation & Icons
- Use **24px Line Icons** with a 1.5px or 2px stroke weight.
- Icons should be Slate-600 in their inactive state and Primary Blue or Emerald when active.
- The cart icon should feature a numeric badge in Emerald with white text when items are present.

### Chips & Tags
- Used for categories (e.g., "Appliances," "Perfume").
- Flat style: Light gray background (Slate-100) with Slate-700 text. Use the `label-sm` typography role.