---
name: MLBB Draft & Adaptive Emblem
description: High-contrast pastel-and-ink tactical draft interface for Mobile Legends Ranked 5v5 under a 30-second turn timer.
colors:
  periwinkle-slate: "#8294C4"
  soft-lavender: "#ACB1D6"
  cool-mist: "#DBDFEA"
  warm-peach: "#FFEAD2"
  ink-black: "#000000"
  pure-white: "#FFFFFF"
  ink-secondary: "rgba(0, 0, 0, 0.84)"
  ink-muted: "rgba(0, 0, 0, 0.68)"
  border-subtle: "rgba(0, 0, 0, 0.22)"
  border-strong: "rgba(0, 0, 0, 0.50)"
typography:
  headline:
    fontFamily: "'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.25
  title:
    fontFamily: "'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 800
    lineHeight: 1.3
  body:
    fontFamily: "'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
  mono:
    fontFamily: "'Cascadia Mono', 'Consolas', ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "'tnum' 1"
rounded:
  sm: "8px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
components:
  button-primary:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.periwinkle-slate}"
    textColor: "{colors.ink-black}"
  button-secondary:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
    height: "36px"
  button-secondary-hover:
    backgroundColor: "{colors.warm-peach}"
    textColor: "{colors.ink-black}"
  input-search:
    backgroundColor: "{colors.cool-mist}"
    textColor: "{colors.ink-black}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "8px 36px 8px 34px"
    height: "38px"
  chip-filter:
    backgroundColor: "{colors.cool-mist}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 11px"
    height: "30px"
  chip-filter-active:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.pure-white}"
  card-pick-slot:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
    padding: "9px 10px"
  card-hero-tile:
    backgroundColor: "{colors.cool-mist}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
    padding: "9px 8px 8px"
  nav-side-toggle:
    backgroundColor: "{colors.cool-mist}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px"
    height: "38px"
---

# Design System: MLBB Draft & Adaptive Emblem

## Overview

**Creative North Star: "The Tactical Draft Board"**

This interface treats a Mobile Legends Ranked draft like a crisp, glare-free tactical board: cool periwinkle and lavender tones organize allied structure and navigation, warm peach spotlights urgent attention (Red Side, locked player slot, top-3 picks, match prep, and warnings), and solid black ink anchors every label, border, and primary action so nothing blurs under a 30-second pick clock.

Rather than imitating dark neon esports dashboards with glowing accents and illegible micro-text, the system commits to a bright, tactile pastel-and-ink aesthetic built strictly from six colors. Surfaces separate through deliberate tonal blocks and crisp full borders instead of stacked shadows, keeping 133 heroes, 10 pick slots, ban states, and adaptive build guides immediately scannable on both desktop monitors and one-handed mobile screens.

**Key Characteristics:**
- Glare-free cool/warm temperature split that separates Blue Side from Red Side at a glance
- Ink-first typography and borders delivering WCAG AAA contrast across every colored surface
- Tactile, bounded surfaces with zero decorative glows, gradients, or one-sided accent bars
- High-density operational clarity balanced by progressive disclosure for secondary build math

## Colors

A disciplined six-color system pairing a cool periwinkle-to-mist triad with a warm peach counterweight and uncompromising black/white ink.

### Primary
- **Periwinkle Slate** (`#8294C4`): Anchors the top command header, Blue Side header, lane recommendation headers, active Magic/Frontline progress fills, and Tank role crests. Always carries solid black text (`7.08:1` AAA).

### Secondary
- **Soft Lavender** (`#ACB1D6`): Grounds the Blue Side team board, filled Blue timeline nodes, counter-reason chips, alternative emblem badges, and Fighter role crests. Acts as the calm interactive hover state on cool mist controls.

### Tertiary
- **Warm Peach** (`#FFEAD2`): Provides thermal contrast for the Red Side team board, the user's locked `Slotku` card, the Top-3 quick suggestion bar, the Match Prep summary banner, True Damage bar segments, Marksman crests, warning pills, and inverse text on black headers/toasts (`17.8:1` AAA).

