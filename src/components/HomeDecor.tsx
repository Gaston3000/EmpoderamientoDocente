import type { CSSProperties, SVGProps } from 'react';

/**
 * Colección de ilustraciones line-art pedagógicas: regla, compás, transportador,
 * pizarrón con figura docente, piezas de rompecabezas, ejes cartesianos, libro,
 * lápiz. Pensadas para operar como marginalia editorial — trazo fino, tinta,
 * acento ámbar — sobre la paleta papel del sitio.
 */

type DecorProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  className?: string;
  style?: CSSProperties;
};

const baseStroke: SVGProps<SVGSVGElement> = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.15,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

/* ─────────────────────────────  RULER  ───────────────────────────── */
export function Ruler(props: DecorProps) {
  return (
    <svg
      viewBox="0 0 60 320"
      aria-hidden="true"
      {...baseStroke}
      {...props}
    >
      <rect x="6" y="6" width="48" height="308" rx="1.5" />
      {/* Long ticks (every 20 units ~ 2 cm) */}
      {Array.from({ length: 15 }).map((_, i) => {
        const y = 20 + i * 20;
        const long = i % 2 === 0;
        return (
          <line
            key={i}
            x1="6"
            x2={long ? 22 : 16}
            y1={y}
            y2={y}
            strokeWidth={long ? 1.25 : 0.8}
          />
        );
      })}
      {/* Numbers on long ticks */}
      {[0, 2, 4, 6, 8, 10, 12, 14].map((n, i) => (
        <text
          key={n}
          x="44"
          y={22 + i * 40}
          textAnchor="middle"
          fontSize="8"
          fontFamily="var(--font-mono)"
          fill="currentColor"
          stroke="none"
          opacity="0.9"
        >
          {n}
        </text>
      ))}
      {/* Brand label */}
      <text
        x="30"
        y="310"
        textAnchor="middle"
        fontSize="6"
        fontFamily="var(--font-mono)"
        fill="currentColor"
        stroke="none"
        letterSpacing="2"
      >
        CM
      </text>
    </svg>
  );
}

/* ────────────────────────────  PROTRACTOR  ──────────────────────── */
export function Protractor(props: DecorProps) {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true" {...baseStroke} {...props}>
      {/* Outer half-arc */}
      <path d="M10 110 A100 100 0 0 1 210 110" />
      {/* Inner half-arc */}
      <path d="M25 110 A85 85 0 0 1 195 110" opacity="0.6" />
      {/* Baseline */}
      <line x1="10" y1="110" x2="210" y2="110" />
      {/* Degree ticks (every 10°) */}
      {Array.from({ length: 19 }).map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180;
        const long = i % 3 === 0;
        const inner = long ? 90 : 94;
        const outer = 100;
        const cx = 110;
        const cy = 110;
        const x1 = cx - Math.cos(angle) * outer;
        const y1 = cy - Math.sin(angle) * outer;
        const x2 = cx - Math.cos(angle) * inner;
        const y2 = cy - Math.sin(angle) * inner;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={long ? 1.15 : 0.7} />;
      })}
      {/* Labels 0 / 90 / 180 */}
      <text x="14" y="108" fontSize="7" fontFamily="var(--font-mono)" fill="currentColor" stroke="none">0°</text>
      <text x="106" y="18" fontSize="7" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" textAnchor="middle">90°</text>
      <text x="206" y="108" fontSize="7" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" textAnchor="end">180°</text>
      {/* Center pivot */}
      <circle cx="110" cy="110" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="110" cy="110" r="5" />
    </svg>
  );
}

