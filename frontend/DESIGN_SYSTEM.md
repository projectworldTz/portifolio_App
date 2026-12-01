# Design system — public portfolio

Applies to the public site (`MainLayout`). The admin panel keeps its own styles.

## Typography
| Role | Font | Size (mobile → desktop) | Weight / tracking |
|---|---|---|---|
| Display (hero h1) | Geist | 2.35rem → 4.4rem | 600, -0.055em |
| Section title (h2) | Geist | 1.9rem → 2.75rem | 600, -0.04em |
| Sub-heading (h3) | Geist | 1.25rem | 600, -0.02em |
| Body | Geist | 1rem → 1.05rem, leading 1.75 | 400 |
| Eyebrow / meta | Geist Mono | 0.68–0.75rem, uppercase | 0.12–0.18em |

## Colour
| Token | Value | Use |
|---|---|---|
| `canvas` | `#f7f7f5` | Page background |
| `ink` | `#0a0a0b` (neutral-950) | Headings, primary buttons |
| `brand-600` | `#4f46e5` (indigo-600) | Single accent: links, active states, highlights |
| `brand-50` | `#eef2ff` | Icon tiles, soft accent surfaces |
| Neutral 500–700 | Tailwind neutral | Body and secondary text |
| Status | emerald (available), amber/red (alerts) | Never used decoratively |

## Spacing & layout
- 4px base scale (Tailwind). Section padding: `py-20` mobile, `py-28` desktop.
- Content width: `max-w-6xl` with 16px / 24px / 32px gutters (`Container`).
- Breakpoints: `sm` 640, `md` 768, `lg` 1024 (desktop nav, two-column hero), `xl` 1280.

## Radius
`rounded-md` (tags) · `rounded-xl` (icon tiles, inputs) · `rounded-2xl` (cards) · `rounded-[1.75rem]` (hero panel) · `rounded-full` (buttons, nav).

## Components
- **Buttons** — primary: ink fill → indigo on hover, lift 2px. Secondary: white with hairline border. Ghost: text only.
- **Cards** — white, 1px `neutral-900/8%` border, soft shadow (`.surface`), lift + indigo-tinted shadow on hover (`.surface-hover`).
- **Section** — numbered eyebrow, heading, intro; alternate `plain` / `muted` backgrounds so chapters read as steps.

## Motion (`src/design/motion.ts`)
| Token | Value |
|---|---|
| Ease | `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-expo) |
| Durations | fast 0.2s · base 0.5s · slow 0.8s |
| Stagger | 0.07s between siblings |
| Reveal distance | 18px |

Primitives in `src/components/motion/Reveal.tsx`: `Reveal`, `Stagger`/`StaggerItem`, `WordReveal`, `CountUp`.
Rules: animate once on entry, never loop content, no bounce on text. `MotionConfig reducedMotion="user"`
plus the CSS `prefers-reduced-motion` rule disable movement for visitors who ask for it; content stays fully readable.
