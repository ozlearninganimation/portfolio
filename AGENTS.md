# Portfolio Project (Trần Lê Cương)

Bilingual (`VI / EN`) React + Vite Motion Graphics & 2D Animation portfolio website deployed from GitHub `origin/main` to Vercel.

## Where things live

| Folder / File | What it holds |
|---|---|
| [CONTEXT.md](CONTEXT.md) | System map: live vs. leftover files, change-impact rules, external consumers |
| `src/` | Live React 18 app, GSAP animations, `VI / EN` i18n, `projects.json`, `profile.json` |
| `public/` | Static web assets: project covers, 30fps hover previews, `favicon.svg`, `_redirects` |
| `workflows/` | Repeatable task contracts (starting with [add-project](workflows/add-project/CONTEXT.md)) |
| [_tools/links.py](_tools/links.py) | Automated validator for every ICM markdown link and input path |
| `_archive/` | Superseded August 2026 setup guides & initial design specs (do not edit or treat as live) |
| `videos/` | Gitignored local raw `.mp4` sources and `Profile_ENG.pdf` |

## Route by task

| If you need to | Go to | Then verify with |
|---|---|---|
| Understand architecture or check what else moves when editing a file | [CONTEXT.md](CONTEXT.md) | — |
| Add, update, reorder, or disable a portfolio project | [add-project](workflows/add-project/CONTEXT.md) | `npm.cmd run build` + `/project/<id>` check |
| Edit bio, skills, email, or social links | [profile.json](src/data/profile.json) and [translations.js](src/i18n/translations.js) | `npm.cmd run build` + `VI / EN` toggle check |
| Check ICM links and workflow inputs | [_tools/links.py](_tools/links.py) | `python -I _tools/links.py` (expect `0 broken`) |

## Non-negotiable rules

1. Keep Vite's layout (`index.html`, `src/`, `public/`, `vite.config.js`, `vercel.json`) in place — never relocate live app files into ICM folders.
2. On this Windows PowerShell 5.1 host, always use `npm.cmd` / `npx.cmd` (ExecutionPolicy blocks `npm.ps1`) and `;` instead of `&&`.
3. Never gate interactive pointer animations behind `prefers-reduced-motion` early returns (this Windows host reports `reduce` globally).
4. Never `git push` or delete/move user assets without explicit confirmation.