/* ─────────────────────────────  COMPASS  ────────────────────────── */
export function Compass(props: DecorProps) {
  return (
    <svg viewBox="0 0 160 220" aria-hidden="true" {...baseStroke} {...props}>
      {/* Pivot head */}
      <circle cx="80" cy="28" r="7" />
      <circle cx="80" cy="28" r="2.5" fill="currentColor" stroke="none" />
      {/* Knob at top */}
      <line x1="80" y1="10" x2="80" y2="21" strokeWidth="1.4" />
      <circle cx="80" cy="8" r="2.5" />
      {/* Left leg (needle) */}
      <line x1="80" y1="33" x2="38" y2="178" strokeWidth="1.5" />
      {/* Needle tip */}
      <line x1="38" y1="178" x2="34" y2="186" strokeWidth="1.1" />
      <line x1="38" y1="178" x2="42" y2="186" strokeWidth="1.1" />
      {/* Right leg (pencil) */}
      <line x1="80" y1="33" x2="122" y2="178" strokeWidth="1.5" />
      {/* Pencil housing */}
      <rect x="117" y="165" width="10" height="18" rx="1" transform="rotate(-16 122 174)" />
      {/* Pencil tip */}
      <path d="M121 183 L127 195 L130 183 Z" transform="rotate(-16 122 174)" />
      {/* Arc being drawn */}
      <path
        d="M38 178 A 70 70 0 0 0 122 178"
        strokeDasharray="2 3"
        opacity="0.55"
      />
      {/* Amber accent dot on arc */}
      <circle cx="80" cy="198" r="2" fill="var(--color-amber)" stroke="none" />
    </svg>
  );
}

/* ──────────────────────  CHALKBOARD + TEACHER  ──────────────────── */
export function ChalkboardTeacher(props: DecorProps) {
  return (
    <svg viewBox="0 0 340 220" aria-hidden="true" {...baseStroke} {...props}>
      {/* Chalkboard outer frame */}
      <rect x="80" y="14" width="248" height="140" rx="3" strokeWidth="1.4" />
      {/* Inner writing surface */}
      <rect x="88" y="22" width="232" height="124" rx="2" opacity="0.35" />
      {/* Formula written on board — Pythagorean theorem */}
      <text
        x="120"
        y="70"
        fontSize="24"
        fontFamily="var(--font-display)"
        fontStyle="italic"
        fontWeight="300"
        fill="currentColor"
        stroke="none"
      >
        a² + b² = c²
      </text>
      {/* Secondary chalk line — right triangle diagram */}
      <g transform="translate(246 78)" strokeWidth="1">
        <path d="M0 52 L46 52 L46 10 Z" />
        <text
          x="23"
          y="66"
          fontSize="6"
          fontFamily="var(--font-mono)"
          fill="currentColor"
          stroke="none"
          textAnchor="middle"
        >
          a
        </text>
        <text
          x="52"
          y="34"
          fontSize="6"
          fontFamily="var(--font-mono)"
          fill="currentColor"
          stroke="none"
        >
          b
        </text>
      </g>
      {/* Chalk dust mark in corner */}
      <path d="M96 132 q 6 -4 12 0 q 6 4 12 0" opacity="0.4" strokeWidth="0.8" />
      {/* Chalkboard stand */}
      <line x1="110" y1="154" x2="96" y2="200" strokeWidth="1.1" />
      <line x1="298" y1="154" x2="312" y2="200" strokeWidth="1.1" />
      <line x1="204" y1="154" x2="204" y2="196" strokeWidth="1" opacity="0.5" />
      <line x1="88" y1="204" x2="320" y2="204" strokeWidth="0.8" opacity="0.45" />

      {/* Teacher silhouette (side view, pointing at board) */}
      <g transform="translate(20 60)" strokeWidth="1.15">
        {/* Head */}
        <circle cx="22" cy="10" r="8" />
        {/* Hair bun */}
        <path d="M14 4 q -3 -4 1 -6 q 5 -2 8 1" opacity="0.8" />
        {/* Body / dress */}
        <path d="M14 18 q -2 10 -4 26 q -1 16 2 40 L 36 84 q 3 -22 4 -38 q -2 -14 -6 -28 Z" />
        {/* Arm pointing to board */}
        <path d="M32 26 q 14 -4 24 -10" strokeWidth="1.2" />
        {/* Pointer stick */}
        <line x1="56" y1="16" x2="74" y2="8" />
        {/* Base of pointer tip */}
        <circle cx="75" cy="7" r="1.4" fill="var(--color-amber)" stroke="none" />
        {/* Floor line under teacher */}
        <line x1="2" y1="86" x2="60" y2="86" strokeWidth="0.8" opacity="0.4" />
      </g>
    </svg>
  );
}

