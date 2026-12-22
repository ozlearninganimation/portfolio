# Portfolio Project — System Map

One-line flow: raw videos (`videos/`) + YouTube embeds → web assets (`public/`) + bilingual catalog (`src/data/projects.json`) → React/Vite build → GitHub `origin/main` → Vercel auto-deploy.

Entry point: [AGENTS.md](AGENTS.md). Repeatable project pipeline: [workflows/add-project/CONTEXT.md](workflows/add-project/CONTEXT.md).

## 1. Live vs. Leftover Inventory

### Live (production source of truth)
- **Root config & deploy**: [package.json](package.json), [vite.config.js](vite.config.js), [index.html](index.html), [vercel.json](vercel.json), [.gitignore](.gitignore)
- **Routing & state**: [src/main.jsx](src/main.jsx), [src/App.jsx](src/App.jsx) (handles `/project/:slug` & legacy `?project=<id>` sync, dynamic `document.title`, modal state)
- **Data**: [src/data/projects.json](src/data/projects.json) (12 active projects, 6 `featured`), [src/data/profile.json](src/data/profile.json)
- **Bilingual (`VI / EN`)**: [src/i18n/LanguageContext.jsx](src/i18n/LanguageContext.jsx), [src/i18n/translations.js](src/i18n/translations.js)
- **Styling & sections**: [src/index.css](src/index.css) (Electric Cobalt `#1447E6` light editorial theme; Vietnamese-native fonts `Bricolage Grotesque`, `Newsreader`, `Be Vietnam Pro`), plus components in `src/components/`:
  - [Header.jsx](src/components/Header.jsx) / [Header.css](src/components/Header.css) & [LanguageSwitch.jsx](src/components/LanguageSwitch.jsx) / [LanguageSwitch.css](src/components/LanguageSwitch.css)
  - [Hero.jsx](src/components/Hero.jsx) / [Hero.css](src/components/Hero.css) (GPU Dual-Canvas ink-bleed Black↔Cobalt effect)
  - [HorizontalCarousel.jsx](src/components/HorizontalCarousel.jsx) / [HorizontalCarousel.css](src/components/HorizontalCarousel.css) (infinite-loop Selected Showcase with 3D drag tilt & Odometer)
  - [PortfolioGrid.jsx](src/components/PortfolioGrid.jsx) / [PortfolioGrid.css](src/components/PortfolioGrid.css) & [ProjectCard.jsx](src/components/ProjectCard.jsx)
  - [ProjectModal.jsx](src/components/ProjectModal.jsx) / [ProjectModal.css](src/components/ProjectModal.css) (video player, multi-video switcher, Copy Link button)
  - [AboutSection.jsx](src/components/AboutSection.jsx), [ContactSection.jsx](src/components/ContactSection.jsx), [Footer.jsx](src/components/Footer.jsx), [Sections.css](src/components/Sections.css)
  - [CustomCursor.jsx](src/components/CustomCursor.jsx) / [CustomCursor.css](src/components/CustomCursor.css) (trailing dashed `"XEM DỰ ÁN"` / `"VIEW PROJECT"` tag)
- **Static assets (`public/`)**: [favicon.svg](public/favicon.svg), [_redirects](public/_redirects), 12 active cover `.jpg` files in `public/images/projects/`, 12 active 30fps `.mp4` clips in `public/previews/`.

### Leftover (kept intentionally as backup, not rendered)
- `public/images/projects/06-2vet-explainer-motion.jpg` and `public/previews/06-2vet-explainer-motion.mp4` — retained in case the disabled `2Vet` project is re-enabled later.

### Archived (historical only — do not edit or reference as current spec)
- `_archive/2026-08-initial-setup/` — August 2026 setup guide (`generate_docx.js`, `Huong_Dan_Cai_Dat_Website_Portfolio.*`) and initial design plan/spec (`docs/superpowers/`), superseded by the December 2026 Cobalt/i18n/routing redesign.

### External & Untracked
- `videos/` — gitignored raw `.mp4` sources (`2D Animation/`, `Editting/`, `Motion Graphic/`) + `Profile_ENG.pdf`.
- `F:\portfolio-screenshots\` — standalone Full-HD frame exports organized by project outside this repository.
- YouTube playlist (`PL1U8PQfCJVMCFaHsC7txDBeCIOvHmDyXz`) — hosts full playback videos embedded in `projects.json`.
- GitHub `origin/main` → Vercel — automatic production deployment on push.

## 2. Change-Impact Map

| If you change | Also check / update |
|---|---|
| [src/data/projects.json](src/data/projects.json) | Unique `id` (drives `/project/:slug`), `title`/`titleEn`, `description`/`descriptionEn`, `client`/`clientEn`, matching `category` key in [src/i18n/translations.js](src/i18n/translations.js), files in `public/images/projects/` and `public/previews/`, `featured` flag (6 projects in Showcase), reverse-chronological ordering |
| [src/data/profile.json](src/data/profile.json) | Symmetrical copy in [src/i18n/translations.js](src/i18n/translations.js), contact email (`ozlearninganimation@gmail.com`), LinkedIn/Behance links in [ContactSection.jsx](src/components/ContactSection.jsx) |
| [src/components/Hero.jsx](src/components/Hero.jsx) / [Hero.css](src/components/Hero.css) | Preserve GPU-blurred wash + throttled mask Dual-Canvas (`70` drops, `2.5–3.25s` fade), boundary from top of viewport behind Header to divider above Expertise, and interactive behavior without `prefers-reduced-motion` early return |
| [src/components/HorizontalCarousel.jsx](src/components/HorizontalCarousel.jsx) | Preserve infinite loop, center-only preview playback, 3D drag tilt, and zero horizontal overflow on mobile (`360×800`, `390×844`) |
| [src/App.jsx](src/App.jsx) URL routing | Keep [vercel.json](vercel.json) and [public/_redirects](public/_redirects) SPA rewrites aligned so refreshing `/project/:slug` never returns 404 |
| Any ICM `.md` file | Run `python -I _tools/links.py` to confirm `0 broken` |

## 3. Local Environment & Verification

- **Shell**: Windows PowerShell 5.1 — use `npm.cmd`, `npx.cmd`, and `;` (never `&&`).
- **Tools installed**: `node`, `python`, `ffmpeg`, `ffprobe`, Microsoft Edge.
- **Local preview**: `npx.cmd vite preview --host 127.0.0.1` (explicit IPv4 bind avoids `localhost` IPv6 mismatch).
- **Pre-deploy checks**:
  1. `npm.cmd run build` (must exit `0`)
  2. `python -I _tools/links.py` (must report `0 broken`)
