import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotionPref } from './useMedia';

type ScrollApi = {
  scrollTo: (target: string | HTMLElement | number, opts?: { offset?: number; immediate?: boolean }) => void;
  lock: () => void;
  unlock: () => void;
};

const ScrollCtx = createContext<ScrollApi | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref();
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);
  const kickRef = useRef<(() => void) | null>(null);
  const pendingNav = useRef<{ observer: MutationObserver; timer: number } | null>(null);

  useEffect(() => {
    if (reduced) return;
    // Original cinematic Lenis setup: continuous rAF loop, quartic ease-out.
    // Duration nudged from 1.15s to 1.35s for the slow, controlled premium glide.
    const lenis = new Lenis({ duration: 1.35, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) });
    lenisRef.current = lenis;

    // Always-on loop (as originally) so Lenis interpolation is never cut short
    // or restarted mid-ease by an on-demand gate — that gate made wheel scrolling
    // feel abrupt/fast. The loop itself is a cheap no-op while idle.
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    kickRef.current = () => {};

    // If the page mounted in a locked state (opening / profile select), make sure
    // the freshly created instance starts stopped too.
    if (locks.current > 0) lenis.stop();

    return () => {
      kickRef.current = null;
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback<ScrollApi['scrollTo']>((target, opts = {}) => {
    const offset = opts.offset ?? -72;
    const cancelPending = () => {
      const p = pendingNav.current;
      if (!p) return;
      p.observer.disconnect();
      window.clearTimeout(p.timer);
      pendingNav.current = null;
    };
    const moveTo = (dest: HTMLElement | number) => {
      const lenis = lenisRef.current;
      if (typeof dest === 'number') {
        if (lenis) {
          // Sections can mount after Lenis measured the page; refresh the limit first.
          lenis.resize();
          lenis.scrollTo(dest, { offset, immediate: opts.immediate, duration: 1.4 });
          kickRef.current?.();
        } else {
          // Only reached with reduced motion (Lenis disabled) or before it mounts.
          window.scrollTo({ top: dest + offset, behavior: 'auto' });
        }
        return;
      }
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(dest, { offset, immediate: opts.immediate, duration: 1.4 });
        kickRef.current?.();
      } else {
        const top = dest.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'auto' });
      }
    };

    if (typeof target === 'number') {
      cancelPending();
      moveTo(target);
      return;
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (el) {
      cancelPending();
      moveTo(el);
      return;
    }
    // Below-the-fold sections are mounted just after the hero paints. If a nav
    // click lands first, wait for the target to appear instead of dropping it.
    if (typeof target !== 'string') return;
    cancelPending();
    const selector = target;
    const observer = new MutationObserver(() => {
      const found = document.querySelector<HTMLElement>(selector);
      if (!found) return;
      cancelPending();
      moveTo(found);
    });
    const timer = window.setTimeout(cancelPending, 3000);
    observer.observe(document.body, { childList: true, subtree: true });
    pendingNav.current = { observer, timer };
  }, []);

  useEffect(
    () => () => {
      const p = pendingNav.current;
      if (!p) return;
      p.observer.disconnect();
      window.clearTimeout(p.timer);
    },
    [],
  );

  const lock = useCallback(() => {
    locks.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = 'hidden';
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      document.documentElement.style.overflow = '';
    }
  }, []);

  const api = useMemo<ScrollApi>(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);

  return <ScrollCtx.Provider value={api}>{children}</ScrollCtx.Provider>;
}

export function useSmoothScroll() {
  const ctx = useContext(ScrollCtx);
  if (!ctx) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider');
  return ctx;
}

/** Locks page scroll while `active` is true (used by overlays). */
export function useScrollLock(active: boolean) {
  const { lock, unlock } = useSmoothScroll();
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active, lock, unlock]);
}