/* ───────────────────────────  PUZZLE PAIR  ──────────────────────── */
export function PuzzlePair(props: DecorProps) {
  return (
    <svg viewBox="0 0 220 160" aria-hidden="true" {...baseStroke} {...props}>
      {/* Piece A — left, with outward knob to right */}
      <path
        d="
          M 10 30
          L 94 30
          Q 94 46, 104 46
          Q 114 46, 114 62
          Q 114 78, 104 78
          Q 94 78, 94 94
          L 94 130
          L 10 130
          Z
        "
        strokeWidth="1.25"
      />
      {/* Piece B — right, with inward socket on left (mirrors piece A knob) */}
      <path
        d="
          M 120 30
          L 210 30
          L 210 130
          L 120 130
          L 120 94
          Q 120 78, 110 78
          Q 100 78, 100 62
          Q 100 46, 110 46
          Q 120 46, 120 30
          Z
        "
        strokeWidth="1.25"
      />
      {/* Icon inside piece A — tiny graph */}
      <g transform="translate(28 68)" strokeWidth="0.9" opacity="0.9">
        <line x1="0" y1="30" x2="40" y2="30" />
        <line x1="0" y1="30" x2="0" y2="0" />
        <path d="M 2 28 L 12 18 L 22 22 L 36 6" />
        <circle cx="36" cy="6" r="1.5" fill="var(--color-amber)" stroke="none" />
      </g>
      {/* Icon inside piece B — tiny book */}
      <g transform="translate(148 64)" strokeWidth="0.9" opacity="0.9">
        <path d="M 0 6 q 14 -8 28 0 L 28 34 q -14 -8 -28 0 Z" />
        <line x1="14" y1="2" x2="14" y2="34" />
        <line x1="4" y1="12" x2="10" y2="11" />
        <line x1="4" y1="18" x2="10" y2="17" />
        <line x1="18" y1="12" x2="24" y2="11" />
        <line x1="18" y1="18" x2="24" y2="17" />
      </g>
    </svg>
  );
}

/* ─────────────────────  COORDINATE AXES + CURVE  ────────────────── */
export function CoordinateAxes(props: DecorProps) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" {...baseStroke} {...props}>
      {/* Grid dots */}
      <g opacity="0.35">
        {Array.from({ length: 6 }).flatMap((_, i) =>
          Array.from({ length: 5 }).map((_, j) => (
            <circle
              key={`${i}-${j}`}
              cx={30 + i * 20}
              cy={40 + j * 20}
              r="0.8"
              fill="currentColor"
              stroke="none"
            />
          )),
        )}
      </g>
      {/* X axis */}
      <line x1="16" y1="130" x2="152" y2="130" />
      <path d="M 148 126 L 152 130 L 148 134" />
      {/* Y axis */}
      <line x1="30" y1="144" x2="30" y2="16" />
      <path d="M 26 20 L 30 16 L 34 20" />
      {/* Origin label */}
      <text
        x="22"
        y="142"
        fontSize="6"
        fontFamily="var(--font-mono)"
        fill="currentColor"
        stroke="none"
      >
        0
      </text>
      {/* X label */}
      <text
        x="148"
        y="124"
        fontSize="7"
        fontFamily="var(--font-display)"
        fontStyle="italic"
        fill="currentColor"
        stroke="none"
      >
        x
      </text>
      {/* Y label */}
      <text
        x="36"
        y="20"
        fontSize="7"
        fontFamily="var(--font-display)"
        fontStyle="italic"
        fill="currentColor"
        stroke="none"
      >
        y
      </text>
      {/* Parabola y = x² from (-4,16) scaled */}
      <path
        d="M 10 42 Q 30 134 50 130 Q 70 130 90 100 Q 110 50 130 22"
        strokeWidth="1.4"
      />
      {/* Highlighted point */}
      <circle cx="90" cy="100" r="2.6" fill="var(--color-amber)" stroke="none" />
      <circle cx="90" cy="100" r="5" strokeWidth="0.9" opacity="0.6" />
    </svg>
  );
}

