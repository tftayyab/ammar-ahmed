import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import { Footer } from './components/ArchiveSections.jsx';
import { IntroReveal } from './components/OrnamentExperience.jsx';
import useArchiveMotion from './hooks/useArchiveMotion.js';
import HomePage from './pages/Home.jsx';
import LecturePage from './pages/Lecture.jsx';
import AboutPage from './pages/About.jsx';
import WorkPage from './pages/Work.jsx';
import ExtraPage from './pages/Extra.jsx';

const routeTable = {
  '/': HomePage,
  '/lecture': LecturePage,
  '/about': AboutPage,
  '/work': WorkPage,
  '/extra': ExtraPage,
};

function getCurrentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function getPageComponent(path) {
  return routeTable[path] || HomePage;
}

const pageMeta = {
  '/': ['The Amaar Archive — Stories, Lectures & Visual Studies', 'A considered digital archive for short videos, full lectures, connected ideas, and visual studies.'],
  '/lecture': ['Lecture Library — The Amaar Archive', 'Browse lecture collections and follow connected talks in The Amaar Archive.'],
  '/about': ['About — The Amaar Archive', 'Learn about the purpose and structure of The Amaar Archive.'],
  '/work': ['Visual Archive — The Amaar Archive', 'Explore original visual compositions, pattern studies, and a horizontal visual archive.'],
  '/extra': ['Extra Chapters — The Amaar Archive', 'Explore calligraphy, a layered painting, Islamic ornament, and an interactive lantern experience.'],
};

export default function App() {
  const currentPath = getCurrentPath();
  const Page = getPageComponent(currentPath);
  const [progress, setProgress] = useState(0);
  const [introVisible, setIntroVisible] = useState(() => currentPath === '/');
  const [introCycle, setIntroCycle] = useState(0);
  const finishIntro = useCallback(() => setIntroVisible(false), []);
  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroCycle((cycle) => cycle + 1);
    setIntroVisible(true);
  }, []);

  useArchiveMotion();

  useEffect(() => {
    const [title, description] = pageMeta[currentPath] || pageMeta['/'];
    document.title = title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute('content', description);
  }, [currentPath]);

  useEffect(() => {
    if (!introVisible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [introVisible]);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <>
      <IntroReveal visible={introVisible} cycle={introCycle} onComplete={finishIntro} />
      <div className="app-shell">
        <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
        <Navbar />
        <main key={currentPath}>
          {Page === ExtraPage ? <ExtraPage onReplay={replayIntro} /> : <Page />}
        </main>
        <Footer />
      </div>
    </>
  );
}
