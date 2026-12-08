import { links } from '../data/content.js';
import { ArrowUpRight, LetterboxdDots, Store } from './icons.jsx';

/* Side B: the shop and Letterboxd */
export default function SideB({ t, onOpen }) {
  return (
    <section className="side side-b rise" style={{ '--d': 7 }} aria-labelledby="side-b-title">
      <div className="side-head">
        <span className="side-label i18n">{t.sideB}</span>
        <h2 id="side-b-title" className="side-title i18n">{t.elsewhere}</h2>
      </div>

      <ul className="links" role="list">
        <li>
          <a className="link" href={links.shop} target="_blank" rel="noopener" onClick={onOpen}>
            <span className="track-no">B1</span>
            <Store />
            <span className="link-name i18n">{t.shop}</span>
            <span className="link-detail">{links.shopHandle}</span>
            <ArrowUpRight />
          </a>
        </li>
        <li>
          <a className="link link-lb" href={links.letterboxd} target="_blank" rel="noopener" onClick={onOpen}>
            <span className="track-no">B2</span>
            <LetterboxdDots />
            <span className="link-name">Letterboxd</span>
            <span className="link-detail i18n">{t.filmDiary}</span>
            <ArrowUpRight />
          </a>
        </li>
      </ul>
    </section>
  );
}
