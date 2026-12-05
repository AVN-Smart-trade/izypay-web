import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

type Tone = 'teal' | 'green' | 'blue' | 'steel';

interface ActionTile {
  title: string;
  text: string;
  icon: ReactNode;
  tone?: Tone;
  /** Either a route to open, or a handler to run. */
  to?: string;
  onClick?: () => void;
}

interface ActionTilesProps {
  title?: string;
  subtitle?: string;
  actions: ActionTile[];
  /** Optional control on the right of the heading, e.g. a "See all" link. */
  aside?: ReactNode;
}

const TONES: Record<Tone, { badge: string; wash: string; border: string; glow: string }> = {
  teal: {
    badge: 'bg-brand-deep',
    wash: 'from-white/80 via-[#E6F5F3]/80 to-[#BFE4E0]/80',
    border: 'border-[#3FA9A5]/35',
    glow: 'shadow-[0_18px_36px_-22px_rgba(17,101,106,0.55)]',
  },
  green: {
    badge: 'bg-[#1E8E5A]',
    wash: 'from-white/80 via-[#E8F6EE]/80 to-[#C4E8D3]/80',
    border: 'border-[#1E8E5A]/30',
    glow: 'shadow-[0_18px_36px_-22px_rgba(30,142,90,0.5)]',
  },
  blue: {
    badge: 'bg-[#2F5F8A]',
    wash: 'from-white/80 via-[#E9F1F8]/80 to-[#C5D9EC]/80',
    border: 'border-[#4F86A6]/35',
    glow: 'shadow-[0_18px_36px_-22px_rgba(47,95,138,0.5)]',
  },
  steel: {
    badge: 'bg-[#55707D]',
    wash: 'from-white/80 via-[#EDF1F3]/80 to-[#CDD6DC]/80',
    border: 'border-[#8FA1AC]/45',
    glow: 'shadow-[0_18px_36px_-22px_rgba(85,112,125,0.55)]',
  },
};

const ORDER: Tone[] = ['teal', 'green', 'blue', 'steel'];

/** A headed row of glass tiles, each one action: icon badge, name, a line of help, chevron. */
export default function ActionTiles({
  title = 'Quick actions',
  subtitle = 'Get things done, fast and securely.',
  actions,
  aside,
}: ActionTilesProps) {
  return (
    <section className="dash-card">
      <div className="flex items-center justify-between gap-4">
        <div className="border-l-4 border-brand-deep pl-4">
          <h3 className="font-display font-semibold text-2xl leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {aside}
      </div>

      <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {actions.map((a, i) => {
          const tone = TONES[a.tone ?? ORDER[i % ORDER.length]];
          const className = `group w-full text-left flex items-center gap-4 p-4 rounded-3xl border backdrop-blur-md bg-gradient-to-br transition-transform hover:-translate-y-0.5 ${tone.wash} ${tone.border} ${tone.glow}`;
          const body = (
            <>
              <span className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-white ${tone.badge}`}>
                {a.icon}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-display font-semibold text-lg leading-tight truncate">{a.title}</span>
                <span className="block text-sm text-muted-foreground truncate">{a.text}</span>
              </span>
              <span className="w-8 h-8 rounded-full bg-white/70 flex items-center justify-center flex-shrink-0 transition-transform group-hover:translate-x-0.5">
                <ChevronRight className="w-4 h-4" />
              </span>
            </>
          );
          return a.to ? (
            <Link key={a.title} to={a.to} className={className}>
              {body}
            </Link>
          ) : (
            <button key={a.title} type="button" onClick={a.onClick} className={className}>
              {body}
            </button>
          );
        })}
      </div>
    </section>
  );
}
