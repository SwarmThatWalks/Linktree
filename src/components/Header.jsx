import { SoundOff, SoundOn } from './icons.jsx';

const LANGS = ['EN', 'IT'];

export default function Header({ t, lang, onLang, muted, onToggleMute }) {
  return (
    <header className="top rise" style={{ '--d': 0 }}>
      <div className="intro">
        <a className="wordmark" href="./">Francesco Presti</a>
        <p className="tagline i18n">{t.tagline}</p>
      </div>

      <div className="controls">
        <div className="lang" role="group" aria-label={t.language}>
          {LANGS.map((code) => (
            <button
              key={code}
              type="button"
              className="lang-opt"
              aria-pressed={lang === code}
              onClick={() => onLang(code)}
            >
              {code}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icon-btn"
          aria-pressed={muted}
          aria-label={muted ? t.unmute : t.mute}
          onClick={onToggleMute}
        >
          {muted ? <SoundOff /> : <SoundOn />}
        </button>
      </div>
    </header>
  );
}
