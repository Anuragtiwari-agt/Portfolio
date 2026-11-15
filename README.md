# ⚡ UNMASKED — Anurag Tiwari Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.169-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-FF0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

> **A cinematic, scroll-driven poster site and interactive developer portfolio.**  
> Blending an intense black-and-red manga aesthetic with smooth physics, an HTML5 Canvas character stage, interactive 3D skill drums, and horizontal timeline tracks.

---

## 🎬 Project Highlights

- **Cinematic Letterbox Open**: Energy charge line and letterbox split reveal with dynamic frame preloading.
- **Fixed 2D/WebGL Character Stage**: Custom Canvas 2D engine featuring Ken Burns camera push-in, cursor parallax, and shockwave landing effects that stay pinned while text floats.
- **Dynamic Audience Switcher**: Tailored hero content for **Recruiters**, **Developers**, **Security Teams**, and **Casual Browsers**.
- **3D Skill Drum**: Interactive cylindrical carousel built with Three.js / React Three Fiber for categorized technical proficiencies.
- **Stacking Mission Cards**: Project showcase highlighting network security reconnaissance and computer vision systems.
- **Spinning Seal Honors**: Dynamic SVG circular awards for TryHackMe (Top 1%) and industry certifications (CAP, CNSP).
- **Dedicated Horizontal Timelines**:
  - **Chapter VI · Experience**: Pinned horizontal timeline with dynamic laser blade line tracking professional roles (Adrosonic, NullClass) in reverse chronological order.
  - **Chapter VII · Education**: Matching horizontal timeline showcasing academic degrees and milestones (MCA, BCA, 12th, 10th).
- **Edge-to-Edge Cyber Aesthetic**: Hidden native scrollbars across all modern browsers paired with Lenis smooth momentum scrolling.
- **Single-Line Finale**: High-impact "LET'S WORK TOGETHER" contact terminal with instant mail dispatch.

---

## 🛠️ Tech Stack & Architecture

| Category | Technologies | Description |
| :--- | :--- | :--- |
| **Framework** | Next.js 14.2 (App Router), React 18 | High-performance React framework with server-side optimizations |
| **Language** | TypeScript 5.6 | Strict end-to-end typing across components, models, and data stores |
| **Motion & Scroll** | Lenis 1.1, Framer Motion 11 | Silky smooth momentum scroll and spring-based kinetic transitions |
| **Graphics & 3D** | HTML5 Canvas 2D, Three.js, R3F | Hardware-accelerated canvas staging, parallax, and 3D skill scene |
| **Styling** | Vanilla CSS, CSS Variables | Cyberpunk/manga palette (Netflix red `#e50914`, deep black `#000`) |
| **Typography** | `@fontsource/*` (Bebas Neue, JetBrains Mono, Inter) | High-contrast editorial poster headlines and crisp mono code badges |
| **Image Pipeline** | Python 3, OpenCV (GrabCut), Pillow | Automated background removal and transparent WebP cutout generator |

---

## 📂 Repository Structure

```
anime-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow for deployment hooks
├── app/
│   ├── globals.css             # Cyberpunk theme, animations, and hidden scrollbars
│   ├── layout.tsx              # Metadata, OpenGraph cards, and web font loaders
│   └── page.tsx                # Master page orchestrator
├── components/
│   ├── sections/
│   │   ├── Billboard.tsx       # Chapter I: Hero poster, persona switchers, subtitle tickers
│   │   ├── About.tsx           # Chapter II: Bio narrative & transition flight
│   │   ├── Arsenal.tsx         # Chapter III: 3D interactive skill drum & category cards
│   │   ├── Missions.tsx        # Chapter IV: Stacking project showcase cards
│   │   ├── Honors.tsx          # Chapter V: Rotating award seals & certification marquee
│   │   ├── Experience.tsx      # Chapter VI: Horizontal pinned timeline of career roles
│   │   ├── Education.tsx       # Chapter VII: Horizontal pinned timeline of academic degrees
│   │   └── Finale.tsx          # Chapter VIII: Single-line CTA & interactive contact terminal
│   ├── stage/
│   │   ├── CharacterStage.tsx  # Canvas 2D stage with Ken Burns push-in & cursor parallax
│   │   └── Backdrop.tsx        # Atmospheric red smoke, vignette, and ambient particles
│   └── ui/
│       ├── Intro.tsx           # Cinematic letterbox charging animation
│       ├── Cursor.tsx          # Custom anime reticle/crosshair mouse pointer
│       ├── TopNav.tsx          # Sticky navigation with chapter indicators & scroll progress
│       └── SmoothScroll.tsx    # Lenis smooth-scroll binding
├── lib/
│   ├── data.ts                 # Single source of truth for all content and copy
│   ├── frames.ts               # Asynchronous asset loader and progress tracker
│   ├── store.ts                # Mutable render-loop store (bypasses React re-renders)
│   └── useScroll.ts            # Pinned & in-view scroll measurement hooks
├── public/
│   ├── photos/                 # Graded cutouts, project cards, and journey stills
│   ├── fonts/                  # Custom display web fonts
│   └── resume.pdf              # Downloadable curriculum vitae
└── scripts/
    └── make-images.py          # OpenCV GrabCut image segmentation pipeline
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.17+` or `v20+`
- **npm** or **pnpm** / **yarn**

### 1. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/anuragtiwari48048-cmd/Portfolio.git
cd Portfolio
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to experience the site.

### 3. Production Build

```bash
npm run build
npm run start
```

---

## ⚙️ Customization & Updating Content

### Changing Copy, Skills, or Experience

All profile information is consolidated in **[`lib/data.ts`](lib/data.ts)**:

- **`PROFILE`**: Name, email, phone, location, role summary, and résumé path.
- **`EXPERIENCE_SEASONS`**: Work history, company names, dates, descriptions, and stills.
- **`EDUCATION_SEASONS`**: Educational degrees, institutions, CGPA/percentages, and years.
- **`SKILL_GENRES` & `TOP10`**: Categorized technical skills, tools, and platforms.
- **`EPISODES`**: Featured project highlights, repositories, and technical tags.
- **`AWARDS` & `CERTS`**: Industry certifications (CAP, CNSP) and rankings.

### Swapping Character Portraits

1. Place your raw portrait photograph in `public/photos/` (recommended aspect ratio ~3:5).
2. Run the automated GrabCut script:
   ```bash
   pip install pillow numpy opencv-python-headless
   python scripts/make-images.py
   ```
3. The script extracts the subject, balances contrast, applies Netflix red toning, and exports optimized transparent WebP cutouts (`stage-hero.webp` and `stage-about.webp`).

---

## 🌐 Deployment to Vercel

The portfolio is fully optimized for one-click deployment on [Vercel](https://vercel.com):

1. Push your repository to GitHub:
   ```bash
   git push origin main
   ```
2. Log into **Vercel** and select **Import Project** → choose your `Portfolio` repository.
3. Next.js 14 will be detected automatically. Click **Deploy**.
4. *(Optional)* A custom deploy webhook is pre-configured in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that skips cleanly when not in use and triggers if `VERCEL_DEPLOY_HOOK` is supplied.

---

## 👨‍💻 Author

**Anurag Tiwari**  
*Software Engineer · Cyber Security Specialist*  
- **Email**: [tiwarianurag48048@gmail.com](mailto:tiwarianurag48048@gmail.com)  
- **GitHub**: [@anuragtiwari48048-cmd](https://github.com/anuragtiwari48048-cmd)  
- **Location**: Jharkhand / Pune, India

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
