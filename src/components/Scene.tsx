import { useRef, type ReactNode } from 'react';
import { useTrackProgress } from '../hooks/sectionProgress';

/**
 * A section of the series. Fades up out of black with a short scale-up,
 * and reports viewing progress for the Continue Exploring row.
 *
 * The reveal itself is driven by the CSS scroll-driven `.scene` animation
 * (see index.css) so it runs off the main thread instead of creating a
 * Framer scroll listener + per-frame style writes for every section.
 */
export default function Scene({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);

  return (
    <section id={id} ref={ref} className={`scene relative scroll-mt-16 py-16 sm:py-24 ${className}`}>
      {children}
    </section>
  );
}
