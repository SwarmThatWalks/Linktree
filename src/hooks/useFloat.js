import { useEffect } from 'react';
import { FINE_POINTER, WIDE, prefersReducedMotion } from './env.js';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * Makes the page float. One animation loop drives every layer:
 *  - a slow drift that never stops, so the scene breathes even when nobody touches it
 *  - the mouse (desktop) or the phone's tilt (where the browser allows it) pushes the layers
 *  - the avatar sits far away and moves against you, the list sits close and leans toward you
 *  - on touch screens, scrolling spins each record and lets the covers lag behind the text
 * Everything is written as transforms, so it stays smooth on weak phones.
 */
export function useFloat({ stageRef, crateRef, portraitRef }) {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const fineMQ = window.matchMedia(FINE_POINTER);
    const wideMQ = window.matchMedia(WIDE);

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let gyro = null;
    let raf = 0;

    const onPointer = (e) => {
      if (e.pointerType !== 'mouse') return;
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    // Android browsers send tilt without asking; iPhones don't, and simply keep the drift
    const onOrient = (e) => {
      if (e.gamma == null || e.beta == null) return;
      gyro = { x: clamp(e.gamma / 25, -1, 1), y: clamp((e.beta - 50) / 25, -1, 1) };
    };

    const tracks = crateRef.current ? Array.from(crateRef.current.querySelectorAll('.track')) : [];
    const portraitImg = portraitRef.current?.querySelector('img');

    const tick = (t) => {
      const fine = fineMQ.matches;
      const wide = wideMQ.matches;

      // Input plus a slow figure-eight drift
      const input = fine ? target : (gyro || { x: 0, y: 0 });
      const tx = input.x + Math.sin(t / 3100) * 0.35;
      const ty = input.y + Math.sin(t / 4300 + 1) * 0.3;

      // A soft spring, so layers glide and settle instead of snapping
      vel.x = (vel.x + (tx - cur.x) * 0.035) * 0.86;
      vel.y = (vel.y + (ty - cur.y) * 0.035) * 0.86;
      cur.x += vel.x;
      cur.y += vel.y;

      if (wide && stageRef.current) {
        stageRef.current.style.transform =
          `translate3d(${(-cur.x * 18).toFixed(2)}px, ${(-cur.y * 12).toFixed(2)}px, 0) scale(1.06)`;
      }

      if (crateRef.current) {
        crateRef.current.style.transform = fine
          ? `perspective(1600px) rotateY(${(cur.x * 2.4).toFixed(3)}deg) rotateX(${(-cur.y * 1.8).toFixed(3)}deg) translate3d(${(cur.x * 6).toFixed(2)}px, ${(cur.y * 5).toFixed(2)}px, 0)`
          : '';
      }

      if (!wide && portraitImg) {
        const sy = window.scrollY;
        portraitImg.style.transform =
          `translate3d(${(cur.x * 10).toFixed(2)}px, ${(sy * 0.22 + cur.y * 8).toFixed(2)}px, 0) scale(1.12)`;
      }

      if (!fine && tracks.length) {
        // Read every row first, then write, so the browser lays out once per frame
        const vh = window.innerHeight;
        const sy = window.scrollY;
        const rows = tracks.map((el) => {
          const r = el.getBoundingClientRect();
          return clamp((r.top + r.height / 2 - vh / 2) / (vh / 2), -1.2, 1.2);
        });
        tracks.forEach((el, i) => {
          const row = rows[i];
          el.style.setProperty('--row', row.toFixed(3));
          el.style.setProperty('--near', Math.max(0, 1 - Math.abs(row)).toFixed(3));
          el.style.setProperty('--spin', `${(sy * 0.6 + i * 47 + t * 0.006).toFixed(1)}deg`);
        });
      }

      raf = requestAnimationFrame(tick);
    };

    const start = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('deviceorientation', onOrient);
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrient);
      document.removeEventListener('visibilitychange', onVisibility);
      if (stageRef.current) stageRef.current.style.transform = '';
      if (crateRef.current) crateRef.current.style.transform = '';
      if (portraitImg) portraitImg.style.transform = '';
      tracks.forEach((el) => ['--row', '--near', '--spin'].forEach((p) => el.style.removeProperty(p)));
    };
  }, [stageRef, crateRef, portraitRef]);
}
