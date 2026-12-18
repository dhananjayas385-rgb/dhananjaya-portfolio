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
        {project.motif === 'drop' && (
          <g transform="translate(236 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 C58 0 8 66 8 106 C8 136 30 156 58 156 C86 156 108 136 108 106 C108 66 58 0 58 0 Z" strokeWidth="2" />
            <path d="M58 22 C58 22 24 72 24 104 C24 126 38 140 58 140" strokeWidth="1" strokeOpacity="0.4" />
            <path d="M46 98 h24 M58 86 v24" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
        {project.motif === 'grid' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={196 + c * 44}
                  y={52 + r * 62}
                  width="34"
                  height="50"
                  rx="5"
                  strokeWidth="1.6"
                  strokeOpacity={0.3 + ((r * 4 + c) % 4) * 0.18}
                  fill={(r * 4 + c) % 5 === 1 ? a : 'none'}
                  fillOpacity="0.28"
                />
              )),
            )}
            <path d="M188 40 h190 M188 242 h190" strokeWidth="2" strokeOpacity="0.6" strokeDasharray="10 8" />
          </g>
        )}
        {project.motif === 'cloud' && (
          <g transform="translate(206 44)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M40 110 C14 110 4 88 20 74 C16 48 44 36 60 52 C70 26 112 26 120 56 C150 54 160 96 132 110 Z" strokeWidth="2" />
            <path d="M52 126 v22 M90 126 v22 M128 126 v22" strokeWidth="2" strokeOpacity="0.5" strokeDasharray="4 5" />
            <ellipse cx="90" cy="162" rx="46" ry="11" strokeWidth="1.6" />
            <path d="M44 162 v22 c0 6 20 11 46 11 s46 -5 46 -11 v-22" strokeWidth="1.6" strokeOpacity="0.6" />
          </g>
        )}
        {project.motif === 'community' && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="130" r="22" strokeWidth="2" fill={a} fillOpacity="0.25" />
            {[
              [220, 70],
              [360, 74],
              [226, 194],
              [358, 190],
              [290, 40],
              [290, 222],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <line x1="290" y1="130" x2={x} y2={y} strokeWidth="1.4" strokeOpacity="0.4" />
                <circle cx={x} cy={y} r="12" strokeWidth="1.8" strokeOpacity="0.85" />
              </g>
            ))}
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
        <path d="M5 4h6c6.5 0 9 5 9 12s-2.5 12-9 12H5z" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
