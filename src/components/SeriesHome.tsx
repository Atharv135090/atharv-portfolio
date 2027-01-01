import { memo, Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { type ProfileId, type Project, type SectionId } from '../data/portfolio';
import Navbar from './Navbar';
import Hero from './Hero';
import ContinueWatching from './ContinueWatching';
import { EASE } from './fx';

// Below-the-fold scenes, the resume preview and contact section load as their own
// chunk so the first home paint only pays for the navbar, hero and continue row.
const Sections = lazy(() => import('./Sections'));

type SeriesHomeProps = {
  order: SectionId[];
  profileId: ProfileId;
  onSwitchProfile: (id: ProfileId) => void;
  onPlay: () => void;
  onResume: () => void;
  onOpenProject: (p: Project) => void;
  onReplay: () => void;
};

/**
 * The full home experience. Loaded as its own chunk after the opening / profile
 * stages so the first screen doesn't pay to parse or mount it, and memoised so
 * overlay state (modals, toast) in App never re-renders the whole page tree.
 */
function SeriesHome({ order, profileId, onSwitchProfile, onPlay, onResume, onOpenProject, onReplay }: SeriesHomeProps) {
  // Mount the heavy below-the-fold sections right after the hero is on screen
  // (or as soon as the visitor shows scroll intent) so the profile → home
  // transition paints fast instead of blocking on every section at once.
  const [sectionsReady, setSectionsReady] = useState(false);
  const [sectionsEager, setSectionsEager] = useState(false);
  const [sectionsComplete, setSectionsComplete] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    let idleId: number | undefined;
    const events: (keyof WindowEventMap)[] = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll'];
    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, onIntent));
      window.clearTimeout(timer);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
    };
    const mount = (eager: boolean) => {
      if (cancelled) return;
      cancelled = true;
      cleanup();
      setSectionsEager(eager);
      setSectionsReady(true);
    };
    const onIntent = () => mount(true);
    const onIdle = () => mount(false);
    events.forEach((ev) => window.addEventListener(ev, onIntent, { passive: true }));
    // Let the hero's entrance settle before mounting the heavier below-the-fold tree;
    // any real interaction or idle time mounts it earlier.
    timer = window.setTimeout(onIdle, 1800);
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(onIdle, { timeout: 1500 });
    }
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const markComplete = useCallback(() => setSectionsComplete(true), []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <Navbar order={order} profileId={profileId} onSwitch={onSwitchProfile} sectionsReady={sectionsComplete} />
      <main>
        <Hero key={`hero-${profileId}`} onPlay={onPlay} onResume={onResume} />
        <ContinueWatching order={order} />
        {sectionsReady && (
          <Suspense fallback={null}>
            <Sections order={order} onOpenProject={onOpenProject} onOpenResume={onResume} onReplay={onReplay} eager={sectionsEager} onComplete={markComplete} />
          </Suspense>
        )}
      </main>
    </motion.div>
  );
}

export default memo(SeriesHome);
