<p align="center">
  <img src="public/banner.svg" alt="Anurag Tiwari Portfolio Banner" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/Anuragtiwari-agt">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=16&duration=2500&pause=1200&color=E50914&center=true&vCenter=true&width=650&lines=Software+Engineer+%C2%B7+Cyber+Security+Specialist;TryHackMe+Global+Top+1%25+%C2%B7+CAP+%26+CNSP+Certified;OutSystems+%C2%B7+Enterprise+Workflows+%C2%B7+Secure+SDLC;Next.js+14+%C2%B7+Three.js+%C2%B7+Canvas+2D+Cinematic+Staging" alt="Typing SVG" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/Anuragtiwari-agt/Portfolio"><img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.6-black?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" /></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" /></a>
  <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer_Motion-11-black?style=for-the-badge&logo=framer&logoColor=FF0055" alt="Framer Motion" /></a>
  <a href="https://github.com/Anuragtiwari-agt/Portfolio"><img src="https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" /></a>
</p>

<img src="public/divider.svg" width="100%" />

## 🎬 Live Walkthrough Preview

<p align="center">
  <img src="public/demo.gif" alt="Portfolio Live Preview" width="100%" style="border-radius: 10px; border: 1px solid rgba(229, 9, 20, 0.4); box-shadow: 0 0 25px rgba(229, 9, 20, 0.2);" />
</p>

> **A high-production, anime/manga-inspired developer portfolio and interactive poster site.**  
> Built with Next.js 14, Framer Motion, Lenis smooth physics, and a hardware-accelerated Canvas 2D / Three.js character staging engine.

<img src="public/divider.svg" width="100%" />

## ⚡ Key Highlights & Features

- 🎭 **Fixed 2D/WebGL Character Stage**: Custom Canvas 2D engine featuring Ken Burns camera push-in, cursor parallax, and shockwave landing effects that stay pinned while text floats.
- 🎯 **Targeted Persona Switcher**: Tailored hero content for **Recruiters**, **Developers**, **Security Teams**, and **Casual Browsers**.
- 🥁 **3D Interactive Arsenal Drum**: Cylindrical skill scene built with Three.js / React Three Fiber for categorized technical proficiencies.
- 🗂️ **Stacking Mission Cards**: Project showcase highlighting network security reconnaissance and computer vision systems.
- 🏅 **Spinning Seal Honors**: Dynamic SVG circular awards for TryHackMe (Global Top 1%) and certifications (CAP, CNSP).
- 📜 **Dedicated Pinned Timelines**:
  - **Chapter VI · Experience**: Horizontal timeline tracking career missions and roles with present position first (Adrosonic, NullClass).
  - **Chapter VII · Education**: Matching horizontal timeline tracking academic degrees and schooling in reverse chronological order (MCA, BCA, 12th, 10th).
- 🌌 **Zero-Distraction Edge-to-Edge Theme**: Custom hidden scrollbars across all modern browsers paired with Lenis momentum scroll.
- 🤝 **Single-Line Finale**: High-impact "LET'S WORK TOGETHER" contact terminal with direct mail dispatch.

<img src="public/divider.svg" width="100%" />

## 🛠️ Architecture & Tech Stack

| Layer | Technologies | Role in Application |
| :--- | :--- | :--- |
| **Framework** | Next.js 14.2 (App Router), React 18 | SSR/SSG orchestration, layout routing, metadata |
| **Language** | TypeScript 5.6 | Strict end-to-end typing across components, models, and data stores |
| **Animation & Physics** | Framer Motion 11, Lenis 1.1 | Spring physics, letterbox reveal, smooth momentum scroll |
| **Graphics & 3D** | HTML5 Canvas 2D, Three.js, R3F | Hardware-accelerated character staging and 3D skill drum |
| **Styling** | Vanilla CSS, CSS Variables | Cyberpunk/manga palette (Crimson `#e50914`, deep black `#000`) |
| **Typography** | `@fontsource/*` (Bebas Neue, JetBrains Mono, Inter) | High-contrast editorial poster headlines and crisp mono badges |
| **Image Pipeline** | Python 3, OpenCV (GrabCut), Pillow | Automated background removal and transparent WebP cutout generator |

<img src="public/divider.svg" width="100%" />

## 📂 Project Structure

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
│       ├── TopNav.tsx          # Sticky navigation with chapter indicators & social buttons
│       └── SmoothScroll.tsx    # Lenis smooth-scroll binding
├── lib/
│   ├── data.ts                 # Single source of truth for all content and copy
│   ├── frames.ts               # Asynchronous asset loader and progress tracker
│   ├── store.ts                # Mutable render-loop store (bypasses React re-renders)
│   └── useScroll.ts            # Pinned & in-view scroll measurement hooks
├── public/
│   ├── banner.svg              # Animated cyberpunk header banner
│   ├── divider.svg             # Animated laser pulse divider
│   ├── demo.gif                # Animated live portfolio walkthrough
│   ├── logo@2x.png             # White & red stylized brand logo
│   ├── photos/                 # Graded cutouts, project cards, and journey stills
│   └── resume.pdf              # Downloadable curriculum vitae
└── scripts/
    └── make-images.py          # OpenCV GrabCut image segmentation pipeline
```

<img src="public/divider.svg" width="100%" />

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/Anuragtiwari-agt/Portfolio.git
cd Portfolio
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test

```bash
npm run build
npm run start
```

<img src="public/divider.svg" width="100%" />

## ⚙️ Customization

<details>
<summary><b>Updating Content & Copy (Click to expand)</b></summary>
<br />
All portfolio information is centralized in <b><a href="lib/data.ts">lib/data.ts</a></b>:

- **`PROFILE`**: Name, email, phone, location, role summary, and links.
- **`EXPERIENCE_SEASONS`**: Work history, company names, dates, descriptions, and stills.
- **`EDUCATION_SEASONS`**: Educational degrees, institutions, CGPA/percentages, and years.
- **`SKILL_GENRES` & `TOP10`**: Categorized technical skills, tools, and platforms.
- **`EPISODES`**: Featured project highlights, repositories, and technical tags.
- **`AWARDS` & `CERTS`**: Industry certifications (CAP, CNSP) and rankings.
</details>

<details>
<summary><b>Automated Portrait Generation Pipeline (Click to expand)</b></summary>
<br />
To update character portraits:

1. Drop a portrait photo into `public/photos/` (~3:5 aspect ratio).
2. Run the automated GrabCut script:
   ```bash
   pip install pillow numpy opencv-python-headless
   python scripts/make-images.py
   ```
3. The script extracts the subject with seeded GrabCut, balances contrast, applies Netflix-red toning, and exports optimized transparent WebP cutouts.
</details>

<img src="public/divider.svg" width="100%" />

## 👨‍💻 Author & Connect

<p align="center">
  <b>Anurag Tiwari</b><br />
  <i>Software Engineer · Cyber Security Specialist</i>
</p>

<p align="center">
  <a href="https://github.com/Anuragtiwari-agt"><img src="https://img.shields.io/badge/GitHub-Anuragtiwari--agt-black?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/anurag-tiwari-99064324b"><img src="https://img.shields.io/badge/LinkedIn-Anurag_Tiwari-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="mailto:tiwarianurag48048@gmail.com"><img src="https://img.shields.io/badge/Email-Contact_Me-E50914?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p align="center">
  <sub>Released under the <a href="LICENSE">MIT License</a>. Built with Next.js, Framer Motion, Lenis, and WebGL.</sub>
</p>
