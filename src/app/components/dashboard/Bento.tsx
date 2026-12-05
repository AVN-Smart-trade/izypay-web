import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface BentoAction {
  label: string;
  icon: ReactNode;
  to: string;
  /** Kept for callers that still pass it; the chips use the brand palette. */
  color?: string;
}

interface BentoIntroProps {
  /** The figure shown in the white inset card. */
  stat: { label: string; value: ReactNode; note?: ReactNode; badge?: ReactNode; icon?: ReactNode; spark?: number[] };
  title: string;
  text: string;
  image: string;
  imageAlt?: string;
  cta?: { label: string; to: string };
  /** The dark card beside it. */
  panelTitle: string;
  panelText: string;
  eyebrow: string;
  actions: BentoAction[];
}

/** Area trend that fills the corner of the inset card, with a marker on the latest point. */
function CornerTrend({ data }: { data: number[] }) {
  const w = 200;
  const h = 150;
  const min = Math.min(...data);
  const range = Math.max(...data) - min || 1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, h - 14 - ((d - min) / range) * (h - 36)]);
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const [lx, ly] = pts[pts.length - 2] ?? pts[pts.length - 1];
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute right-0 bottom-0 w-[55%] h-full pointer-events-none"
    >
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="var(--brand-tint)" opacity={0.75} />
      <path d={line} fill="none" stroke="var(--brand-teal)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" opacity={0.5} />
      <circle cx={lx} cy={ly} r={5} fill="#fff" stroke="var(--brand-deep)" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The logo's bars, for inset cards whose figure has no series behind it. */
function CornerBars() {
  return (
    <div className="absolute right-5 bottom-5 flex items-end gap-2 h-[62%] pointer-events-none" aria-hidden="true">
      {[46, 73, 100, 73, 46].map((h, i) => (
        <span key={i} className="w-3 rounded-full bg-brand-tint" style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

/**
 * Two cards side by side: a pale card that pairs one headline figure with a
 * photo, and a dark card that carries the page's shortcuts.
 */
export function BentoIntro({
  stat,
  title,
  text,
  image,
  imageAlt = '',
  cta,
  panelTitle,
  panelText,
  eyebrow,
  actions,
}: BentoIntroProps) {
  return (
    <div className="grid xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5">
      {/* Pale card */}
      <section className="relative overflow-hidden rounded-[2.25rem] p-7 sm:p-9 min-h-[460px] flex flex-col justify-between gap-10 bg-[linear-gradient(135deg,#E6F5F3_0%,#CFEBE8_45%,#B4DEDA_100%)] text-brand-ink">
        <img
          src={image}
          alt={imageAlt}
          className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 rotate-6 w-[34%] max-w-[300px] aspect-[3/4] object-cover rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(10,58,62,0.55)] ring-4 ring-white/70"
        />

        <div className="relative overflow-hidden w-full max-w-[340px] rounded-[1.75rem] bg-white p-6 shadow-[0_18px_40px_-22px_rgba(10,58,62,0.35)]">
          {stat.spark && stat.spark.length > 1 ? <CornerTrend data={stat.spark} /> : <CornerBars />}
          <div className="relative">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <div className="mt-5 flex items-center gap-3">
              {stat.icon && (
                <span className="w-11 h-11 rounded-full bg-brand-tint text-brand-deep flex items-center justify-center flex-shrink-0">
                  {stat.icon}
                </span>
              )}
              <p className="font-display font-semibold text-4xl leading-none tracking-tight">{stat.value}</p>
            </div>
            <p className="mt-4 text-sm font-medium flex items-center gap-2 flex-wrap">
              {stat.note}
              {stat.badge && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-deep text-white">{stat.badge}</span>
              )}
            </p>
          </div>
        </div>

        <div className="relative max-w-md md:max-w-[55%]">
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight">{title}</h2>
          <p className="mt-3 text-brand-ink/75 leading-relaxed">{text}</p>
          {cta && (
            <Link
              to={cta.to}
              className="mt-5 inline-flex items-center gap-2 h-11 px-5 rounded-full bg-brand-deep text-white text-sm font-semibold hover:bg-brand-teal transition-colors"
            >
              {cta.label} <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </section>

      {/* Dark card */}
      <section className="relative overflow-hidden rounded-[2.25rem] p-7 sm:p-9 min-h-[460px] flex flex-col justify-between gap-10 text-white bg-[radial-gradient(120%_90%_at_100%_0%,#15595E_0%,#0A3A3E_55%,#072C2F_100%)]">
        <div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight">{panelTitle}</h2>
          <p className="mt-4 text-white/80 leading-relaxed">{panelText}</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">{eyebrow}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className="flex items-center gap-3 px-4 py-4 rounded-2xl bg-white/[0.07] border border-white/[0.06] text-white/85 hover:bg-white/[0.14] hover:text-white transition-colors"
              >
                <span className="text-white/70 flex-shrink-0">{a.icon}</span>
                <span className="text-sm font-medium truncate">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

interface PhotoBandProps {
  title: string;
  text: string;
  image: string;
  imageAlt?: string;
  cta?: { label: string; to: string };
}

/** Full-width steel card: a large heading on the left, a photo set into the right. */
export function PhotoBand({ title, text, image, imageAlt = '', cta }: PhotoBandProps) {
  return (
    <section className="relative overflow-hidden rounded-[2.25rem] grid lg:grid-cols-[minmax(0,1fr)_minmax(0,45%)] text-white bg-[linear-gradient(120deg,#4A6572_0%,#55707D_45%,#3D5561_100%)]">
      <div className="p-7 sm:p-9 flex flex-col justify-end min-h-[240px] lg:min-h-[340px]">
        <h2 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.08] tracking-tight max-w-lg">{title}</h2>
        <p className="mt-4 text-white/80 max-w-md leading-relaxed">{text}</p>
        {cta && (
          <Link
            to={cta.to}
            className="mt-6 self-start inline-flex items-center gap-2 h-11 px-5 rounded-full bg-brand-tint text-brand-deep text-sm font-semibold hover:bg-white transition-colors"
          >
            {cta.label} <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="px-7 sm:px-9 lg:pl-0 lg:pr-9 lg:pt-9">
        {/* The frame sets the height; the photo fills it, so a tall photo can't stretch the card. */}
        <div className="relative h-[240px] lg:h-full lg:min-h-[300px] overflow-hidden rounded-t-[2rem] bg-brand-deep">
          <img src={image} alt={imageAlt} className="absolute inset-0 w-full h-full object-cover object-[center_30%]" />
        </div>
      </div>
    </section>
  );
}
