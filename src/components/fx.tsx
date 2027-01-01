import { useEffect, useRef, type HTMLAttributes, type ReactNode, type PointerEvent as RPointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';

export const EASE = [0.22, 1, 0.36, 1] as const;

type MagneticProps = { children: ReactNode; strength?: number; className?: string };

function MagneticActive({ children, strength = 0.35, className = '' }: MagneticProps) {
  const x = useSpring(0, { stiffness: 220, damping: 18 });
  const y = useSpring(0, { stiffness: 220, damping: 18 });
  const rectRef = useRef<DOMRect | null>(null);

  const onEnter = (e: RPointerEvent<HTMLSpanElement>) => {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };
  const onMove = (e: RPointerEvent<HTMLSpanElement>) => {
    const r = rectRef.current ?? (rectRef.current = e.currentTarget.getBoundingClientRect());
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    rectRef.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span className={`inline-flex ${className}`} style={{ x, y }} onPointerEnter={onEnter} onPointerMove={onMove} onPointerLeave={reset} onPointerCancel={reset}>
      {children}
    </motion.span>
  );
}

/** Wraps a control so it drifts toward the pointer — desktop only. */
export function Magnetic(props: MagneticProps) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  // Touch / reduced-motion devices skip the spring instances entirely.
  if (!fine || reduced) return <span className={`inline-flex ${props.className ?? ''}`}>{props.children}</span>;
  return <MagneticActive {...props} />;
}

type TiltProps = {
  children: ReactNode;
  max?: number;
  className?: string;
  glare?: boolean;
} & Omit<HTMLMotionProps<'div'>, 'children'>;

function TiltActive({ children, max = 6, className = '', glare = true, ...rest }: TiltProps) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 20 });
  // Move a static radial highlight with transforms instead of repainting a background gradient each frame.
  const gx = useTransform(px, (v) => `${(v - 0.5) * 50}%`);
  const gy = useTransform(py, (v) => `${(v - 0.5) * 50}%`);
  const rectRef = useRef<DOMRect | null>(null);

  const reset = () => {
    rectRef.current = null;
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      {...rest}
      className={`group/tilt relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, ...(rest.style as object) }}
      onPointerEnter={(e) => {
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={(e) => {
        const r = rectRef.current ?? (rectRef.current = e.currentTarget.getBoundingClientRect());
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
      {glare && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit] opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover/tilt:opacity-100"
        >
          <motion.div
            className="absolute inset-[-50%]"
            style={{ x: gx, y: gy, background: 'radial-gradient(circle closest-side, rgba(255,255,255,0.16), transparent 60%)' }}
          />
        </div>
      )}
    </motion.div>
  );
}

/** Subtle 3D tilt that follows the pointer by a few degrees. Flat on touch devices. */
export function Tilt(props: TiltProps) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  // Touch / reduced-motion devices render a plain wrapper — no springs, transforms or glare layer.
  if (!fine || reduced) {
    const { children, max: _max, className = '', glare: _glare, ...rest } = props;
    const domProps = rest as unknown as HTMLAttributes<HTMLDivElement>;
    return (
      <div {...domProps} className={`group/tilt relative ${className}`}>
        {children}
      </div>
    );
  }
  return <TiltActive {...props} />;
}

/** Word-by-word blur-to-focus reveal for headings. */
export function RevealText({ text, className = '', delay = 0, as = 'span' }: { text: string; className?: string; delay?: number; as?: 'span' | 'h2' | 'h3' | 'p' }) {
  const reduced = useReducedMotionPref();
  const Tag = motion[as];
  const words = text.split(' ');
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-4% 0px' }}
      transition={{ staggerChildren: reduced ? 0 : 0.06, delayChildren: reduced ? 0 : delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={
              reduced
                ? {
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
                  }
                : {
                    hidden: { y: '105%', opacity: 0, filter: 'blur(8px)' },
                    show: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
                  }
            }
          >
            {w}
            {i < words.length - 1 ? '\u00a0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Small kicker + big title used at the top of every section. */
export function SectionHeading({ kicker, title, aside }: { kicker: string; title: string; aside?: ReactNode }) {
  return (
    <div className="gutter mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-9">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2"
        >
          <span className="h-px w-8 bg-crimson-2" />
          {kicker}
        </motion.div>
        <RevealText as="h2" text={title} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone" />
      </div>
      {aside}
    </div>
  );
}

/** Lightweight drifting dust particles on a canvas — pauses when off screen. */
export function Particles({ count = 46, color = '255,90,110', className = '' }: { count?: number; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Tiny dust motes don't need a full 2x backing store; 1.5x keeps them crisp while cutting fill cost.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (!cw || !ch || (cw === w && ch === h)) return;
      w = cw;
      h = ch;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -Math.random() * 0.00028 - 0.00006,
      a: Math.random() * 0.6 + 0.15,
      tw: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let running = false;
    let last = performance.now();
    let accum = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(80, now - last);
      last = now;
      accum += dt;
      // Slow drifting dust looks identical at ~30fps and halves canvas draw cost.
      if (accum < 32) return;
      const step = accum;
      accum = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${color})`;
      for (const d of dots) {
        d.x += d.vx * step;
        d.y += d.vy * step;
        d.tw += step * 0.002;
        if (d.y < -0.02) {
          d.y = 1.02;
          d.x = Math.random();
        }
        if (d.x < -0.02) d.x = 1.02;
        if (d.x > 1.02) d.x = -0.02;
        ctx.globalAlpha = d.a * (0.6 + 0.4 * Math.sin(d.tw));
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        last = performance.now();
        accum = 0;
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count, color, reduced]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
