---
trigger: always_on
---

# AcadsHelper UI Rules

Follow `DESIGN.md` strictly on every component and page:

- **Palette:** Pure white (`#ffffff`) canvas, `#f8fafc` subtle secondary surface, `#e5e7eb` hairline dividers, `#111827` primary ink, `#4b5563` body text, `#6b7280` muted metadata.
- **Brand accents:** `#2563eb` primary accent (`#1d4ed8` hover, `#eff6ff` soft tint). `#ea580c` ONLY on the "Helper" half of the `AcadsHelper` wordmark.
- **Hero wash:** Soft blue gradient `linear-gradient(180deg, #eff6ff 0%, #f8fbff 220px, #ffffff 420px)` ONLY on the Home hero band.
- **Typography:** `Plus Jakarta Sans` (`font-display`, weights `500`/`600`/`700`) for headings; `Inter` (`font-sans`, weights `400`/`500`/`600`) for body/UI. Never use `font-light` (`300`) headings, `Geist Mono`, `font-mono`, or `uppercase tracking-wider` micro-labels.
- **Shapes:** `rounded-lg` (`8px`) for buttons, inputs, selects, and filter buttons; `rounded-xl` (`12px`) for cards and modals. Never use `rounded-full` pill buttons/nav links/filters (only tiny `6px` status dots).
- **Layout:** No KPI dashboard stat cards. Prefer clean, open hairline-separated rows (`border-b border-[#e5e7eb]`, `hover:bg-[#f8fafc]`) and plain human copy.
- **Backend rule:** Never alter `lib/supabase.ts`, `lib/archive-service.ts`, `types/archive.ts`, or `app/api/health/route.ts` for visual changes.