### Neutral
- **Cool Mist** (`#DBDFEA`): The primary page canvas, neutral hero tiles, search inputs, filter chips, damage bar track, and modal sub-blocks.
- **Ink Black** (`#000000`): All text on colored or light surfaces, structural `1.5px–2px` borders, primary action buttons, active tab/filter fills, Red Side header background, Ban chips, Assassin crests, Physical damage bar segments, and keyboard focus outlines.
- **Pure White** (`#FFFFFF`): Elevated primary workspace panels (center picker hub, intelligence sections, modals, pick slots, S+ hero tiles, Support crests) and inverse text on Ink Black controls (`21.0:1` AAA).
- **Secondary & Muted Ink** (`rgba(0, 0, 0, 0.84)` / `rgba(0, 0, 0, 0.68)`): Tinted black opacity steps for supporting descriptions and metadata without introducing muddy gray hex codes.

### Named Rules
**The Ink-First Contrast Rule.** Every colored palette surface (`#8294C4`, `#ACB1D6`, `#DBDFEA`, `#FFEAD2`) carries `#000000` text exclusively; white text (`#FFFFFF`) and peach text (`#FFEAD2`) appear only on `#000000` backgrounds. Never place white text on Periwinkle Slate or Warm Peach.

**The Cool-vs-Warm Side Identity Rule.** Blue Side always occupies the cool register (Periwinkle Slate header over Soft Lavender board) while Red Side occupies the warm-contrast register (Ink Black header with Warm Peach text over Warm Peach board), making team ownership unmistakable in under a second.

**The Six-Color Purity Rule.** No seventh hue may enter CSS, inline JS styles, or status indicators—legacy neon mints, raw reds, or muddy browns are prohibited. State and role distinctions are encoded through color pairing, border weight, fill inversion, and explicit text labels.

## Typography

**Display & Body Font:** `'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif`
**Label/Mono Font:** `'Cascadia Mono', 'Consolas', ui-monospace, monospace` (used strictly for numeric draft scores and tabular counters with `font-variant-numeric: tabular-nums`)

**Character:** Direct, pragmatic, and high-weight at decision headers so hero names, lane labels, and counter rationales read cleanly during rapid glances between the game client and browser.

### Hierarchy
- **Headline** (800 weight, `16px`–`18px`, line-height `1.25`): Brand title (`<h1>`), dashboard section headings (`<h2>`), and modal titles.
- **Title** (800 weight, `13.5px`–`14px`, line-height `1.3`): Team board headers, Match Prep banner title, and recommendation hero names.
- **Body** (400–600 weight, `13px`–`13.5px`, line-height `1.5`): Base copy, search input text, modal explanations, and match guide lists.
- **Label** (700–800 weight, `11px`–`12px`, line-height `1.2`): Buttons, segmented controls, filter chips, timeline pick codes (`B1`–`R5`), tier tags, and item/emblem badges.
- **Mono** (700–900 weight, `11.5px`–`14px`, tabular numerals): Draft recommendation scores (`86.4`), hero pool counts (`133/133`), and percentage readouts.

### Named Rules
**The 11px Floor Rule.** No functional label, badge, or chip may drop below `11px`, and no prose description, rationale, or hint may drop below `12px`. Readability under mobile sunlight beats cramming extra lines into a card.

**The Human-Readable Tier Rule.** Surface player-facing tiers as `Tier S+`, `Tier S`, `Tier A`, and `Tier B` rather than raw internal floats (`T4.7`), reserving numeric precision for hover titles and the multi-factor score badge.

## Layout

The desktop layout uses a centered `1760px` max-width operational arena arranged top-to-bottom by urgency: a sticky `Periwinkle Slate` command header, a unified live draft control strip (turn status + `Slotku`/`Lane Aku` selectors + `B1–R5` snake timeline + Ban strip), an automatic `Match Prep` card once the user's hero is locked, and a 3-column primary draft arena (`315px` Blue Side — `minmax(0, 1fr)` Center Hub — `315px` Red Side) above the full-width composition and per-lane intelligence dashboard.

- **Center Hub Tab Switching:** The middle column hosts three tabs (`Pilih Hero`, `Saran Lane`, `Analisis Tim`) so players can inspect lane counters and composition gaps without scrolling away from both 5-pick team boards.
- **Adaptive Grid Height:** The 133-hero grid flows with `min-height: 360px` and `max-height: calc(100vh - 280px)` using `repeat(auto-fill, minmax(126px, 1fr))` and `8px` gaps.
- **Responsive Breakpoints:**
  - `<=1320px`: Team sidebars tighten to `280px`; composition grid steps down to 2 columns.
  - `<=1040px`: Primary arena shifts to 2 columns with the Center Hub promoted full-width above the two team boards; Top-3 quick chips stack cleanly.
  - `<=680px` (Mobile one-handed): Command header becomes static (non-sticky) to preserve viewport height; `B1–R5` timeline switches to a `5×2` equal-width grid (`min-height: 40px` per node) with zero horizontal clipping; all interactive controls scale to `>=40px` touch height; a fixed bottom thumb dock provides 5v5 counts, jump-to-picker, recommendations, and `Undo`.

