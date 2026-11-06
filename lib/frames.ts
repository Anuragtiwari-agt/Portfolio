import { live } from './store';

type Img = HTMLImageElement | null;

/** The two cinematic portraits drawn by the fixed stage canvas. */
export const photos: { hero: Img; about: Img } = { hero: null, about: null };

const listeners = new Set<(p: number) => void>();

export function onFrameProgress(fn: (p: number) => void) {
  listeners.add(fn);
  fn(live.frameProgress);
  return () => {
    listeners.delete(fn);
  };
}

let started = false;

/** Preloads the two graded portraits and reports 0..1 progress so the cold open can wait. */
export function loadFrames() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const jobs: { key: 'hero' | 'about'; src: string }[] = [
    { key: 'hero', src: '/photos/stage-hero.webp' },
    { key: 'about', src: '/photos/stage-about.webp' },
  ];
  let done = 0;
  const total = jobs.length;
  const bump = () => {
    live.frameProgress = done / total;
    listeners.forEach((l) => l(live.frameProgress));
  };
  jobs.forEach((job) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      photos[job.key] = img;
      done += 1;
      bump();
    };
    img.onerror = () => {
      done += 1;
      bump();
    };
    img.src = job.src;
  });
}
