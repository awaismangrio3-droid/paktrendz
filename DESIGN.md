# Design Brief: PakTrendz

## Tone & Differentiation
Premium yet accessible; authentically Pakistani; modern minimalist with purposeful green & gold accents; more beautiful and aspirational than Daraz through typography, spacing, and lifestyle imagery.

## Color Palette

| Role            | OKLCH Value     | Purpose                          |
| --------------- | --------------- | -------------------------------- |
| Primary (Green) | 0.38 0.075 160  | Brand identity, CTAs, highlights |
| Accent (Gold)   | 0.75 0.11 75    | Secondary CTAs, badges, accents  |
| Background      | 0.98 0.01 70    | Page background (light mode)     |
| Card            | 0.99 0.005 70   | Content elevation                |
| Foreground      | 0.2 0.02 160    | Primary text                     |
| Muted           | 0.94 0.01 70    | Secondary UI, borders            |
| Dark BG         | 0.12 0.01 70    | Dark mode background             |

## Typography
**Display**: DM Sans (400–700, bold headings, premium feel)  
**Body**: DM Sans (400–700, consistent hierarchy, excellent legibility)  
**Mono**: Geist Mono (code, pricing, technical details)

## Elevation & Depth
Cards with `shadow-sm` on light, subtle shadows on dark. Header elevated with `border-b`. Footer with `border-t` + muted background. Modular card-based structure throughout.

## Structural Zones
| Zone      | Surface Treatment                          |
| --------- | ------------------------------------------ |
| Header    | bg-card, border-b, persistent search       |
| Hero      | bg-background, lifestyle carousel          |
| Content   | bg-background, card grid with shadows      |
| Sidebar   | bg-sidebar, sidebar tokens                 |
| Footer    | bg-muted/10, border-t, trust badges        |

## Spacing & Rhythm
Mobile-first: 16px base unit. Spacious padding (20–32px) for premium feel. 12–16px gaps between cards. 8–12px internal component spacing.

## Component Patterns
- Buttons: primary (green) + secondary (gold) with 200–300ms hover transitions
- Cards: moderate border-radius (10px), shadow-sm, hover lift + scale
- Forms: accent underline, primary ring on focus
- Product grid: 1 col mobile, 2–3 tablet, 3–4 desktop responsive

## Motion & Animation
**Fade-in-up**: scroll-triggered product reveal (0.6s ease-out)  
**Fade-in-scale**: card/button interactions (0.5s cubic-bezier)  
**Hover**: 200ms smooth transition, subtle scale (1.02–1.05)  
**Parallax**: hero imagery slides at 0.5× scroll speed

## Constraints
- AA+ contrast maintained in light and dark modes
- Mobile-first responsive (sm/md/lg breakpoints)
- No gradients on text; strategic accent usage only
- Dark mode preserves warm undertone (H: 70) for Pakistani authenticity

## Signature Detail
Soft green primary with strategic gold accents create warm, trustworthy premium brand. Authentic to Pakistani design language without stereotyping. Lifestyle photography elevates e-commerce from generic marketplace to aspirational lifestyle platform.
