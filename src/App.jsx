import { useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Stage from './components/Stage.jsx';
import Header from './components/Header.jsx';
import Portrait from './components/Portrait.jsx';
import SideA from './components/SideA.jsx';
import SideB from './components/SideB.jsx';
import Sleeve from './components/Sleeve.jsx';
import { useLanguage } from './hooks/useLanguage.js';
import { useSound } from './hooks/useSound.js';
import { useStageVideo } from './hooks/useStageVideo.js';
import { useSleeve } from './hooks/useSleeve.js';
import { useFloat } from './hooks/useFloat.js';
import { storage, prefersReducedMotion } from './hooks/env.js';

// Set in index.html before React loads, so a reload skips the intro without a flash
const introSeen = document.documentElement.classList.contains('no-intro');

export default function App() {
  const { lang, t, setLang, fading } = useLanguage();
  const { muted, toggleMute, play } = useSound();
  const { videoRef, burst } = useStageVideo();
  const sleeve = useSleeve();

  const stageRef = useRef(null);
  const crateRef = useRef(null);
  const portraitRef = useRef(null);
  useFloat({ stageRef, crateRef, portraitRef });

  // intro: 'show' -> 'done' (fading out) -> 'gone'
  const [intro, setIntro] = useState(introSeen ? 'gone' : 'show');
  const ready = intro !== 'show';

  useEffect(() => {
    if (introSeen) return undefined;
    const hold = prefersReducedMotion() ? 300 : 1100;
    let removeTimer;
    const holdTimer = setTimeout(() => {
      setIntro('done');
      storage.set('intro-seen', '1', 'session');
      removeTimer = setTimeout(() => setIntro('gone'), 400);
    }, hold);
    return () => { clearTimeout(holdTimer); clearTimeout(removeTimer); };
  }, []);

  const changeLang = useCallback((code) => {
    if (code === lang) return;
    play('click');
    setLang(code);
  }, [lang, play, setLang]);

  const openPlaylist = useCallback(() => { play('click'); burst(); }, [play, burst]);
  const openLink = useCallback(() => play('click'), [play]);

  const className = ['app', ready && 'ready', fading && 'is-fading'].filter(Boolean).join(' ');

  return (
    <div className={className}>
      {intro !== 'gone' && <Preloader done={intro === 'done'} />}

      <Stage videoRef={videoRef} stageRef={stageRef} />

      <div className="page">
        <Header t={t} lang={lang} onLang={changeLang} muted={muted} onToggleMute={toggleMute} />
        <Portrait portraitRef={portraitRef} />

        <main className="crate" ref={crateRef}>
          <SideA
            t={t}
            trackHandlers={sleeve.trackHandlers}
            listHandlers={sleeve.listHandlers}
            onOpen={openPlaylist}
          />
          <SideB t={t} onOpen={openLink} />
        </main>

        <footer className="foot rise" style={{ '--d': 7 }}>
          <span>© {new Date().getFullYear()} Francesco Presti</span>
        </footer>
      </div>

      <Sleeve refs={sleeve.refs} />
    </div>
  );
}
