# Unmasked — Anurag Tiwari portfolio

A scroll-driven, cinematic poster site: black-and-red smoke, a slow push-in on your portrait, a fly-down between chapters, a 3D skill drum, stacking project cards and spinning award seals.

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

Push to GitHub and import the repo on [Vercel](https://vercel.com) — Next.js is detected automatically, no config needed.

### Deploy hook (optional)

The Vercel ↔ GitHub integration already deploys every push. If you also want an explicit hook:

1. Vercel → **Settings → Git → Deploy Hooks** → create one for `main`, copy the URL.
2. GitHub → **Settings → Secrets and variables → Actions** → **New repository secret**
   - **Name:** `VERCEL_DEPLOY_HOOK`
   - **Value:** the URL from step 1
3. Done — [.github/workflows/deploy.yml](.github/workflows/deploy.yml) POSTs to it on every push to `main`/`master`, and can also be run manually from the **Actions** tab.

Want a different secret name? Change the one `${{ secrets.VERCEL_DEPLOY_HOOK }}` reference in [deploy.yml](.github/workflows/deploy.yml) to match.

> If Vercel's GitHub integration is enabled, the hook is redundant and causes a **second** deployment per push. Pick one, not both.

<sub>Built with Next.js, Framer Motion, Lenis, a Canvas 2D stage and a little WebGL.</sub>
