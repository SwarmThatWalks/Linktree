import { useCallback, useEffect, useRef } from 'react';
import { asset } from '../data/content.js';
import { WIDE, prefersReducedMotion } from './env.js';

const VIDEO = 'assets/img/background.mp4';

/**
 * The avatar video on the desktop stage. Only wide screens download the mp4,
 * it pauses while the tab is hidden, and burst() spins it up for a second.
 */
export function useStageVideo() {
  const videoRef = useRef(null);
  const loaded = useRef(false);
  const frame = useRef();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const mq = window.matchMedia(WIDE);
    const reduced = prefersReducedMotion();

    const load = () => {
      if (loaded.current || !mq.matches) return;
      loaded.current = true;
      video.src = asset(VIDEO);
      video.preload = 'auto';
      if (!reduced) video.play().catch(() => {});
    };

    const onChange = (e) => {
      if (e.matches) load();
      else video.pause();
    };

    const onVisibility = () => {
      if (!loaded.current || reduced) return;
      if (document.hidden) video.pause();
      else if (mq.matches) video.play().catch(() => {});
    };

    load();
    mq.addEventListener('change', onChange);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      mq.removeEventListener('change', onChange);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const burst = useCallback(() => {
    const video = videoRef.current;
    if (!video || !loaded.current || prefersReducedMotion()) return;
    cancelAnimationFrame(frame.current);
    video.play().catch(() => {});
    const peak = 8;
    const duration = 1200;
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      video.playbackRate = peak - (1 - (1 - p) ** 4) * (peak - 1);
      if (p < 1) frame.current = requestAnimationFrame(step);
      else video.playbackRate = 1;
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  return { videoRef, burst };
}
