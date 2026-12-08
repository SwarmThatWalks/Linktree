/* Lucide-style line icons, 1.5 stroke. Styling comes from the CSS classes. */

export const ArrowUpRight = () => (
  <svg className="track-go" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

export const Store = () => (
  <svg className="link-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
    <path d="M2 7h20" />
    <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
  </svg>
);

export const LetterboxdDots = () => (
  <svg className="link-icon lb-dots" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <circle cx="4.5" cy="12" r="3.25" />
    <circle cx="12" cy="12" r="3.25" />
    <circle cx="19.5" cy="12" r="3.25" />
  </svg>
);

const Speaker = () => (
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
);

export const SoundOn = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <Speaker />
    <path d="M16 9a5 5 0 0 1 0 6" />
    <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
  </svg>
);

export const SoundOff = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <Speaker />
    <path d="M22 9l-6 6" />
    <path d="M16 9l6 6" />
  </svg>
);
