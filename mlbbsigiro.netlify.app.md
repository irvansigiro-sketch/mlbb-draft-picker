# Design Map

## Spacing Scale
- **Base rhythm**: 2px incremental micro-steps (`4px`, `6px`, `8px`, `10px`, `12px`, `14px`, `16px`, `18px`), driven primarily by flexbox/grid `gap` rather than collapsed margins
- **Outer arena padding**: `0 16px` desktop (`0 10px` on `<= 680px`)
- **Topbar padding**: `10px 18px` desktop (`8px 10px` mobile)
- **Panel padding**: `12px` (`.team-board`), `14px` (`.picker-hub`, `10px` mobile), `16px` (`.intel-section`), `18px` (`.modal-card`)
- **Section gaps**: `12px` vertical margin between `.control-strip`, `.prep-wrap`, `.draft-arena`, and `.intel-dashboard`; `14px` column gutter inside `.draft-arena`, `.comp-overview-grid`, and `.rec-lanes-board`

## Font Hierarchy
- **Primary family**: `'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif`
- **Numeric / tabular family**: `'Cascadia Mono', 'Consolas', ui-monospace, monospace` with `font-variant-numeric: tabular-nums`
- **Section & modal headings (`h2.section-title`, `h2#heroModalTitle`)**: `18px` / weight `800` / line-height `1.25`
- **Brand heading (`h1.brand-title`)**: `16px` / weight `800` / line-height `1.2`
- **Card titles & scores (`.rhc-name`, `.rhc-score`)**: `14px` / weight `800`–`900`
- **Body & team headers (`body`, `.tb-side-name`)**: `13.5px` / weight `400` (body, line-height `1.5`) and `800` (headers)
- **Controls, labels & tabs (`.seg-btn`, `.icon-btn`, `.ctrl-select`, `.hub-tab-btn`)**: `12px`–`12.5px` / weight `700`–`800`
- **Micro badges & timeline nodes (`.badge-pill`, `.t-node`, `.slot-btn`, `.mini-tag`)**: `11px`–`11.5px` / weight `700`–`800` (`0` rules below `11px`)

