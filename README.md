# Personal Website

A simple, plain, single-page CV website for **Kaitai Zhang**, built with **Vue 3 + Vite** (TypeScript, `<script setup>` SFCs). Text only: no webfonts, no animations, no theme toggle, no images — system fonts, standard links, and a single column. It follows the system light/dark preference automatically, and is available in **English and 中文**.

## Quick start

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check, then build static files into dist/
npm run preview    # serve the production build locally
npm run type-check # vue-tsc only
```

## Languages

- On the first visit a small dialog asks for the preferred language (English / 中文) and saves it to `localStorage` under the key **`locale`**. Until a choice is saved, the page is shown in the language detected from the browser (`navigator.languages`); pressing Esc on the dialog accepts that detected language and saves it.
- The **中文 / English** button in the top bar switches language at any time and updates the saved preference.
- CV content lives in two typed files: **`src/data/cv.en.ts`** (from `main.tex`) and **`src/data/cv.zh.ts`** (from `main_zh.tex`), sharing the interfaces in `src/data/types.ts`. Section `id`s are the same in both, so outline links and section open/closed state survive a language switch.
- Interface strings (Contents, dialog text, aria labels, document title) are in **`src/i18n/index.ts`**. The page `<html lang>` attribute, document title, and a slightly looser line-height for Chinese are applied automatically.
- Each language links its own PDF: `public/cv.pdf` (English) and `public/cv-zh.pdf` (中文).

## Editing the content

All CV text lives in **`src/data/cv.en.ts`** and **`src/data/cv.zh.ts`**, mirroring the CV:

- `profile` — name, tagline, contact links, intro paragraph
- `sections` — Education, Experience, Research Experience, Projects, Publications, Awards and Scholarships, Entrepreneurial Experience, Languages and Skills (also drives the table of contents and its order)
- `skills` — Languages and Skills rows

Each entry has an optional `title`, `outline` (short label for the document outline; defaults to `title`), `subtitle`, `meta` (the right-aligned date), `note`, `links`, `bullets`, and `italic` (used for paper titles). `title` and `bullets` accept inline HTML such as `<strong>` or `<a>`.

Every section is a native `<details>` element, so it is collapsible by default and expands/collapses with a click or keyboard. The **Contents** button in the sticky top bar opens a slide-out sidebar on the left with the full document outline: every section with its entries nested underneath, each item an anchor that jumps straight to that degree, role, project, paper, or award (expanding its section if collapsed). The sidebar is an overlay — the page itself is a single column with a single scrollbar, and scrolling is locked while the sidebar is open, so there are never two scroll areas competing. Esc, the backdrop, the × button, or picking an item closes it; the current section/entry is highlighted in the outline as you scroll.

To update a downloadable CV, replace **`public/cv.pdf`** or **`public/cv-zh.pdf`** with the new PDF. The *Investment Notes* book manuscript is served from **`public/investment-notes.pdf`**.

## Project structure

```text
├── index.html                 # app shell and meta tags
├── public/
│   ├── cv.pdf                 # downloadable CV (English)
│   ├── cv-zh.pdf              # downloadable CV (中文)
│   ├── investment-notes.pdf   # book manuscript linked from the Investment Notes project
│   └── favicon.svg
├── src/
│   ├── main.ts
│   ├── App.vue                # page composition only: nav, dialog, header, sections
│   ├── components/
│   │   ├── SiteNav.vue            # sticky top bar (language + contents) and slide-out sidebar
│   │   ├── LanguageDialog.vue     # first-visit language chooser
│   │   ├── OutlineList.vue        # recursive list of outline links
│   │   ├── ProfileHeader.vue      # name, tagline, links, intro
│   │   ├── CollapsibleSection.vue # <details>/<summary> wrapper with chevron
│   │   ├── CvSection.vue          # list of entries inside a collapsible section
│   │   ├── CvEntry.vue            # one entry: heading, date, subtitle, links, bullets
│   │   └── SkillsSection.vue      # Languages and Skills table
│   ├── composables/useSectionHash.ts # opens the section named by the URL hash
│   ├── composables/useScrollSpy.ts   # tracks the section/entry in view for the outline
│   ├── i18n/index.ts          # locale state, UI strings, browser detection, localStorage
│   ├── utils/outline.ts       # anchor ids and the outline tree
│   ├── data/
│   │   ├── types.ts           # shared content interfaces
│   │   ├── cv.en.ts           # English CV content
│   │   ├── cv.zh.ts           # Chinese CV content
│   │   └── cv.ts              # re-exports
│   └── styles/global.css      # the entire stylesheet
├── vite.config.ts
└── tsconfig.json
```

## Deploying

`npm run build` outputs a plain static folder in `dist/` — host it on GitHub Pages, Cloudflare Pages, Netlify, or Vercel:

- Build command: `npm run build`
- Output directory: `dist`

If you deploy under a subpath (e.g. `username.github.io/repo/`), set `base: "/repo/"` in `vite.config.ts` and change the `CV (PDF)` / `简历 (PDF)` links in `src/data/cv.en.ts` and `src/data/cv.zh.ts` accordingly.
# cv
