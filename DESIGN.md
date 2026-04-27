# Design Brief

## Direction

Chicken Joo — Bold, energetic Korean fried chicken brand website. High-energy playful maximalism paired with approachable food branding and chicken mascot warmth.

## Tone

Playful, confident, consumer-facing energy inspired by Korean food brands — vibrant red and electric blue dominate with warm cream grounds and deep charcoal text.

## Differentiation

Chicken mascot-driven brand identity with Korean cultural warmth; red/blue boldness (not neutral, not corporate) signals authentic food brand vs. generic SaaS aesthetic.

## Color Palette

| Token           | OKLCH          | Role                        |
| --------------- | -------------- | --------------------------- |
| background      | 0.98 0.008 75  | Warm cream base             |
| foreground      | 0.16 0.025 25  | Deep charcoal text          |
| card            | 1.0 0.004 75   | White elevated surfaces     |
| primary         | 0.52 0.28 20   | Bold korean red (action)    |
| secondary       | 0.48 0.22 280  | Electric blue (accent)      |
| accent          | 0.48 0.22 280  | Blue highlight secondary    |
| muted           | 0.93 0.01 75   | Subtle backgrounds          |
| destructive     | 0.55 0.22 25   | Warning red                 |

## Typography

- Display: Bricolage Grotesque — bold headers, hero text, menu titles; energetic rounded geometric forms
- Body: DM Sans — paragraph text, menu descriptions, branch info; clean, highly readable humanist sans
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-4xl font-bold`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Playful elevation via rounded corners (12–16px) and subtle layered shadows. Card shadow (0 4px 12px) for menu/branch cards; elevated shadow (0 8px 24px) for interactive hero sections. No harsh shadows — warm, food-friendly depth.

## Structural Zones

| Zone    | Background           | Border                     | Notes                                      |
| ------- | -------------------- | -------------------------- | ------------------------------------------ |
| Header  | cream (--background) | subtle (--border)          | sticky nav, logo + menu, shadow-sm on nav |
| Content | alternating cream    | —                          | menu cards on white (--card), sections on cream/muted |
| Footer  | deep charcoal        | warm gold accent line      | text white, contact/socials, copyright    |

## Spacing & Rhythm

16px base unit rhythm. Section gaps 48–64px (spacious). Menu cards 24px padding, 16px gap between cards. Mobile-first responsive: 320px min, tablet 768px, desktop 1024px+. Breathing room on mobile with 16px side padding.

## Component Patterns

- Buttons: rounded (12px), red primary (--primary) with white text, blue secondary with deep text; smooth transitions 0.3s
- Cards: 14px radius, white (--card) background, shadow-card hover. Menu cards feature appetizing image + title + description
- Badges: pill-shaped, muted backgrounds with uppercase labels; accent color for "new" or featured items

## Motion

- Entrance: subtle fade + 0.3s slide-up on scroll visibility (no bounce)
- Hover: 0.3s scale (1.02) + shadow-card on menu/branch cards; button color shift on CTA
- Decorative: floating chicken mascot on hero (idle bob animation, 3s cycle); none on productivity paths

## Constraints

- No dark mode forced; light warmth is on-brand for Korean food
- Red primary (H20) is bold intentionally; no pastel reductions
- Mobile-first design philosophy; desktop enhancements only
- All type scales maintain bold hierarchy; no timid sizing

## Signature Detail

Warm cream background paired with energetic red/blue primary — rejects corporate SaaS blue and signals authentic Korean food brand identity.

