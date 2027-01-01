import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock, useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

const ctaItem = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

export default function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstOptionRef = useRef<HTMLAnchorElement>(null);
  const [buildOpen, setBuildOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  useScrollLock(buildOpen);

  const secondaryCtas = [
    { label: 'LinkedIn', href: profile.links.linkedin },
    { label: 'GitHub', href: profile.links.github },
    { label: 'Medium', href: profile.links.medium },
    { label: 'LeetCode', href: profile.links.leetcode },
    { label: 'Email', href: `mailto:${profile.email}` },
  ];

  useEffect(() => {
    if (!buildOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => firstOptionRef.current?.focus({ preventScroll: true }), 0);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setBuildOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      (triggerRef.current ?? previouslyFocused)?.focus?.({ preventScroll: true });
    };
  }, [buildOpen]);

  return (
    <section id="contact" className="cta-section relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="light-streak left-[-10%] top-[22%] w-[45%]" style={{ animationDelay: '-1.5s', animationDuration: '9s' }} />
        <span className="light-streak left-[18%] top-[68%] w-[55%]" style={{ animationDelay: '-5s', animationDuration: '11s' }} />
        <span className="light-streak left-[-5%] top-[84%] w-[36%]" style={{ animationDelay: '-8s', animationDuration: '13s' }} />
      </div>
      <Particles count={36} />

      <div className="relative flex w-full flex-col items-center">
        <motion.p
          className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          The Next Episode
        </motion.p>
        {/* Scroll-linked reveal lives in CSS (view() timeline) so the end of the page
            adds no JS scroll listener or per-frame style writes. */}
        <div className="relative flex w-full flex-col items-center">
          <div aria-hidden className="cta-pulse pointer-events-none" />
          <h2 className="cta-reveal relative max-w-[15ch] font-display text-[clamp(2.7rem,8.5vw,9rem)] leading-[0.88] tracking-[0.02em] text-bone sm:max-w-[14ch]">
            THE NEXT BUILD IS LOADING...
          </h2>
          <div aria-hidden className="cta-progress relative mt-8">
            <span className="cta-progress-fill" />
          </div>
          <motion.p
            className="relative mt-6 flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2 sm:text-xs sm:tracking-[0.42em]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            JAVA × AI × INNOVATION
            <span aria-hidden className="cta-cursor" />
          </motion.p>
        </div>

        <motion.div
          className="relative mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        >
          <p className="font-sans text-2xl font-semibold tracking-[0.2em] text-bone sm:text-3xl">{profile.displayName.toUpperCase()}</p>
          <p className="mt-2 text-xs font-semibold tracking-[0.4em] text-mist sm:text-sm">{profile.role.toUpperCase()}</p>
        </motion.div>

        <motion.div
          className="relative mt-10 flex flex-wrap justify-center gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.08, delayChildren: 0.35 }}
        >
          <motion.div variants={ctaItem}>
            <Magnetic>
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setBuildOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={buildOpen}
                aria-controls="lets-build-options"
                data-cursor="play"
                className="flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] transition hover:bg-crimson-2"
              >
                <span>▶</span>
                LET&apos;S BUILD
              </button>
            </Magnetic>
          </motion.div>
          {secondaryCtas.map((c) => (
            <motion.div key={c.label} variants={ctaItem}>
              <Magnetic>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  data-cursor="link"
                  className="flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-white/10"
                >
                  {c.label.toUpperCase()}
                  <span className="text-mist">↗</span>
                </a>
              </Magnetic>
            </motion.div>
          ))}
        </motion.div>

        <div className="relative mt-16 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
          <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="hover:text-bone">
            ↺ WATCH AGAIN
          </button>
          <button type="button" onClick={onReplay} className="hover:text-bone">
            ▶ REPLAY OPENING
          </button>
        </div>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="mb-2 text-base">
          <SeriesMark />
        </div>
        <p className="text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} {profile.displayName}. A personal, streaming-inspired portfolio — not affiliated with any streaming service.
        </p>
      </footer>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {buildOpen && (
              <motion.div
                key="lets-build-dialog"
                className="fixed inset-0 z-[160] flex items-center justify-center px-4 py-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="lets-build-title"
              >
                <motion.div
                  className="absolute inset-0 bg-black/85"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setBuildOpen(false)}
                />
                <motion.div
                  ref={panelRef}
                  id="lets-build-options"
                  className="relative max-h-[calc(100svh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl bg-ink-2 p-6 text-left shadow-2xl ring-1 ring-white/15 sm:p-8"
                  initial={{ opacity: 0, y: 24, scale: 0.96, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/80 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setBuildOpen(false)}
                    aria-label="Close contact options"
                    data-cursor="close"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone transition hover:bg-white/20"
                  >
                    ✕
                  </button>
                  <p className="text-[10px] font-bold uppercase tracking-[0.36em] text-crimson-2">The Next Episode</p>
                  <h2 id="lets-build-title" className="mt-2 font-display text-[clamp(2.8rem,8vw,4.5rem)] leading-[0.88] tracking-wide text-bone">
                    LET&apos;S BUILD
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
                    Have a role, project or idea in mind? Choose how you want to start the conversation.
                  </p>

                  <div className="mt-6 grid gap-3">
                    <a
                      ref={firstOptionRef}
                      href={`mailto:${profile.email}`}
                      data-cursor="link"
                      onClick={() => setBuildOpen(false)}
                      className="group flex items-center justify-between gap-4 rounded-xl bg-bone px-5 py-4 text-ink transition hover:bg-white"
                    >
                      <span>
                        <span className="block text-sm font-bold tracking-wide">Email Me</span>
                        <span className="mt-0.5 block break-all text-xs text-ink/65">{profile.email}</span>
                      </span>
                      <span className="text-lg transition-transform group-hover:translate-x-0.5">↗</span>
                    </a>
                    <a
                      href={profile.links.freelancer}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      onClick={() => setBuildOpen(false)}
                      className="glass group flex items-center justify-between gap-4 rounded-xl px-5 py-4 text-bone transition hover:bg-white/15"
                    >
                      <span>
                        <span className="block text-sm font-bold tracking-wide">Hire Me on Freelancer</span>
                        <span className="mt-0.5 block text-xs text-mist">freelancer.com/u/atharvs356</span>
                      </span>
                      <span className="text-lg transition-transform group-hover:translate-x-0.5">↗</span>
                    </a>
                  </div>

                  <p className="mt-5 text-[11px] leading-relaxed text-smoke">
                    Prefer another channel? LinkedIn, GitHub, Medium and LeetCode are linked above.
                    <br />
                    {profile.location} · {profile.phone}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