## Color Palette
- **Canvas background (`--p-mist`)**: `#DBDFEA` (cool blue-tinted neutral; page background, default hero tiles, filter chips, search input)
- **Elevated surface (`--p-white`)**: `#FFFFFF` (control strip, center picker hub, pick slots, S+ hero tiles, #1 recommendation card, inverse text on `#000000`)
- **Primary cool anchor (`--p-indigo`)**: `#8294C4` (sticky topbar, Blue Side header, lane recommendation headers, Tank crests, mobile dock)
- **Secondary cool board (`--p-lavender`)**: `#ACB1D6` (Blue Side board surface, filled Blue timeline nodes, counter tags, Fighter crests)
- **Tertiary warm spotlight (`--p-peach`)**: `#FFEAD2` (Red Side board surface, `Slotku` highlight card, Top-3 quick bar, Match Prep banner, warning tags, Marksman crests, inverse text on `#000000`)
- **Ink & structural borders (`--p-ink`)**: `#000000` (all primary text, `1.5px`–`2px` full borders, Red Side header, primary buttons, active tabs/chips, Ban tokens, Assassin crests)
- **Opacity ink steps**: `rgba(0, 0, 0, 0.84)` secondary copy, `rgba(0, 0, 0, 0.68)` muted hints, `rgba(0, 0, 0, 0.22)` subtle hairlines, `rgba(0, 0, 0, 0.50)` secondary borders (`>= 3.5:1` non-text contrast)

## Image Ratios
- **Raster images (`<img>`)**: `0` elements (no portrait artwork or decorative photography)
- **Hero role crests (`.ht-crest`)**: `1:1` (`40x40px` desktop hero grid, `36x36px` recommendation cards, `34x34px` mobile list)
- **Pick slot avatars (`.slot-avatar`)**: `1:1` (`36x36px`)
- **Inline lane & search icons (`<svg>`)**: `1:1` (`14x14px` and `20x20px` brand crest)

## Component Tokens
- **Container max-width**: `1760px` desktop arena; `780px` modal card
- **Primary grid (`.draft-arena`)**: `3` columns (`315px minmax(0, 1fr) 315px`), `14px` gap; shifts to `280px 1fr 280px` at `<= 1320px`, 2-column with full-width center hub at `<= 1040px`, 1-column at `<= 680px`
- **Hero grid (`.hero-grid`)**: `repeat(auto-fill, minmax(126px, 1fr))`, `8px` gap, `max-height: calc(100vh - 280px)`; collapses to 1-column horizontal rows at `<= 680px`
- **Nested border-radius**: `14px` outer panels → `10px` inner cards & crests → `8px` / `7px` / `6px` controls & buttons → `999px` status pills & filter chips
- **Shadows (single-layer black offset only)**: `0 2px 6px rgba(0, 0, 0, 0.08)` (outer panels), `0 4px 12px rgba(0, 0, 0, 0.14)` (active target slot), `0 8px 24px rgba(0, 0, 0, 0.14)` (modals & live toast)
- **Motion & interaction**: `0` CSS transitions, `0` CSS animations; `touch-action: manipulation` on interactive controls; `:focus-visible` uses `3px solid #000000` (`2px` offset) plus a `2px` `#FFFFFF` inner halo on black-filled controls (`>= 6.98:1` contrast); `scroll-behavior: smooth` gated by `@media (prefers-reduced-motion: no-preference)`

---

# Taste DNA

### Six-Color Ink-First Daylight Board
- **Trigger**: When designing a competitive MOBA draft tool where comparable esports trackers default to dark-mode neon dashboards with glowing accents.
- **Decision**: Chose a daylight palette strictly bounded to 6 hex values (`#8294C4`, `#ACB1D6`, `#DBDFEA`, `#FFEAD2`, `#000000`, `#FFFFFF`) with solid `#000000` text on every tinted surface over dark neon gradients and conventional green/red status hues.
- **Reason**: Players glance rapidly between a bright mobile game screen and this board under a 30-second pick clock; solid black ink on pastel blocks holds `6.98:1` to `21.0:1` contrast without screen glare, trading familiar traffic-light semantics for strict tonal discipline.
- **Evidence**: `0` off-palette hex values across 41,180 chars of CSS; `#000000` contrast ratios of `6.98:1` on `#8294C4`, `10.01:1` on `#ACB1D6`, `15.76:1` on `#DBDFEA`, `17.95:1` on `#FFEAD2`, and `21.0:1` on `#FFFFFF`; `0` `linear-gradient` or colored `box-shadow` glow rules.

### Zero-Image Crests and Zero-Motion Instant Paint
- **Trigger**: When presenting 133 Mobile Legends heroes in a live search-and-pick grid inside an offline single-file HTML application.
- **Decision**: Chose `40x40px` 2-letter role-coded initials crests and zero CSS transitions or animations over 133 raster hero portraits and animated hover/tab transitions.
- **Reason**: Under a 30-second turn timer, image decoding and 200ms motion curves add latency and visual jitter; immediate DOM state changes keep keyboard and tap selection mechanical and instant, trading instant portrait recognition for zero-latency offline operation.
- **Evidence**: `0` `<img>` elements rendered across the entire document; `133` `.ht-crest` blocks sized `40x40px` (`10px` radius, `2px solid #000000`); `0` CSS `transition` rules and `0` CSS `animation` rules.

### Cool-vs-Warm Thermal Side Split
- **Trigger**: When separating Blue Side (1st Pick) and Red Side (Last Pick) across 10 pick slots and a 10-step snake timeline without adding extra brand colors.
- **Decision**: Assigned cool hues (`#8294C4` header over `#ACB1D6` board) exclusively to Blue Side and inverted high-contrast warm tones (`#000000` header with `#FFEAD2` text over `#FFEAD2` board) to Red Side over symmetric neutral sidebars with small team badges.
- **Reason**: Peripheral vision registers cool-vs-warm background temperature faster than reading small ownership labels, reducing wrong-team clicks during rapid snake-draft turns (`R1`/`R2` to `B2`/`B3`).
- **Evidence**: `.side-blue` (`#ACB1D6` board + `#8294C4` header) vs `.side-red` (`#FFEAD2` board + `#000000` header with `#FFEAD2` text); `.t-node.blue-node` (`#DBDFEA`/`#ACB1D6`) vs `.t-node.red-node` (`#FFEAD2`) across all 10 timeline nodes.

### Weight-Driven Compressed Type Scale
- **Trigger**: When fitting a 3-column draft arena (`315px` + `1fr` + `315px`), 10 pick slots, 133 hero tiles, and multi-factor counter scores into a `1440x900` desktop viewport.
- **Decision**: Compressed the entire type hierarchy into `11px`–`18px` and relied on heavy weights (`700`–`900`) plus `#000000` fill inversion rather than a `1.25x`–`1.5x` display heading scale (`28px`–`48px`).
- **Reason**: Tall display banners push active pick slots and hero tiles below the fold during a timed draft; trading typographic scale drama for weight contrast preserves vertical density, at the cost of making `h1`/`h2` headings (`16px`) close in size to body text (`13.5px`).
- **Evidence**: `h1.brand-title` `16px/800`, `h2` `16px/800`, `body` `13.5px/400`, floor `11px` (`0` rules below `11px`); `55` bold/heavy CSS weight rules (`700`: 16, `800`: 37, `900`: 2) vs `1` regular (`400`) rule.
