import { asset, playlists } from '../data/content.js';
import { ArrowUpRight } from './icons.jsx';

/* Ripple the title's letters once, each time the pointer or keyboard arrives */
const wave = (el) => {
  el.classList.remove('is-wave');
  void el.offsetWidth; // restart the animation
  el.classList.add('is-wave');
};

const endWave = (e) => {
  if (e.target.classList.contains('ch-last')) e.currentTarget.classList.remove('is-wave');
};

/* Side A: the playlists, each a sleeve with its record peeking out */
export default function SideA({ t, trackHandlers, listHandlers, onOpen }) {
  return (
    <section className="side" aria-labelledby="side-a-title">
      <div className="side-head rise" style={{ '--d': 1 }}>
        <span className="side-label i18n">{t.sideA}</span>
        <h2 id="side-a-title" className="side-title i18n">{t.playlists}</h2>
        <span className="side-meta i18n">{t.onYoutube(playlists.length)}</span>
      </div>

      <ol className="tracks" role="list" {...listHandlers}>
        {playlists.map((p, i) => {
          const cover = asset(p.cover);
          const sleeve = trackHandlers(cover);
          const letters = [...p.title];
          return (
            <li key={p.no} className="rise" style={{ '--d': 2 + i }}>
              <a
                className="track"
                href={p.url}
                target="_blank"
                rel="noopener"
                aria-label={`Femboy ${p.title}`}
                onClick={onOpen}
                {...sleeve}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') wave(e.currentTarget);
                  sleeve.onPointerEnter(e);
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) wave(e.currentTarget);
                  sleeve.onFocus(e);
                }}
                onAnimationEnd={endWave}
              >
                <span className="track-no">{p.no}</span>
                <span className="track-sleeve">
                  <span className="track-vinyl">
                    <span className="track-vinyl-label" style={{ backgroundImage: `url("${cover}")` }} />
                  </span>
                  <img src={cover} alt="" width="64" height="64" decoding="async" />
                </span>
                <span className="track-name">
                  <span className="track-prefix">Femboy</span>{' '}
                  <span className="track-title">
                    {letters.map((ch, n) => (
                      <span
                        key={n}
                        className={n === letters.length - 1 ? 'ch ch-last' : 'ch'}
                        style={{ '--i': n }}
                      >
                        {ch}
                      </span>
                    ))}
                  </span>
                </span>
                <ArrowUpRight />
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
