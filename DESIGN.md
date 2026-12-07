# SmartStudy design theme — "Open Canvas"

This is the single source of truth for every UI change. Read it before touching any page or component.
If a design decision is not covered here, extend this file first, then build.

## 1. Principle

**Content sits directly on the page. Containers are the exception, not the default.**

Organisation comes from type size, spacing, alignment and numbering — never from nesting boxes.
A screen should read top-to-bottom like a well-set magazine page: one idea per band, one focal point per band.

## 2. The only things allowed to be a container

| Allowed | Why |
|---|---|
| **Dock** and **top bar** | Floating navigation |
| **Spotlight** — at most **one per screen** | The one thing the user should act on (e.g. "Start practice" card, Ask-Hoot bar, active question slide) |
| **Overlays** — chat popup, menus | They float above the page |
| **Inputs** (filled, no outline) | They must look typeable |

Everything else — settings, lists, features, stats, FAQs, steps, cards of courses — is **open layout**:
text on the canvas, separated by space and (at most) a single soft rule *between rows of a list*.

## 3. Banned (do not reintroduce)

- Outlines / 1px strokes around anything. No `border: 1px solid …` on surfaces, chips, buttons, inputs.
- Boxes next to boxes (card grids, bento tiles, 3-up feature cards).
- A box inside a box.
- Pill "chip" clouds used as decoration.
- Specular/inner-line highlights that read as outlines.
- More than one raised surface visible in the same viewport (besides nav).

## 4. Layout system

- **Page width**: 1180px content, 68ch max for reading text.
- **Bands**: each section is a full-width band with `padding-block: clamp(64px, 9vw, 120px)`. Bands are separated by space only.
- **Band anatomy**: `index` (01) + `eyebrow` (small caps) → `headline` (H2) → `lede` (muted, ≤ 60ch) → content.
- **Two-column bands**: 5/7 split. Headline + lede on the left (sticky), content on the right.
- **Lists** ("rows"): each row = leading numeral or icon · title · one-line description · optional trailing link/arrow. Rows are separated by 28px of space and an optional 1px **hairline at 6% opacity** between rows only (never around the list).
- **Spacing scale**: 8 · 16 · 24 · 40 · 64 · 112. Nothing else.

## 5. Typography

| Role | Size / weight |
|---|---|
| Display (home hero) | clamp(3rem, 7vw, 5.6rem) / 700 / -0.045em / 1.0 |
| H1 (page title) | clamp(2.6rem, 5vw, 4.2rem) / 700 |
| H2 (band headline) | clamp(2rem, 3.6vw, 3rem) / 700 / -0.035em |
| H3 (row title) | 1.25rem / 650 |
| Body | 1.0625rem / 1.65 |
| Lede | 1.15rem / 1.6, muted |
| Eyebrow | .74rem / 700 / .14em tracking / uppercase, accent colour |
| Numeral (01, 02…) | display weight 800, outlined or gradient fill, decorative |

Display + H1/H2 may use a gradient fill (text → accent). Body is never gradient.

## 6. Colour

- Canvas: deep midnight aurora (light theme: soft daylight).
- **One accent per page.** Default blue `#5db4ff → #2f6bff`. AP courses use their own accent (`--t1/--t2`). Never mix two accents in one view.
- Text hierarchy: `--text` (primary) → `--muted` (secondary). No third grey.
- State colours only for state: mint = correct, rose = wrong, amber = hint/warning.

## 7. Controls

Exactly **two** button types:
1. **Primary** — filled accent gradient pill, soft glow. One per band at most.
2. **Quiet** — text with an arrow (`Open unit →`), or a filled-tone pill with no outline for toggles/segments.

Choices (quiz answers, presets, tabs) are **rows or segmented pills filled by tone**; the selected one is accent-filled. State is colour, never a border.

## 8. Motion

- Bands fade-up on first view (translateY 24px, 600ms, `cubic-bezier(.2,.8,.2,1)`).
- Hover: translate/underline/glow — never a border appearing.
- One signature motion per page (home: owl intro; AP: slide transitions).
- `prefers-reduced-motion` disables all of it.

## 9. Page recipes

- **Marketing/home band**: numeral + eyebrow + H2 + lede left; rows right. No tiles.
- **Workspace (SAT, notes…)**: slim sticky sub-nav row → page title (H1) + lede → numbered open sections (01, 02…) left → one Spotlight (launch card) right, sticky.
- **Index of things (AP courses, units)**: ranked/numbered rows with a large outlined numeral, title, one-line description, trailing arrow. No cards.
- **Reading/learning (slides)**: the slide itself is the Spotlight; everything around it is open.
- **Results**: big score numeral on the canvas, topic rows beneath. No boxes.

## 10. Checklist before shipping any UI change

1. Squint test: can I see more than one raised surface besides nav? → remove.
2. Is there any stroke/outline? → remove.
3. Is every list a set of open rows? 
4. One accent colour only?
5. Does each band have exactly one focal point?
6. Light theme still readable?
