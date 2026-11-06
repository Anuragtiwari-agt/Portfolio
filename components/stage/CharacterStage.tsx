'use client';

import { useEffect, useRef } from 'react';
import { photos } from '@/lib/frames';
import { clamp, easeInOut, easeOut, lerp, live, seg } from '@/lib/store';

type Place = { cx: number; top: number; h: number; rot: number; alpha: number; scale: number };
type Mode = 'phone' | 'tablet' | 'desktop';

function heroPlace(vw: number, vh: number, mode: Mode): Place {
  // portrait sits on the right (text lives on the left) — head clears the nav, body bleeds off the bottom
  if (mode === 'phone') return { cx: vw / 2, top: vh * 0.1, h: vh * 0.42, rot: 0, alpha: 1, scale: 1 };
  if (mode === 'tablet') return { cx: vw * 0.68, top: vh * 0.075, h: vh * 0.95, rot: 0, alpha: 1, scale: 1 };
  return { cx: vw * 0.655, top: vh * 0.075, h: vh * 1.06, rot: 0, alpha: 1, scale: 1 };
}
function aboutPlace(vw: number, vh: number, mode: Mode): Place {
  // portrait sits on the left (text panel on the right)
  if (mode === 'phone') return { cx: vw / 2, top: vh * 0.09, h: vh * 0.42, rot: 0, alpha: 1, scale: 1 };
  if (mode === 'tablet') return { cx: vw * 0.26, top: vh * 0.075, h: vh * 0.86, rot: 0, alpha: 1, scale: 1 };
  return { cx: vw * 0.24, top: vh * 0.07, h: vh * 0.92, rot: 0, alpha: 1, scale: 1 };
}

/**
 * One fixed full-screen canvas that stages Anurag's portrait like a film still:
 * the hero shot pushes in slowly as you scroll, "flies" down between sections
 * while cross-fading into the second shot, then scrolls away with the About panel.
 */
export default function CharacterStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    let raf = 0;
    let dpr = 1;
    let vw = 0,
      vh = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      cv.width = Math.round(vw * dpr);
      cv.height = Math.round(vh * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = 0,
      my = 0;
    const ghosts: Place[] = [];
    let landed = false;
    let ring = 1; // 0..1 landing shockwave timer
    let ringPos = { x: 0, y: 0 };
    let last = performance.now();

    const progressOf = (id: string, mode: 'pin' | 'between', toId?: string) => {
      const el = document.getElementById(id);
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      if (mode === 'pin') return clamp(-r.top / Math.max(1, r.height - vh));
      // between: from end of `id` pin to top of `toId`
      const to = document.getElementById(toId!)!.getBoundingClientRect();
      const start = r.bottom - vh; // 0 when pin releases
      const span = to.top - start; // distance until next section reaches top
      return clamp(-start / Math.max(1, span));
    };

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const drawImg = (img: HTMLImageElement | null, p: Place) => {
      if (!img || p.alpha <= 0.004) return;
      const ar = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0.6;
      const h = p.h * p.scale;
      const w = h * ar;
      const cy = p.top + h / 2; // grow downward from the pinned head
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.cx * dpr, cy * dpr);
      if (p.rot) ctx.rotate(p.rot);
      ctx.drawImage(img, (-w / 2) * dpr, (-h / 2) * dpr, w * dpr, h * dpr);
      ctx.restore();
    };

    const loop = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const portrait = vh > vw;
      const mode: Mode = vw < 820 || (vw <= 1100 && portrait) ? 'phone' : vw < 1300 ? 'tablet' : 'desktop';

      live.hero = progressOf('billboard', 'pin');
      live.flight = progressOf('billboard', 'between', 'about');
      live.about = progressOf('about', 'pin');
      const aboutEl = document.getElementById('about');
      live.exit = aboutEl ? Math.max(0, -(aboutEl.getBoundingClientRect().bottom - vh)) : 0;

      // cursor parallax on the whole stage (3D lean)
      mx = lerp(mx, live.mouse.x, 1 - Math.pow(0.02, dt));
      my = lerp(my, live.mouse.y, 1 - Math.pow(0.02, dt));
      wrap.current!.style.transform = `perspective(1400px) rotateY(${mx * 5}deg) rotateX(${-my * 3}deg) translate3d(${mx * -18}px, ${my * -10}px, 0)`;

      ctx.clearRect(0, 0, cv.width, cv.height);

      const A = heroPlace(vw, vh, mode);
      const B = aboutPlace(vw, vh, mode);
      let place: Place;

      if (live.flight <= 0 && live.about <= 0) {
        // ---- hero: slow cinematic push-in ----
        const k = seg(live.hero, 0.05, 0.9);
        place = { ...A, top: A.top - vh * 0.012 * k, scale: 1 + 0.075 * k };
        ghosts.length = 0;
        landed = false;
        drawImg(photos.hero, place);
      } else if (live.about <= 0) {
        // ---- the leap down: cross-fade hero shot into the about shot ----
        const t = easeInOut(live.flight);
        const arc = Math.sin(Math.PI * live.flight);
        place = {
          cx: lerp(A.cx, B.cx, t),
          top: lerp(A.top, B.top, t) + arc * vh * (mode === 'phone' ? 0.05 : 0.1),
          h: lerp(A.h, B.h, t) * (1 - arc * 0.16),
          rot: arc * (B.cx < A.cx ? -0.1 : 0.1) * (mode === 'phone' ? 0.5 : 1),
          alpha: 1,
          scale: 1,
        };
        const fade = seg(t, 0.4, 0.95);
        if (arc > 0.05) {
          ghosts.push({ ...place });
          if (ghosts.length > 7) ghosts.shift();
        } else ghosts.length = 0;

        ghosts.forEach((g, i) =>
          drawImg(photos.about, { ...g, alpha: ((i + 1) / ghosts.length) * 0.16 }),
        );
        drawImg(photos.hero, { ...place, alpha: 1 - fade });
        drawImg(photos.about, { ...place, alpha: fade });

        if (live.flight > 0.97 && !landed) {
          landed = true;
          ring = 0;
          ringPos = { x: B.cx, y: vh * 0.9 };
        }
        if (live.flight < 0.9) landed = false;
      } else {
        // ---- about: continues, then scrolls away with the page ----
        const k = seg(live.about, 0.08, 0.85);
        place = { ...B, top: B.top - live.exit, scale: 1 + 0.06 * k };
        ghosts.length = 0;
        drawImg(photos.about, place);
      }

      // landing shockwave
      if (ring < 1) {
        ring = Math.min(1, ring + dt * 1.6);
        const k = easeOut(ring);
        ctx.save();
        ctx.translate(ringPos.x * dpr, ringPos.y * dpr);
        ctx.scale(1, 0.22);
        ctx.beginPath();
        ctx.arc(0, 0, (40 + k * (mode === 'phone' ? 220 : 420)) * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(229, 9, 20, ${(1 - ring) * 0.9})`;
        ctx.lineWidth = (6 - k * 5) * dpr;
        ctx.shadowColor = '#e50914';
        ctx.shadowBlur = 30 * dpr;
        ctx.stroke();
        ctx.restore();
      }

      // hide once the about section is gone
      cv.style.visibility = live.exit > vh * 1.2 ? 'hidden' : 'visible';
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="stage" aria-hidden>
      <div className="stage-inner" ref={wrap}>
        <canvas ref={canvas} />
      </div>
    </div>
  );
}
