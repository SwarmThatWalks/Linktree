import { useCallback, useEffect, useRef, useState } from 'react';
import { asset } from '../data/content.js';
import { storage } from './env.js';

const SOUNDS = {
  click: { src: 'assets/soundeffect/button3.wav', volume: 0.5 },
  soft: { src: 'assets/soundeffect/button4.wav', volume: 0.4 },
};

/** Click sounds with a remembered mute switch */
export function useSound() {
  const [muted, setMuted] = useState(() => storage.get('muted') === 'true');
  const audio = useRef({});
  const mutedRef = useRef(muted);

  useEffect(() => {
    Object.entries(SOUNDS).forEach(([name, { src, volume }]) => {
      const el = new Audio(asset(src));
      el.volume = volume;
      el.preload = 'auto';
      audio.current[name] = el;
    });
  }, []);

  useEffect(() => {
    mutedRef.current = muted;
    storage.set('muted', String(muted));
  }, [muted]);

  const play = useCallback((name) => {
    if (mutedRef.current) return;
    const el = audio.current[name];
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    el.play().catch(() => {});
  }, []);

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    // Turning sound back on plays a soft click so you hear that it works
    play('soft');
  }, [play]);

  return { muted, toggleMute, play };
}
