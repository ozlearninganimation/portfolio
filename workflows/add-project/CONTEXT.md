# add-project — Add or update a portfolio project

One job: turn raw video(s) and YouTube embed URL(s) into a verified bilingual portfolio project with cover image, 30fps preview clip, catalog entry, and working `/project/<id>` route.

## Inputs
- Working (this run): raw `.mp4` source file(s) in `videos/` plus YouTube embed URL(s) (`https://www.youtube.com/embed/<VIDEO_ID>`) and metadata (`year`, `category`, `client`, `featured`) from the user.
- Reference (every run): `../../CONTEXT.md`, `../../src/data/projects.json`, `../../src/i18n/translations.js`.

Do NOT load `_archive/`, unrelated UI components, or binary video files into context.

## Process
1. **Confirm inputs first.** Verify the raw `.mp4` exists in `videos/` and you have the YouTube embed URL(s). If either is missing, stop and ask the user.
2. **Choose next asset prefix & URL slug.**
   - Inspect `public/images/projects/` and `public/previews/` for the next two-digit prefix `NN-` (currently through `13-`).
   - Pick a clean lowercase kebab-case `id` (this becomes the shareable URL `/project/<id>`).
3. **Generate web media with `ffmpeg` from the repo root:**
   - **Cover (`1920×1080` JPG):** extract a sharp, representative keyframe → `public/images/projects/NN-slug.jpg`.
   - **Hover preview (`30fps` silent H.264 MP4):** cut a short highlight clip (`-an -r 30 -c:v libx264 -pix_fmt yuv420p -movflags +faststart`, light target size) → `public/previews/NN-slug.mp4`.
   - **Optional external screenshots (when requested):** export 5–10 Full-HD frames (or 3–4 per video for a multi-video series) into `F:\portfolio-screenshots\NN_Project-Name\` (outside git).
4. **Update `src/data/projects.json`:**
   - Insert the new entry in reverse-chronological order (newest `year` first).
   - Required fields: `id`, `title`, `titleEn`, `category` (must match an existing category handled in `src/i18n/translations.js`: `"Motion Graphics"`, `"2D Animation"`, or `"Video Editing"`), `hoverPreview`, `previewVideo`, `videoUrl`, `description`, `descriptionEn`, `client`, `clientEn`, `role`, `tools`, `featured`, `year`.
   - For multi-video projects, also add a `videos` array of `{ title, titleEn, videoUrl }` entries (first item matching `videoUrl`).
   - If toggling `featured: true` and replacing another Showcase item, set the replaced project's `featured` to `false` so Showcase stays balanced (6 items).
5. **If disabling an existing project:** remove its entry from `src/data/projects.json`. Only keep its cover/preview in `public/` if the user wants a backup, and record them under `Leftover` in `../../CONTEXT.md`.

## Outputs
- Cover image → `public/images/projects/`
- Hover preview clip → `public/previews/`
- Updated bilingual catalog → `src/data/projects.json`
- Optional standalone frames → `F:\portfolio-screenshots\` (outside repo)

## Check
1. Run `npm.cmd run build` from the repo root — must exit `0` with no errors.
2. Run `python -I _tools/links.py` if any ICM `.md` file changed — must report `0 broken`.
3. Preview with `npx.cmd vite preview --host 127.0.0.1` and confirm:
   - Card renders with cover & 30fps preview (and appears in Selected Showcase if `featured: true`).
   - `VI / EN` switch updates title, description, and client cleanly.
   - Direct link `/project/<id>` opens the modal, YouTube embed plays, Copy Link copies `/project/<id>`, and clicking outside returns to `/`.
4. Show preview/summary to the user and wait for explicit approval before `git commit` or `git push`.
