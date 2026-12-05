import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  badge?: ReactNode;
  icon?: ReactNode;
  /** Dark card: the one figure in a row that should stand out. */
  filled?: boolean;
  /** Pale teal card, for a second level of emphasis. */
  tint?: boolean;
  /** Shows the brand bar motif in the top-right corner. */
  bars?: boolean;
  /** A real data series to draw as a small trend line. */
  spark?: number[];
  onClick?: () => void;
}

// Bar heights follow the rhythm of the logo mark.
const BAR_HEIGHTS = [46, 73, 100, 73, 46];

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null;
  const w = 112;
  const h = 48;
  const min = Math.min(...data);
  const range = Math.max(...data) - min || 1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, h - 4 - ((d - min) / range) * (h - 8)]);
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-28 h-12" aria-hidden="true">
      <path d={`${line} L${w},${h} L0,${h} Z`} fill={color} opacity={0.12} />
      <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TONES = {
  white: {
    card: '',
    muted: 'text-muted-foreground',
    icon: 'bg-brand-deep text-white',
    badge: 'bg-brand-tint text-brand-deep',
    barTrack: 'bg-primary/10',
    barFill: 'bg-primary',
    spark: 'var(--brand-teal)',
  },
  tint: {
    card: 'bg-brand-tint text-brand-ink',
    muted: 'text-brand-ink/65',
    icon: 'bg-brand-deep text-white',
    badge: 'bg-white/70 text-brand-deep',
    barTrack: 'bg-brand-deep/10',
    barFill: 'bg-brand-deep',
    spark: 'var(--brand-deep)',
  },
  dark: {
    card: 'bg-brand-deep text-white',
    muted: 'text-white/65',
    icon: 'bg-brand-tint text-brand-deep',
    badge: 'bg-white/12 text-white',
    barTrack: 'bg-white/15',
    barFill: 'bg-brand-tint',
    spark: '#ffffff',
  },
} as const;

/**
 * A figure with its name and a line of context, laid out like a poster:
 * icon badge at the top, the number large, the label beneath it.
 */
export default function StatCard({ label, value, sub, badge, icon, filled, tint, bars, spark, onClick }: StatCardProps) {
  const tone = TONES[filled ? 'dark' : tint ? 'tint' : 'white'];
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      onClick={onClick}
      className={`dash-card flex flex-col justify-between gap-8 text-left w-full min-h-[212px] ${tone.card} ${
        onClick ? 'cursor-pointer transition-transform hover:-translate-y-0.5' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3 w-full">
        <span className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${tone.icon}`}>
          {icon}
        </span>

        {spark ? (
          <Sparkline data={spark} color={tone.spark} />
        ) : bars ? (
          <div className="flex items-end gap-1.5 h-12" aria-hidden="true">
            {BAR_HEIGHTS.map((h, i) => (
              <span key={i} className={`relative w-1.5 h-full rounded-full ${tone.barTrack}`}>
                <span className={`absolute bottom-0 inset-x-0 rounded-full ${tone.barFill}`} style={{ height: `${h}%` }} />
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="min-w-0 w-full">
        <div className="flex items-center gap-3 flex-wrap">
          <p className="font-display font-semibold text-4xl leading-none tracking-tight">{value}</p>
          {badge && (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${tone.badge}`}>
              {badge}
            </span>
          )}
        </div>
        <p className="mt-3 text-lg font-medium leading-snug">{label}</p>
        {sub && <p className={`mt-1 text-sm ${tone.muted}`}>{sub}</p>}
      </div>
    </Tag>
  );
}
