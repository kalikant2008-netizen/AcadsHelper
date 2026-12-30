---
trigger: always_on
---

# AcadsHelper UI Rules

Follow `DESIGN.md` strictly on every component and page:

- **Typography:** `Newsreader` (`font-serif` / `font-editorial`, weight `400`, normal + italic, `opsz`) for hero, section headings, and course titles. `Plus Jakarta Sans` (`font-sans`, `400`/`500`/`600`, `tabular-nums`) for body, UI, inputs, and metadata. No rigid monospace walls or cramped all-caps micro-labels.
- **Palette:** Light mode canvas `#FCFBFA`, surface `#F5F3F0`, card `#FFFFFF`, ink `#221F1D`, muted `#6B6560`, hairline `rgba(34,31,29,0.08)`, primary coral `#FF5924`. Dark mode canvas `#111014`, surface `#18161C`, card `#1E1C24`, ink `#F3EFEA`, muted `#A19A96`, coral `#FF6E40` with `#111014` text.
- **Shapes:** `rounded-full` pills for buttons, filter tabs, course tabs, search bars, and pastel outlined category badges; `rounded-2xl`/`rounded-3xl` soft elevated cards and modals; `rounded-xl` form inputs. Zero `0px` square boxes, zero green/red/yellow circular status dots, zero default Tailwind `#2563EB` blue filter outlines.
- **Backend rule:** Never alter `lib/supabase.ts`, `lib/archive-service.ts`, `types/archive.ts`, or `app/api/health/route.ts` for visual changes.
