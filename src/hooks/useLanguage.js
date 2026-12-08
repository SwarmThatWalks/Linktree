import { useCallback, useEffect, useRef, useState } from 'react';
import { copy } from '../data/content.js';
import { storage, prefersReducedMotion } from './env.js';

const FADE_MS = 140;

const initialLang = () => {
  const stored = storage.get('lang');
  return stored === 'EN' || stored === 'IT' ? stored : 'EN';
};

/**
 * Current language, its strings, and a setter that fades the text out,
 * swaps it, and fades it back in.
 */
export function useLanguage() {
  const [lang, setLangState] = useState(initialLang);
  const [fading, setFading] = useState(false);
  const timer = useRef();

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    storage.set('lang', lang);
  }, [lang]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const setLang = useCallback((next) => {
    if (next === lang) return;
    if (prefersReducedMotion()) { setLangState(next); return; }
    setFading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setLangState(next);
      setFading(false);
    }, FADE_MS);
  }, [lang]);

  return { lang, t: copy[lang], setLang, fading };
}
