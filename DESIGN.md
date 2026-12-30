# AcadsHelper — Design System (DESIGN.md)

> Soft, calm, Mymind-inspired editorial archive with luminous organic mesh halo hero, variable optical serif (`Newsreader`) headlines, warm `Plus Jakarta Sans` UI copy, pastel outlined pill badges, and elevated rounded cards — full light mode and calm midnight reading room dark mode.

## 1. Typography (`next/font/google`)
- **Headings, hero, course titles:** `Newsreader` (`--font-serif`, variable weight, normal + italic, `axes: ["opsz"]`). Always weight `400` for display headlines (`clamp(...)`, tracking `-0.025em`, airy line-height `1.06`–`1.12`).
- **Body, UI, buttons, nav, inputs, metadata:** `Plus Jakarta Sans` (`--font-sans`, weights `400`/`500`/`600`, body line-height `1.6`, `tabular-nums` for codes/years/counts).
- **Smooth rendering:** `antialiased`, `-moz-osx-font-smoothing: grayscale`, `text-rendering: optimizeLegibility`, `font-optical-sizing: auto`.

## 2. Color Tokens
- **Light Mode:**
  - Canvas `#FCFBFA`, subtle surface `#F5F3F0`, elevated card `#FFFFFF`
  - Ink `#221F1D`, muted `#6B6560`, hairline `rgba(34, 31, 29, 0.08)`
  - Single primary CTA coral `#FF5924` (white label)
  - Hero mesh halo: apricot `#FFC48A`, peach `#FF9E7D`, blush pink `#F7B2D9`, lavender `#C9B8FF` around `#FCFBFA` core
- **Dark Mode:**
  - Canvas `#111014`, subtle surface `#18161C`, elevated card `#1E1C24`
  - Ink `#F3EFEA`, muted `#A19A96`, hairline `rgba(243, 239, 234, 0.09)`
  - Single primary CTA softened coral `#FF6E40` (`#111014` ink, 6.82:1 contrast)
  - Hero mesh halo: muted translucent peach/rose/plum glows into `#111014`

## 3. Shapes & Badges
- **Buttons, filters, tabs, search bars, badges:** `rounded-full`.
- **Cards, modals, floating sheets:** `rounded-2xl` (`16px`–`20px`) to `rounded-3xl` (`24px`) with diffuse elevation shadow.
- **Inputs & selects:** `rounded-xl` (`12px`).
- **Pastel outlined pill badges:** soft amber (`PYQs`), dusty rose (`Mid-Sem`), soft violet (`End-Sem`), sky/teal (`Playlists` / `Quiz`), warm peach (`Notes` / `Verified`), neutral warm gray (`Course code`). Zero circular status dots or pulsing live dots.
