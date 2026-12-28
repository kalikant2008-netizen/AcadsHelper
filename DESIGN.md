# AcadsHelper — Design System (DESIGN.md)

> Crisp, natural, high-trust academic archive inspired by ExamGOAL and clean editorial typography. Pure white paper, near-black ink, hairline gray borders, confident `Plus Jakarta Sans` headings, and restrained royal blue + warm orange accents.

## 1. Visual Direction & Theme
- **Mode:** Light mode only (pure white `#ffffff` canvas with sparse `#f8fafc` secondary surfaces).
- **Aesthetic:** Utility-first academic archive — calm, direct, legible, zero AI-template ornament.
- **Rules:**
  - NO `Geist Mono` or `font-mono` anywhere in UI chrome.
  - NO `uppercase tracking-wider` micro-labels for tabs, headers, course codes, or metadata.
  - NO thin (`300`) headings — display headings use `Plus Jakarta Sans` weights `500`, `600`, or `700`.
  - NO beige/taupe paper backgrounds (`#f5f3f1`, `#fdfcfc`).
  - NO `rounded-full` pill buttons, nav links, or filter chips (only tiny `6px` status dots are circular).
  - NO KPI dashboard cards or stat box grids.

## 2. Color Tokens

| Role | Hex | Usage |
| :--- | :--- | :--- |
| Canvas | `#ffffff` | Page background, cards, top nav, modals |
| Surface | `#f8fafc` | Row hover states, PDF metadata sidebar, subtle callouts |
| Hero Wash | `linear-gradient(180deg, #eff6ff 0%, #f8fbff 220px, #ffffff 420px)` | Home hero band ONLY |
| Border | `#e5e7eb` | Hairline dividers, card borders, nav bottom border |
| Border Strong | `#d1d5db` | Form inputs, secondary outline buttons |
| Primary Text | `#111827` | Headings, active nav links, primary row titles |
| Body Text | `#4b5563` | Subtitles, descriptions, nav links |
| Muted Text | `#6b7280` | Course codes, credits, counts, timestamps |
| Brand Primary | `#2563eb` | Primary CTAs, active tabs, focus rings, Mid-Sem dot, "Acads" wordmark |
| Brand Hover | `#1d4ed8` | Primary button hover, active filter text |
| Brand Soft | `#eff6ff` | Active filter button fill, subtle highlight |
| Wordmark Warm | `#ea580c` | ONLY the "Helper" half of the `AcadsHelper` wordmark |
| Success | `#16a34a` | Verified playbook dot, submission confirmation |
| Warning | `#d97706` | Pending review status dot |
| Danger | `#dc2626` | End-Sem subtle dot, form validation errors |

## 3. Typography (`next/font/google`)
1. **Headings:** `Plus Jakarta Sans` (`--font-display`) — weights `500`, `600`, `700`.
2. **Body & UI:** `Inter` (`--font-sans`) — weights `400`, `500`, `600`.

## 4. Shapes & Elevation
- Buttons, inputs, selects, filter buttons: `rounded-lg` (`8px`).
- Cards, PDF preview frame, metadata sidebar, modals: `rounded-xl` (`12px`) with `1px solid #e5e7eb`.
- Flat by default; subtle popover shadow only on floating search dropdown and modals.
- Tiny `6px` circular status dots only (`rounded-full`).

## 5. Core Components
- **Top Nav (`h-16`):** Pure white sticky bar, `Acads` (`#2563eb`) + `Helper` (`#ea580c`) bold wordmark, plain text links (`Courses`, `PYQs`, `Playbooks`) with subtle bottom indicator on active link, compact `rounded-lg` search trigger (`⌘K`), solid `#2563eb` `Submit PYQ` button (`rounded-lg`).
- **Home Hero:** Soft blue atmospheric wash, bold `Plus Jakarta Sans` headline (`Every past paper, before exam night.`), concise human subtitle, clean inline search bar, `Browse Sem X CSE →` solid blue button + `All PYQs` outlined button.
- **Lists & Tables:** Open hairline-separated rows (`border-b border-[#e5e7eb]`, `hover:bg-[#f8fafc]`) for courses, PYQ papers, and chapter playlists.
- **Playbooks:** Clean white `rounded-xl` cards (`border border-[#e5e7eb]`) with verified `#16a34a` dot, optional professor name, concise bulleted tips, and royal-blue `Open Notes PDF` button.
- **PDF Viewer (`/pyqs/[id]`):** Left `1px solid #e5e7eb` PDF frame + right `#f8fafc` metadata sidebar with royal-blue `Download PDF` button, related papers, and subtle report action.
