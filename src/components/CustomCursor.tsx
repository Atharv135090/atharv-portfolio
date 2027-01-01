import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';

const LABELS: Record<string, string> = { view: 'VIEW', play: '▶', link: '↗', drag: '↔', close: '✕' };
const DISC = 72;

/**
 * Minimal cursor: a small dot that grows into a labelled disc over elements with
 * `data-cursor="view|play|link|drag|close"`. Desktop only; disabled for reduced motion.
 */
export default function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.4 });
  const [mode, setMode] = useState<string | null>(null);
  const [hoverLink, setHoverLink] = useState(false);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);
  const modeRef = useRef<string | null>(null);
  const hoverRef = useRef(false);
  const visibleRef = useRef(false);
  const downRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-custom-cursor');
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      // Most pointermove events stay inside the same element — skip the DOM
      // hit-testing (`closest`) until the target actually changes.
      const t = e.target as HTMLElement | null;
      if (t === lastTargetRef.current) return;
      lastTargetRef.current = t;
      const tagged = t?.closest<HTMLElement>('[data-cursor]');
      const nextMode = tagged?.dataset.cursor ?? null;
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      const nextHover = !tagged && !!t?.closest('a,button,[role="button"]');
      if (nextHover !== hoverRef.current) {
        hoverRef.current = nextHover;
        setHoverLink(nextHover);
      }
    };
    const leave = () => {
      lastTargetRef.current = null;
      if (!visibleRef.current) return;
      visibleRef.current = false;
      setVisible(false);
    };
    const press = () => {
      if (downRef.current) return;
      downRef.current = true;
      setDown(true);
    };
    const release = () => {
      if (!downRef.current) return;
      downRef.current = false;
      setDown(false);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const label = mode ? LABELS[mode] : null;
  const size = label ? (mode === 'view' ? 72 : 52) : hoverLink ? 34 : 10;
  const scale = (size / DISC) * (down ? 0.85 : 1);

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x: sx, y: sy }}>
      <motion.div
        className="absolute left-0 top-0 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border"
          animate={{
            scale,
            backgroundColor: label ? 'rgba(229,19,43,0.92)' : hoverLink ? 'rgba(244,241,236,0.08)' : 'rgba(244,241,236,1)',
            borderColor: hoverLink && !label ? 'rgba(244,241,236,0.7)' : 'rgba(244,241,236,0)',
          }}
          transition={{
            scale: { type: 'spring', stiffness: 420, damping: 30 },
            backgroundColor: { duration: 0.2 },
            borderColor: { duration: 0.2 },
          }}
        />
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="relative font-sans text-[11px] font-bold tracking-[0.18em] text-white"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