## Elevation & Depth

This system uses **tonal layering reinforced by crisp full borders**, supported by minimal offset shadows strictly for major container separation and floating layers (topbar, modals, live toast). Surfaces stay calm and tactile rather than floating in space.

### Shadow Vocabulary
- **Subtle Surface Lift** (`box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08)`): Applied to top-level structural cards (topbar, control strip, team boards, center hub, Match Prep card, intelligence sections).
- **Floating Layer Depth** (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14)`): Reserved exclusively for modal dialogs and the floating `aria-live` status toast.
- **Active Target Emphasis** (`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14)` paired with `2.5px solid #000000` border): Highlights the single pick slot that will receive the next hero click.

### Named Rules
**The Offset-Only Depth Rule.** Every shadow must carry a positive vertical offset and soft blur. Zero-offset colored halos (`0 0 18px ...`) and hard neobrutalist block shadows (`4px 4px 0`) are banned.

**The Flat Internal Rhythm Rule.** Inside a recommendation card or pick slot, separate sub-blocks (emblem strip, build summary, collapsible details) with `1px` horizontal hairlines and tonal background shifts (`#DBDFEA` / `#FFFFFF`)—never wrap inner sections in bordered nested cards.

## Shapes

The form language pairs **gently rounded mechanical corners** with **authoritative full borders** (`1.5px–2px solid #000000`) to communicate reliability and clear hit targets.

- **Outer containers** (team boards, center hub, intelligence sections, modals): Softly rounded (`14px` radius) with `2px solid #000000` borders.
- **Inner cards & slots** (pick slots, hero tiles, recommendation cards, modal blocks): Balanced medium corners (`10px` radius) with `1.5px` borders; empty pick slots switch to `dashed` borders to signal receptivity.
- **Controls & inputs** (buttons, selects, search fields, timeline nodes): Compact tactile corners (`8px` radius) with `1.5px` solid borders.
- **Status pills, filter chips & toasts**: Full capsule geometry (`999px` radius).
- **Hero Role Crests**: `40×40px` rounded squares (`10px` radius, `2px solid #000000`) color-coded strictly within the six-color palette (Tank: `#8294C4`, Fighter: `#ACB1D6`, Assassin: `#000000` with `#FFEAD2` text, Mage: `#DBDFEA`, Marksman: `#FFEAD2`, Support: `#FFFFFF`).

## Components

Every component is built to feel **tactile, unmistakable, and keyboard/touch-ready** under live match pressure.

### Buttons
- **Shape:** Tactile rounded rectangle (`8px` radius), `min-height: 36px` desktop / `40px` mobile.
- **Primary:** Solid Ink Black (`#000000`) fill with Pure White (`#FFFFFF`) bold text (`12px–12.5px`), `8px 12px` padding.
- **Hover / Focus:** Primary shifts to Periwinkle Slate (`#8294C4`) with Ink Black text; Secondary (`#FFFFFF` fill, `1.5px solid #000000`) shifts to Warm Peach (`#FFEAD2`). Keyboard focus renders a high-visibility `3px solid #000000` outline (`2px` offset) everywhere, adding a `2px` Pure White inner halo (`box-shadow: 0 0 0 2px #FFFFFF`) on black-filled controls over light/pastel surfaces so focus contrast always exceeds `6.98:1`.
- **Disabled & Confirmation:** Disabled `Undo`/`Redo` drops to `0.45` opacity (`cursor: not-allowed`); destructive `Reset` arms inline into an Ink Black + Warm Peach confirmation state before clearing.

### Chips
- **Style:** Full pill (`999px`) for Role/Lane filters (`#DBDFEA` fill, `1px` border, `5px 11px` padding, `min-height: 30px`) and Ban tokens (`#000000` fill, `#FFEAD2` text); rounded tags (`5px–6px` radius, `5px 9px` padding) for counter reasons and item/emblem badges.
- **State:** Active filter chips invert to `#000000` fill with `#FFFFFF` text and expose `aria-pressed="true"`; counter reasons tint `#ACB1D6` while warnings tint `#FFEAD2`.

