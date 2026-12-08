/* Browser checks shared by the hooks */

/** localStorage / sessionStorage can throw in private mode, never let it crash the page */
export const storage = {
  get(key, area = 'local') {
    try { return window[`${area}Storage`].getItem(key); } catch { return null; }
  },
  set(key, value, area = 'local') {
    try { window[`${area}Storage`].setItem(key, value); } catch { /* ignore */ }
  },
};

export const WIDE = '(min-width: 1024px)';
export const FINE_POINTER = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

export const matches = (query) => window.matchMedia(query).matches;

export const prefersReducedMotion = () => matches('(prefers-reduced-motion: reduce)');
