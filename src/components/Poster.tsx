import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'shield' && (
          <g transform="translate(232 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" x2={i % 2 ? 72 : 86} y1={56 + i * 14} y2={56 + i * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + i * 0.1} />
            ))}
            <path d="M40 124 l12 12 l26 -28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'flow' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="56" width="150" height="94" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="214" y="72" width="28" height="20" rx="4" strokeOpacity="0.7" />
            <line x1="214" x2="330" y1="124" y2="124" strokeWidth="3" strokeOpacity="0.4" strokeDasharray="18 8" />
            <g transform="translate(176 196)" fontFamily="Inter" fontSize="10" fill={a} stroke="none" letterSpacing="2">
              <circle cx="16" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" />
              <path d="M34 16 h46" stroke={a} strokeWidth="2" />
              <circle cx="96" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.8" />
              <path d="M112 8 l38 -22 M112 24 l38 22" stroke={a} strokeWidth="2" strokeOpacity="0.6" />
              <circle cx="166" cy="-18" r="10" fill={a} fillOpacity="0.8" />
              <circle cx="166" cy="50" r="10" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.5" />
            </g>
          </g>
        )}
        {project.motif === 'tenants' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={196 + c * 44}
                  y={50 + r * 44}
                  width="34"
                  height="34"
                  rx="7"
                  strokeWidth="1.6"
                  strokeOpacity={0.25 + ((r + c) % 3) * 0.25}
                  fill={(r + c) % 4 === 0 ? a : 'none'}
                  fillOpacity="0.25"
                />
              )),
            )}
            <path d="M188 200 h190" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M188 214 h190" strokeWidth="1" strokeOpacity="0.35" />
            <path d="M188 228 h190" strokeWidth="1" strokeOpacity="0.2" />
          </g>
        )}
        {project.motif === 'market' && (
          <g fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <path d="M228 112 h104 l-10 108 a10 10 0 0 1 -10 9 h-64 a10 10 0 0 1 -10 -9 z" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M256 112 v-12 a24 24 0 0 1 48 0 v12" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M254 146 h52 M254 168 h38 M254 190 h46" strokeWidth="4" strokeOpacity="0.35" />
            <circle cx="336" cy="92" r="14" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M336 86 v12 M330 92 h12" strokeWidth="2" strokeOpacity="0.7" />
          </g>
        )}
        {project.motif === 'route' && (
          <g fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect x="236" y="52" width="96" height="112" rx="18" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="252" y="70" width="64" height="38" rx="8" strokeWidth="1.5" strokeOpacity="0.55" />
            <circle cx="262" cy="136" r="6" strokeWidth="2" />
            <circle cx="306" cy="136" r="6" strokeWidth="2" />
            <path d="M252 164 l-16 28 M316 164 l16 28" strokeWidth="2" strokeOpacity="0.75" />
            <path d="M204 214 h156 M204 228 h120" strokeWidth="2" strokeOpacity="0.55" strokeDasharray="10 8" />
            <circle cx="204" cy="214" r="7" fill={a} fillOpacity="0.8" />
            <circle cx="360" cy="214" r="7" strokeWidth="2" strokeOpacity="0.7" />
          </g>
        )}
        {project.motif === 'wave' && (
          <g fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <rect x="198" y="88" width="152" height="92" rx="14" strokeWidth="2" strokeOpacity="0.85" />
            <circle cx="236" cy="134" r="16" strokeWidth="1.8" strokeOpacity="0.7" />
            <circle cx="312" cy="134" r="16" strokeWidth="1.8" strokeOpacity="0.7" />
            <circle cx="236" cy="134" r="4" fill={a} fillOpacity="0.8" stroke="none" />
            <circle cx="312" cy="134" r="4" fill={a} fillOpacity="0.8" stroke="none" />
            <path d="M252 134 h44" strokeWidth="3" strokeOpacity="0.5" />
            <path d="M214 180 h120 l-10 20 h-100 z" strokeWidth="1.6" strokeOpacity="0.5" />
            <path d="M172 110 q-16 24 0 48 M150 96 q-28 38 0 76" strokeWidth="1.8" strokeOpacity="0.45" />
            <path d="M376 110 q16 24 0 48 M394 96 q24 34 4 68" strokeWidth="1.8" strokeOpacity="0.45" />
          </g>
        )}
        {project.motif === 'ticket' && (
          <g fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            <path d="M204 84 h140 a12 12 0 0 1 12 12 v24 a16 16 0 0 0 0 32 v24 a12 12 0 0 1 -12 12 h-140 a12 12 0 0 1 -12 -12 v-24 a16 16 0 0 0 0 -32 v-24 a12 12 0 0 1 12 -12 z" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M294 92 v100" strokeWidth="1.6" strokeDasharray="6 8" strokeOpacity="0.55" />
            <path d="M244 118 l34 20 l-34 20 z" fill={a} fillOpacity="0.75" stroke="none" />
            <path d="M318 116 h16 M318 132 h16 M318 148 h10" strokeWidth="3" strokeOpacity="0.45" />
          </g>
        )}
        {project.motif === 'sketch' && (
          <g fill="none" stroke={a} strokeLinecap="round" strokeLinejoin="round">
            {/* presentation canvas */}
            <rect x="208" y="56" width="136" height="104" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M208 78 h136" strokeWidth="1.2" strokeOpacity="0.35" />
            <circle cx="221" cy="67" r="2.4" fill={a} fillOpacity="0.8" stroke="none" />
            <circle cx="230" cy="67" r="2.4" fill={a} fillOpacity="0.5" stroke="none" />
            <circle cx="239" cy="67" r="2.4" fill={a} fillOpacity="0.35" stroke="none" />
            {/* live diagram generated on the canvas */}
            <circle cx="244" cy="108" r="11" strokeWidth="1.8" strokeOpacity="0.85" />
            <path d="M239 108 l4 4 l7 -8" strokeWidth="2" strokeOpacity="0.9" />
            <rect x="280" y="96" width="48" height="24" rx="6" strokeWidth="1.8" strokeOpacity="0.75" />
            <circle cx="306" cy="142" r="9" strokeWidth="1.8" strokeOpacity="0.6" />
            <path d="M255 108 h25 M304 120 l2 13 M258 116 l40 20" strokeWidth="1.6" strokeOpacity="0.5" />
            <path d="M288 104 h30 M288 112 h20" strokeWidth="2.4" strokeOpacity="0.4" />
            {/* speech waveform — spoken concept */}
            <g transform="translate(178 196)" strokeWidth="3">
              {[8, 18, 30, 14, 38, 22, 10, 26, 12].map((h, i) => (
                <line key={i} x1={i * 10} x2={i * 10} y1={-h / 2} y2={h / 2} strokeOpacity={0.4 + (i % 3) * 0.2} />
              ))}
            </g>
            {/* speech converted into visuals */}
            <path d="M218 178 C 236 168, 238 158, 250 148" strokeWidth="1.6" strokeOpacity="0.5" strokeDasharray="4 6" />
            {/* AI sparkle */}
            <path d="M318 36 l4.5 11 l11 4.5 l-11 4.5 l-4.5 11 l-4.5 -11 l-11 -4.5 l11 -4.5 z" fill={a} fillOpacity="0.8" stroke="none" />
            <path d="M190 84 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 z" fill={a} fillOpacity="0.45" stroke="none" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M18 6c-1.8-1.8-4-2.6-6.5-2.6C7.6 3.4 5 5.6 5 9c0 7.6 14 4.6 14 11.6 0 3-2.8 5-6.4 5-3 0-5.4-1.2-7.2-3" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