### Cards / Containers
- **Corner Style:** `14px` outer panels, `10px` pick slots and recommendation cards.
- **Background:** White (`#FFFFFF`) for primary panels and `#1` top recommendation cards; Cool Mist (`#DBDFEA`) for `#2–#3` recommendations and default hero tiles; Soft Lavender (`#ACB1D6`) for Blue Side board; Warm Peach (`#FFEAD2`) for Red Side board and Match Prep banner.
- **Shadow Strategy:** `shadow-sm` on outer panels only; inner cards stay flat except the single `.active-target` slot.
- **Border:** Full `1.5px–2px` solid border (`dashed` on empty pick slots and banned hero tiles). Never use a one-sided accent bar.
- **Internal Padding:** `12px–16px` on outer panels, `9px–12px` on cards.

### Inputs / Fields
- **Style:** Cool Mist (`#DBDFEA`) search input and Pure White (`#FFFFFF`) `<select>` dropdowns with explicit `#000000` text on all `<option>` items, `1.5px solid #000000` border, `8px` radius, `36px–38px` height.
- **Focus:** Retains full `3px solid #000000` `:focus-visible` outline (`2px` offset); never suppresses `outline` without an equivalent visible ring.
- **Behavior:** Search supports `/` focus, `Enter` to assign the top available match, `Esc` to clear/blur, and a synced `28×28px` clear button (`×`).

### Navigation
- **Topbar & Hub Tabs:** Segmented Blue/Red side switch and 3-tab Center Hub switcher (`role="tablist"`) sit inside Cool Mist (`#DBDFEA`) tracks with `1.5px` borders; the active segment inverts to `#000000` with `#FFFFFF` text. On `<=680px`, hub tabs snap to an equal 3-column single row and a fixed Periwinkle Slate bottom dock handles thumb-zone navigation.

### Team Draft Boards & Hero Tiles
- **Pick Slot Cards:** Filled slots display role/damage tags, readable `Tier S+/S/A/B`, a lane selector, explicit `Ganti` / `Detail` / `Hapus` action buttons, and (for allied slots) a 2-line clamped Adaptive Emblem + Battle Spell + Boots/Core Item strip with a 1-click Primary/Alternative emblem toggle.
- **Recommendation Cards:** Lead with Rank, Role Crest, Hero Name, Score, Top-3 counter/synergy chips, and a 2-line Primary Emblem + Spell/Build summary, while folding 4-factor score bars, Alternative Emblem, and detailed item rationales inside a native `<details>` disclosure.

## Do's and Don'ts

### Do:
- **Do** use `#000000` text on `#8294C4`, `#ACB1D6`, `#DBDFEA`, `#FFEAD2`, and `#FFFFFF` surfaces, and `#FFFFFF` or `#FFEAD2` text on `#000000` surfaces.
- **Do** preserve the cool Blue Side (`#8294C4` / `#ACB1D6`) vs. warm Red Side (`#000000` / `#FFEAD2`) distinction across boards, timeline nodes, and headers.
- **Do** keep every interactive label at `>=11px`, every body/explanation line at `>=12px`, and mobile touch targets at `>=40px`.
- **Do** use full borders, tonal fill shifts, and hairlines to structure nested information inside cards, folding secondary scoring/build detail behind progressive disclosure.
- **Do** pair every color-coded indicator (such as the Physical/Magic/True damage bar) with an explicit legend or text label and maintain `3px` `:focus-visible` outlines.

### Don't:
- **Don't** introduce any color outside `#8294C4`, `#ACB1D6`, `#DBDFEA`, `#FFEAD2`, `#000000`, and `#FFFFFF` (including legacy `#1DCD9F` mint or trailing `!important` override themes).
- **Don't** place `#FFFFFF` text on `#8294C4`, `#ACB1D6`, `#DBDFEA`, or `#FFEAD2` backgrounds.
- **Don't** use one-sided stripe borders (`border-left: 4px`, `inset 3px 0 0`), zero-offset colored box-shadow glows, or `translateY` hover lifts on dense grids containing buttons.
- **Don't** hide active pick destination mismatches or destructive actions behind silent 1-click behavior—always keep `.active-target` synchronized and confirm `Reset`.
- **Don't** re-introduce fixed-height hero grids or sticky multi-row mobile headers that consume viewport space or clip timeline nodes at `390px`.