/* ────────────────────────────  OPEN BOOK  ───────────────────────── */
export function OpenBook(props: DecorProps) {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true" {...baseStroke} {...props}>
      {/* Book spine curve */}
      <path d="M 110 18 Q 110 70, 110 124" opacity="0.7" />
      {/* Left page */}
      <path d="M 110 18 Q 60 14, 16 22 L 14 122 Q 60 114, 110 124 Z" />
      {/* Right page */}
      <path d="M 110 18 Q 160 14, 204 22 L 206 122 Q 160 114, 110 124 Z" />
      {/* Left page rules */}
      <g opacity="0.55" strokeWidth="0.75">
        <line x1="26" y1="38" x2="96" y2="36" />
        <line x1="26" y1="50" x2="96" y2="48" />
        <line x1="26" y1="62" x2="96" y2="60" />
        <line x1="26" y1="74" x2="80" y2="72" />
        <line x1="26" y1="86" x2="96" y2="84" />
        <line x1="26" y1="98" x2="70" y2="96" />
      </g>
      {/* Right page — an equation and a chart */}
      <g opacity="0.85" strokeWidth="0.9">
        <text
          x="124"
          y="46"
          fontSize="11"
          fontFamily="var(--font-display)"
          fontStyle="italic"
          fill="currentColor"
          stroke="none"
        >
          ∫ f(x) dx
        </text>
        {/* mini chart */}
        <line x1="124" y1="104" x2="196" y2="104" />
        <line x1="124" y1="104" x2="124" y2="66" />
        <path d="M 128 96 L 144 82 L 160 88 L 176 72 L 192 78" />
        <circle cx="176" cy="72" r="1.6" fill="var(--color-amber)" stroke="none" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────  PENCIL  ─────────────────────────── */
export function Pencil(props: DecorProps) {
  return (
    <svg viewBox="0 0 200 44" aria-hidden="true" {...baseStroke} {...props}>
      {/* Tip */}
      <path d="M 6 22 L 22 10 L 22 34 Z" />
      {/* Graphite */}
      <line x1="10" y1="22" x2="22" y2="22" strokeWidth="0.9" opacity="0.7" />
      {/* Wood collar */}
      <line x1="22" y1="10" x2="36" y2="10" />
      <line x1="22" y1="34" x2="36" y2="34" />
      <line x1="36" y1="10" x2="36" y2="34" />
      {/* Body */}
      <rect x="36" y="10" width="128" height="24" rx="1" />
      {/* Ferrule */}
      <rect x="164" y="8" width="20" height="28" rx="1.5" strokeWidth="1" />
      <line x1="170" y1="8" x2="170" y2="36" strokeWidth="0.7" opacity="0.5" />
      <line x1="178" y1="8" x2="178" y2="36" strokeWidth="0.7" opacity="0.5" />
      {/* Eraser */}
      <rect x="184" y="10" width="12" height="24" rx="2" />
      {/* Brand dash */}
      <line x1="52" y1="22" x2="84" y2="22" strokeWidth="0.7" opacity="0.55" />
    </svg>
  );
}

/* ─────────────────────  MATH SYMBOLS (SVG)  ─────────────────────── */
export function CircleDiagram(props: DecorProps) {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true" {...baseStroke} {...props}>
      <circle cx="70" cy="70" r="56" />
      {/* Radius */}
      <line x1="70" y1="70" x2="126" y2="70" />
      {/* Diameter */}
      <line x1="14" y1="70" x2="126" y2="70" strokeDasharray="2 3" opacity="0.5" />
      {/* Center */}
      <circle cx="70" cy="70" r="1.8" fill="currentColor" stroke="none" />
      {/* Label r */}
      <text
        x="96"
        y="66"
        fontSize="10"
        fontFamily="var(--font-display)"
        fontStyle="italic"
        fill="currentColor"
        stroke="none"
      >
        r
      </text>
      {/* Angle arc */}
      <path d="M 90 70 A 20 20 0 0 0 82 52" strokeWidth="0.9" />
      <text
        x="84"
        y="62"
        fontSize="7"
        fontFamily="var(--font-display)"
        fontStyle="italic"
        fill="var(--color-amber)"
        stroke="none"
      >
        θ
      </text>
    </svg>
  );
}
