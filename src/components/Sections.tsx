import { memo, useEffect, useState, type ReactNode } from 'react';
import type { Project, SectionId } from '../data/portfolio';
import Scene from './Scene';
import About from './About';
import Seasons from './Seasons';
import Originals from './Originals';
import TopPicks from './TopPicks';
import Skills from './Skills';
import Achievements from './Achievements';
import ResumeSection from './ResumeViewer';
import FinalCTA from './FinalCTA';

type SectionsProps = {
  order: SectionId[];
  onOpenProject: (p: Project) => void;
  onOpenResume: () => void;
  onReplay: () => void;
  /** True when the visitor already showed scroll intent — mount everything at once. */
  eager?: boolean;
  onComplete?: () => void;
};

const SceneItem = memo(function SceneItem({
  id,
  onOpenProject,
  onOpenResume,
}: {
  id: SectionId;
  onOpenProject: (p: Project) => void;
  onOpenResume: () => void;
}) {
  let content: ReactNode;
  switch (id) {
    case 'about':
      content = <About />;
      break;
    case 'journey':
      content = <Seasons />;
      break;
    case 'originals':
      content = <Originals onOpen={onOpenProject} />;
      break;
    case 'picks':
      content = <TopPicks />;
      break;
    case 'skills':
      content = <Skills />;
      break;
    case 'moments':
      content = <Achievements />;
      break;
    default:
      content = <ResumeSection onView={onOpenResume} />;
  }
  return (
    <Scene id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
      {content}
    </Scene>
  );
});

/**
 * Below-the-fold scenes live in their own chunk so the opening/profile screens
 * don't parse, evaluate or mount them before the visitor enters the home screen.
 *
 * On an idle visit the scenes mount in small idle slices instead of one giant
 * commit, keeping each layout pass short enough to stay responsive; any scroll
 * or interaction flips to `eager` and renders everything immediately.
 */
function Sections({ order, onOpenProject, onOpenResume, onReplay, eager = false, onComplete }: SectionsProps) {
  const total = order.length;
  const [count, setCount] = useState(() => (eager ? total : Math.min(2, total)));
  const visible = eager ? total : count;

  useEffect(() => {
    if (visible < total) {
      let cancelled = false;
      let cancel: (() => void) | undefined;
      // Any real interaction jumps straight to the full page so navigation and
      // fast scrolling never race the idle slices.
      const jump = () => setCount(total);
      const events: (keyof WindowEventMap)[] = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll'];
      events.forEach((ev) => window.addEventListener(ev, jump, { passive: true }));
      const step = () => {
        if (!cancelled) setCount((c) => Math.min(total, c + 2));
      };
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(step, { timeout: 450 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(step, 300);
        cancel = () => window.clearTimeout(id);
      }
      return () => {
        cancelled = true;
        cancel?.();
        events.forEach((ev) => window.removeEventListener(ev, jump));
      };
    }
    onComplete?.();
  }, [visible, total, onComplete]);

  return (
    <>
      {order.slice(0, visible).map((id) => (
        <SceneItem key={id} id={id} onOpenProject={onOpenProject} onOpenResume={onOpenResume} />
      ))}
      {visible >= total && <FinalCTA onReplay={onReplay} />}
    </>
  );
}

export default memo(Sections);
