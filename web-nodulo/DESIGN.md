# NÓDULO — Design System (`DESIGN.md`)

Unified 3-tier semantic token architecture for `web-nodulo/` supporting **3 switchable anti-AI-slop visual themes** (`data-palette`), each with verified **WCAG 2.2 AA Light and Dark modes** (`data-theme`).

## 1. Persistence & HTML Attributes
- `data-palette`: `"editorial" | "swiss" | "botanica"` (stored in `localStorage["nodulo:design-palette:v1"]`, default `"botanica"`).
- `data-theme`: `"light" | "dark"` (stored in `localStorage["nodulo:chat-theme:v1"]`, default `"light"`).
- Bootstrapped before first paint by `<Script strategy="beforeInteractive">` in `app/layout.tsx`.

## 2. Three Visual Directions

| Theme ID | Name | Typography | Radii (`sm / md / lg`) | Light Accent / Secondary | Dark Accent / Secondary |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `editorial` | **Caderno Editorial** | `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono` | `6px / 10px / 14px` | `#A63D2B` / `#1E4463` | `#E57A63` / `#7EB2DB` |
| `swiss` | **Laboratório Suíço** | `IBM Plex Sans` + `IBM Plex Mono` | `4px / 6px / 8px` | `#1D4ED8` / `#925605` | `#60A5FA` / `#E6A84C` |
| `botanica` | **Botânica Mineral** | `Fraunces` + `DM Sans` + `JetBrains Mono` | `8px / 12px / 16px` | `#235347` / `#9A5B3A` | `#76B8A3` / `#DE9670` |

All text-on-surface pairs maintain **>= 4.5:1** contrast (`>= 3.0:1` for strong interactive borders and large text).

## 3. Core Semantic Tokens (Tailwind v4 `@theme inline`)
- **Surfaces:** `bg-canvas`, `bg-surface`, `bg-subtle`, `bg-elevated`
- **Text:** `text-fg`, `text-fg-secondary`, `text-fg-muted`
- **Borders:** `border-border-subtle`, `border-border-strong`
- **Brand:** `bg-accent`, `hover:bg-accent-hover`, `text-accent-fg`, `bg-accent-soft`, `text-accent-soft-fg`, `text-secondary`
- **Status:** `text-success` / `bg-success-bg`, `text-warning` / `bg-warning-bg`, `text-danger` / `bg-danger-bg`, `text-info` / `bg-info-bg`
- **Typography:** `font-display`, `font-sans`, `font-mono` (with `tabular-nums` for KPIs, timestamps, byte sizes, and latencies)

## 4. Anti-AI-Slop Rules
- **Never** add neon emerald spotlights, `blur-3xl` glow halos, spinning orbital atom rings, `animate-ping` status dots, or `.theme-adaptive` `!important` override selectors.
- **Always** use semantic tokens so every route (`/`, `/login`, `/register`, `/chat`, `/profile`, `/admin`), `CodeBlock`, `ProtectedPage`, and dialog adapts cleanly to all 6 combinations (`3 palettes × 2 polarities`).
- **Accessibility & Motion:** animate only `transform` and `opacity` (`150ms–200ms`), respect `prefers-reduced-motion: reduce`, preserve `:focus-visible` outlines, mark required fields explicitly with `*` and `aria-required="true"`, and standardize UI copy in pt-BR (`Usuários`, `registros`, `download`).
