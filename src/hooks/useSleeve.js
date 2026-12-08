import { useCallback, useEffect, useRef } from 'react';
import { FINE_POINTER, matches, prefersReducedMotion } from './env.js';

const SIZE = 240;

/**
 * The record that follows the pointer over the playlists (desktop only).
 * It moves every frame, so it drives the DOM through refs instead of React state.
 */
export function useSleeve() {
  const sleeveRef = useRef(null);
  const tiltRef = useRef(null);
  const imgRef = useRef(null);
  const labelRef = useRef(null);

  const s = useRef({
    tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, tilt: 0,
    current: null, running: false, swapTimer: null,
  }).current;

  const loop = useCallback((t) => {
    const sleeve = sleeveRef.current;
    const tiltEl = tiltRef.current;
    if (!sleeve || !tiltEl) { s.running = false; return; }
    const reduced = prefersReducedMotion();

    if (reduced) {
      s.x = s.tx; s.y = s.ty; s.vx = 0; s.vy = 0;
    } else {
      // A spring with a little overshoot: the record swings after the pointer and settles
      s.vx = (s.vx + (s.tx - s.x) * 0.09) * 0.74;
      s.vy = (s.vy + (s.ty - s.y) * 0.09) * 0.74;
      s.x += s.vx;
      s.y += s.vy;
    }

    // While it is out, the record bobs gently, as if it hangs in the air
    const bob = s.current && !reduced ? Math.sin(t / 620) * 5 : 0;
    const sway = s.current && !reduced ? Math.sin(t / 940) * 1.6 : 0;
    const targetTilt = reduced ? 0 : Math.max(-14, Math.min(14, s.vx * 1.1)) + sway;
    s.tilt += (targetTilt - s.tilt) * 0.15;

    sleeve.style.transform = `translate3d(${s.x.toFixed(1)}px, ${(s.y + bob).toFixed(1)}px, 0)`;
    tiltEl.style.transform = `rotate(${s.tilt.toFixed(2)}deg)`;
    if (s.current || Math.abs(s.tx - s.x) > 0.5 || Math.abs(s.vx) > 0.05 || Math.abs(s.tilt) > 0.05) {
      requestAnimationFrame(loop);
    } else {
      s.running = false;
    }
  }, [s]);

  const kick = useCallback(() => {
    if (!s.running) { s.running = true; requestAnimationFrame(loop); }
  }, [s, loop]);

  const setTarget = useCallback((px, py, jump) => {
    s.tx = Math.min(Math.max(px, 16), window.innerWidth - SIZE * 1.7 - 16);
    s.ty = Math.min(Math.max(py, 16), window.innerHeight - SIZE - 16);
    if (jump) { s.x = s.tx; s.y = s.ty; s.vx = 0; s.vy = 0; }
    kick();
  }, [s, kick]);

  const setCover = (cover) => {
    imgRef.current.src = cover;
    labelRef.current.style.backgroundImage = `url("${cover}")`;
  };

  /** Returns true when the sleeve was hidden before, so it can jump into place */
  const showFor = useCallback((el, cover) => {
    const sleeve = sleeveRef.current;
    if (!sleeve || !matches(FINE_POINTER) || s.current === el) return false;
    const first = !s.current;
    s.current = el;
    sleeve.classList.add('is-on');

    if (first) {
      setCover(cover);
      sleeve.classList.remove('is-open');
      void sleeve.offsetWidth; // restart the slide-out
      sleeve.classList.add('is-open');
      return true;
    }

    // Swapping records: the disc slides home, the sleeve changes, it slides out again
    clearTimeout(s.swapTimer);
    sleeve.classList.remove('is-open');
    sleeve.classList.add('is-swap');
    s.swapTimer = setTimeout(() => {
      setCover(cover);
      sleeve.classList.remove('is-swap');
      sleeve.classList.add('is-open');
    }, 140);
    return false;
  }, [s]);

  const hide = useCallback(() => {
    s.current = null;
    clearTimeout(s.swapTimer);
    sleeveRef.current?.classList.remove('is-on', 'is-open', 'is-swap');
    kick();
  }, [s, kick]);

  /* Follow the pointer, but never cover the title being pointed at */
  const follow = useCallback((el, e, jump) => {
    const titleRight = el.querySelector('.track-title').getBoundingClientRect().right;
    setTarget(Math.max(e.clientX + 48, titleRight + 32), e.clientY - SIZE / 2, jump);
  }, [setTarget]);

  useEffect(() => {
    const onScroll = () => {
      if (s.current && !s.current.matches(':focus')) hide();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(s.swapTimer);
    };
  }, [s, hide]);

  /** Spread these onto each playlist link */
  const trackHandlers = useCallback((cover) => ({
    onPointerEnter: (e) => {
      if (e.pointerType !== 'mouse') return;
      const first = showFor(e.currentTarget, cover);
      follow(e.currentTarget, e, first);
    },
    onPointerMove: (e) => {
      if (e.pointerType !== 'mouse' || !s.current) return;
      follow(e.currentTarget, e);
    },
    // Keyboard: park the record next to the focused title
    onFocus: (e) => {
      const el = e.currentTarget;
      if (!el.matches(':focus-visible')) return;
      const r = el.querySelector('.track-title').getBoundingClientRect();
      const first = showFor(el, cover);
      setTarget(r.right + 48, r.top + r.height / 2 - SIZE / 2, first);
    },
    onBlur: hide,
  }), [s, showFor, follow, setTarget, hide]);

  /** Spread onto the list so leaving it puts the record away */
  const listHandlers = {
    onPointerLeave: (e) => { if (e.pointerType === 'mouse') hide(); },
  };

  return { refs: { sleeveRef, tiltRef, imgRef, labelRef }, trackHandlers, listHandlers };
}
