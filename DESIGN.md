# Design Brief

## Tone & Differentiation

Premium luxury real estate — trustworthy authority, refined elegance, zero template feel. Deep royal blue foundation signals stability and local trust. Rich gold accents create warmth and exclusivity. Anti-pattern: bright orange, generic tech blue, or cheap gradients.

## Color Palette

| Role | OKLCH | Hex (ref) | Usage |
|------|-------|----------|-------|
| **Primary (Royal Blue)** | `0.25 0.12 254` | #0A1F44 | Hero, headings, primary CTAs, trust elements |
| **Secondary (Rich Gold)** | `0.58 0.16 62` | #C89B3C | Accents, premium highlights, "Featured" badges, urgency tags |
| **Background (Soft White)** | `0.98 0.01 0` | #F8F9FB | Page background, card backgrounds (light mode) |
| **Foreground (Charcoal)** | `0.12 0.03 254` | #1A1A1A | Body text, primary text |
| **Muted (Light Grey)** | `0.92 0.02 0` | #EAEAEB | Disabled states, borders, subtle dividers |

Dark mode inverts lightness while preserving hue relationships. Primary becomes gold accent (0.65), foreground becomes near-white (0.95).

## Typography

| Layer | Font | Scale | Usage |
|-------|------|-------|-------|
| **Display** | Fraunces (serif, 700) | 48–64px | Page headers, hero headline, property titles |
| **Body** | DM Sans (sans, 400–500) | 16–18px | Paragraph text, property details, descriptions |
| **Mono** | Geist Mono (400) | 14px | Price displays, EMI values, technical info |

Line-height: 1.6 (body), 1.2 (headings). Letter-spacing: 0 (body), +0.3% (headings).

## Elevation & Depth

| Zone | Treatment | Shadow |
|------|-----------|--------|
| **Header** | Sticky, glass-effect 0.8 opacity, subtle border | shadow-subtle |
| **Hero** | Full-bleed, Ken Burns animation on imagery, primary overlay | shadow-soft |
| **Property Cards** | glass-effect 0.8 opacity, 12px border-radius, hover scale+shadow | shadow-elevated on hover |
| **CTAs (WhatsApp/Call)** | Sticky bottom bar (mobile), glass-effect, primary bg, shadow-elevated | Persistent shadow |
| **Footer** | Muted background (0.92 lightness), border-t, secondary text | None |

## Structural Zones

Header & nav sticky, full width. Hero: property imagery with Ken Burns, gradient overlay (blue→transparent). Featured properties: 2-column mobile→3-column tablet→4-column desktop grid, glass cards with image, price, amenities icons, urgency badge. Footer: legal links, social, contact info, 4.8★ rating badge.

## Component Patterns

**Property Cards**: image (Ken Burns on hover), title, price (mono), address, 4–5 amenity icons, urgency tag (gold accent, 🔥 emoji). **CTAs**: primary blue with white text, rounded full (24px), icon + label. **Badges**: gold background, small 12px, uppercase tracking, primary text. **Form inputs**: muted border, focus:ring + primary glow.

## Motion

- **Hero fade-in**: 0.6s ease-out on page load
- **Card slide-up**: 0.5s stagger (each card +100ms offset) on scroll into view
- **Ken Burns**: 8s infinite alternate on hero image and property gallery thumbs
- **Hover elevate**: 0.3s cubic-bezier, scale 1.02 + shadow-elevated, card glass
- **Scroll reveals**: intersection observer, fade-in + translate on cards as they enter viewport

All GPU-only transforms (scale, translate, opacity). No repaints. Max animation duration 0.8s except Ken Burns (background cinematic effect). Load time target: <2.5s.

## Spacing & Rhythm

Grid: 8px. Padding: card 20px, section 32–48px, header/footer 16px. Gaps: 12px (tight, component), 20px (cards), 32px (sections). Mobile-first: 16px gutters, scale up to 24px on tablet.

## Signature Detail

Glassmorphism throughout — frosted glass cards on light backgrounds, blue-tinted glass on dark mode. No hard edges except strategically (borders 1px, alpha 0.2). Every interactive element has a subtle glow on focus (primary ring, 2px, alpha 0.3).

## Constraints

- No orange tones (warmth via gold only)
- No drop shadows >0.1 opacity (keep subtle)
- No animations >0.8s except background effects (Ken Burns)
- All interactions <200ms perceived response time
- Mobile-first layout, sticky CTAs always visible
- Trust signals (4.8★, Waghodia Road, local presence) above fold
- Fast load: defer non-critical images, lazy load property galleries
