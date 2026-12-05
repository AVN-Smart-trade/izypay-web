import type { SVGProps } from 'react';

/**
 * Usizo Nexus brand marks, drawn as SVG so they stay sharp at any size
 * and can be recoloured for dark surfaces.
 *
 * tone="color"  -> teal + steel, for light backgrounds
 * tone="light"  -> white + steel, for dark teal backgrounds
 */
type Tone = 'color' | 'light';

const TEAL = '#11656A';
const STEEL = '#BCC5CC';

const BARS: Array<{ x: number; y: number; h: number }> = [
  { x: 0, y: 25.6, h: 43.8 },
  { x: 21.65, y: 12.8, h: 69.4 },
  { x: 43.3, y: 0, h: 43.8 },
  { x: 43.3, y: 51.2, h: 43.8 },
  { x: 64.95, y: 12.8, h: 69.4 },
  { x: 86.6, y: 25.6, h: 43.8 },
];

interface MarkProps extends Omit<SVGProps<SVGSVGElement>, 'color'> {
  tone?: Tone;
  /** Plays the bars-rise animation once on mount. */
  animated?: boolean;
  /** Overrides the tone's fill colour. */
  barColor?: string;
}

export function UsizoMark({ tone = 'color', animated = false, barColor, className, ...rest }: MarkProps) {
  const fill = barColor ?? (tone === 'light' ? '#ffffff' : TEAL);
  return (
    <svg
      viewBox="0 0 100 95"
      role="img"
      aria-label="Usizo Nexus"
      className={className}
      {...rest}
    >
      {BARS.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width={13.4}
          height={b.h}
          rx={1.3}
          fill={fill}
          className={animated ? 'usizo-bar' : undefined}
          style={animated ? { animationDelay: `${i * 70}ms` } : undefined}
        />
      ))}
    </svg>
  );
}

const U_PATH = 'M23,0 V147 A23,23 0 0 0 46,170 H147 A23,23 0 0 0 170,147 V0';
const S_PATH =
  'M193,23 H46 A23,23 0 0 0 23,46 V73.5 A23,23 0 0 0 46,96.5 H147 A23,23 0 0 1 170,119.5 V147 A23,23 0 0 1 147,170 H0';
const Z_PATH =
  'M0,23 H147 A23,23 0 0 1 170,46 V73.5 A23,23 0 0 1 147,96.5 H46 A23,23 0 0 0 23,119.5 V147 A23,23 0 0 0 46,170 H193';
const E_PATH =
  'M193,170 H46 A23,23 0 0 1 23,147 V46 A23,23 0 0 1 46,23 H147 A23,23 0 0 1 170,46 V73.5 A23,23 0 0 1 147,96.5 H23';

interface WordmarkProps extends Omit<SVGProps<SVGSVGElement>, 'color'> {
  tone?: Tone;
}

export function UsizoWordmark({ tone = 'color', className, ...rest }: WordmarkProps) {
  const usizo = STEEL;
  const nexus = tone === 'light' ? '#ffffff' : TEAL;
  const stroke = { fill: 'none', strokeWidth: 46 } as const;
  return (
    <svg
      viewBox="0 0 2045 193"
      role="img"
      aria-label="Usizo Nexus"
      className={className}
      {...rest}
    >
      {/* USIZO */}
      <g stroke={usizo} {...stroke}>
        <path d={U_PATH} />
        <path d={S_PATH} transform="translate(220 0)" />
        <path d="M23,0 V193" transform="translate(440 0)" />
        <path d={Z_PATH} transform="translate(513 0)" />
        <rect x={756} y={23} width={147} height={147} rx={23} />
      </g>
      {/* NEXUS */}
      <g fill={nexus}>
        <polygon
          transform="translate(959 0)"
          points="0,0 67,0 146,137 146,0 193,0 193,193 125,193 46,56 46,193 0,193"
        />
        <g transform="translate(1399 0)">
          <polygon points="0,0 58,0 207,193 149,193" />
          <polygon points="149,0 207,0 58,193 0,193" />
        </g>
      </g>
      <g stroke={nexus} {...stroke}>
        <path d={E_PATH} transform="translate(1179 0)" />
        <path d={U_PATH} transform="translate(1632 0)" />
        <path d={S_PATH} transform="translate(1852 0)" />
      </g>
    </svg>
  );
}

interface LogoProps {
  tone?: Tone;
  /** Height of the wordmark in px; the mark scales with it. */
  size?: number;
  tagline?: boolean;
  animated?: boolean;
  className?: string;
}

/** Full lockup: bar mark + wordmark, with the optional tagline beneath. */
export function UsizoLogo({ tone = 'color', size = 18, tagline = false, animated = false, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: size * 0.5 }}>
      <UsizoMark tone={tone} animated={animated} style={{ height: size * 1.9, width: 'auto' }} />
      <span className="flex flex-col" style={{ gap: size * 0.32 }}>
        <UsizoWordmark tone={tone} style={{ height: size, width: 'auto' }} />
        {tagline && (
          <span
            className="font-display font-semibold leading-none"
            style={{
              fontSize: Math.max(10, size * 0.62),
              color: tone === 'light' ? 'rgba(255,255,255,0.72)' : TEAL,
            }}
          >
            shaping whats next
          </span>
        )}
      </span>
    </span>
  );
}

export default UsizoLogo;
