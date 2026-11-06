# Unmasked — Anurag Tiwari portfolio

A scroll-driven, cinematic poster site: black-and-red smoke, a slow push-in on your portrait, a fly-down between chapters, a 3D skill drum, stacking mission cards, spinning seals and a credits roll.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 🎬

## Where everything lives

- **`lib/data.ts`** — the single source of truth: profile, contact, skills, projects, education, experience, awards. Edit here to change any copy.
- **`public/photos/`**
  - `stage-hero.webp` / `stage-about.webp` — the two background-removed, graded portraits drawn by the stage canvas.
  - `m1.webp` / `m2.webp` — project-card media.
  - `j1.webp` … `j6.webp` — journey-panel media.
  - `pro-1.jpg` … `pro-4.jpg` — the raw source photographs.
  - `og.jpg` — social preview image.
- **`public/resume.pdf`** — the résumé linked from the About and Finale sections.
- **`components/stage/CharacterStage.tsx`** — the fixed canvas that stages the portrait (Ken Burns push-in, fly-down cross-fade, landing shockwave, cursor parallax).
- **`components/sections/*`** — Billboard, About, Arsenal, Missions, Honors, Journey, Finale.

## Swap the portrait

1. Drop a tall portrait photo into `public/photos/` (roughly 3:5, subject centred).
2. Run `python scripts/make-images.py` to rebuild the graded cutouts and card images. It needs **Pillow, numpy and opencv-python-headless**; the script removes the photo background with seeded GrabCut and exports transparent WebP.

## Put it online

Push to GitHub and import on [Vercel](https://vercel.com) — no config needed.

<sub>Built with Next.js, Framer Motion, Lenis, a Canvas 2D stage and a little WebGL.</sub>
