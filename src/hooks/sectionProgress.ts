import { useEffect, useSyncExternalStore, type RefObject } from 'react';

/**
 * Tracks how much of each section the visitor has actually watched (0–1),
 * so the "Continue Exploring" progress bars reflect real viewing, not fake numbers.
 *
 * All tracked sections share ONE passive scroll listener and ONE rAF pass. Each
 * section's layout position/size is cached and only refreshed when the page
 * layout actually changes, so scrolling never forces a synchronous reflow.
 * Values are quantised to 5% steps — enough for a progress bar without
 * re-rendering React on every scroll frame.
 */
const progress: Record<string, number> = {};
const listeners = new Set<() => void>();
let snapshot: Record<string, number> = { ...progress };

const STEPS = 20; // 5% increments

type Tracked = { id: string; el: HTMLElement; top: number; height: number };
const tracked = new Set<Tracked>();
let layoutDirty = true;
let raf = 0;
let listening = false;
let ro: ResizeObserver | null = null;

function documentTop(el: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function readLayout() {
  tracked.forEach((t) => {
    t.top = documentTop(t.el);
    t.height = t.el.offsetHeight;
  });
  layoutDirty = false;
}

function measure() {
  raf = 0;
  if (layoutDirty) readLayout();
  const vh = window.innerHeight;
  const y = window.scrollY;
  let changed = false;
  tracked.forEach((t) => {
    if ((progress[t.id] ?? 0) >= 1) return;
    if (t.top > y + vh) return;
    const seen = (y + vh - t.top) / (t.height + vh * 0.25);
    const value = Math.round(Math.min(1, Math.max(0, seen)) * STEPS) / STEPS;
    if ((progress[t.id] ?? 0) < value) {
      progress[t.id] = value;
      changed = true;
    }
  });
  if (changed) {
    snapshot = { ...progress };
    listeners.forEach((l) => l());
  }
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(measure);
}

function invalidate() {
  layoutDirty = true;
  schedule();
}

/** Call when sections are re-ordered without changing the page height. */
export function refreshProgressLayout() {
  if (tracked.size) invalidate();
}

const onFontsReady = () => invalidate();

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', invalidate, { passive: true });
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(invalidate);
    if (document.body) ro.observe(document.body);
  }
  document.fonts?.ready.then(onFontsReady).catch(() => {});
}

function stopListening() {
  if (!listening) return;
  listening = false;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', invalidate);
  ro?.disconnect();
  ro = null;
  if (raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => snapshot;

export function useWatchProgress() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useTrackProgress(id: string, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const entry: Tracked = { id, el, top: 0, height: 0 };
    tracked.add(entry);
    startListening();
    invalidate();
    return () => {
      tracked.delete(entry);
      if (tracked.size === 0) stopListening();
    };
  }, [id, ref]);
}
