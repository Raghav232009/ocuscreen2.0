# Design Brief — OcuScreen+

**Purpose:** Research-oriented eye health screening prototype analyzing eye images for early visual indicators of medical conditions.

## Tone
Clinical precision with human warmth. Minimalist, evidence-backed, trustworthy. Prioritizes explainability and transparency.

## Differentiation
Health-focused color coding (green/amber/red risk levels). Explainable scoring with visible reasoning. Dark mode support for varied research environments.

## Palette
| Token | Light | Dark | Purpose |
|:------|:------|:-----|:---------|
| Primary | `0.52 0.16 264` (blue) | `0.75 0.15 264` | Medical trust, primary actions |
| Success | `0.5 0.19 120` (green) | `0.6 0.2 120` | Low risk, healthy state |
| Warning | `0.63 0.17 55` (amber) | `0.72 0.18 55` | Moderate risk |
| Destructive | `0.55 0.22 25` (red) | `0.65 0.2 22` | Elevated risk |
| Neutral | `0.95 0 0` → `0.15 0.02 264` | `0.12 0 0` → `0.95 0.01 264` | Grayscale base |

## Typography
| Layer | Font | Usage |
|:------|:-----|:-------|
| Display | GeneralSans (sans-serif) | Headers, UI labels, clinical precision |
| Body | Lora (serif) | Explanations, disclaimers, readability |
| Mono | GeistMono | Data values, metrics, code snippets |

## Elevation & Depth
Card-based sections with subtle shadows. `bg-muted/10` alternation between sections. Sharp 0px corners on data containers, `rounded-md` (6px) on interactive elements. Visible `border-b` / `border-t` between zones.

## Structural Zones
| Zone | Background | Border | Purpose |
|:-----|:-----------|:-------|:---------|
| Header | `bg-card` | `border-b` | Navigation, branding |
| Content | `bg-background` | None | Main analysis area |
| Section (odd) | `bg-muted/10` | `border-y` | Eye region cards |
| Section (even) | `bg-background` | None | Spacing rhythm |
| Footer | `bg-muted/5` | `border-t` | Export, compare, actions |

## Component Patterns
- Health status badges: left border accent (4px solid) colored by risk level. Text uses semantic color. Right-aligned numeric score in mono font.
- Risk level indicator: color-coded vertical bar (8px) + label + numeric score.
- Action buttons: primary (filled blue), secondary (outline), destructive (red). All use `rounded-md`.
- Data cards: `bg-card` with `border` and `shadow-subtle`. Titles in display font, values in mono.

## Motion
- Fade-in: 0.3s ease-in-out for analysis results appearing.
- Scale-in: 0.2s ease-out for interactive state changes (hover, focus).
- Smooth transitions: 0.3s cubic-bezier(0.4, 0, 0.2, 1) for all interactive elements.

## Constraints
- **No raw color literals** — use CSS tokens exclusively.
- **OKLCH only** — all colors as `L C H` values in `:root` and `.dark` blocks.
- **Data-first layout** — information density over decoration.
- **Medical framing** — prominent disclaimers, research-oriented language throughout.
- **Accessibility** — AA+ contrast maintained in both light and dark modes.

## Signature Detail
Health status badges with colored left border accents (4px). Color immediately signals risk level at a glance (green = safe, amber = caution, red = attention). Creates visual affordance without relying on text alone.

**Color-Coded Risk Tokens:**
- `--risk-low: 0.5 0.19 120` (green)
- `--risk-moderate: 0.63 0.17 55` (amber)
- `--risk-elevated: 0.55 0.22 25` (red)
