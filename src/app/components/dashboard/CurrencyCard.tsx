import { Eye, EyeOff } from 'lucide-react';
import type { ReactNode } from 'react';
import { UsizoMark, UsizoWordmark } from '../brand/Logo';

type Finish = 'silver' | 'teal' | 'tint';

interface CurrencyCardProps {
  /** Currency code shown in the bottom-right corner, e.g. "USD". */
  currency: string;
  /** Already-formatted balance, e.g. "$ 245.50". */
  balance: ReactNode;
  holder: string;
  /** Small labelled figures along the bottom, e.g. Available / Escrow. */
  details?: Array<{ label: string; value: ReactNode }>;
  caption?: string;
  finish?: Finish;
  hidden?: boolean;
  onToggleHidden?: () => void;
}

const FINISHES: Record<Finish, { card: string; text: string; muted: string; logo: 'color' | 'light'; arc: string; ring: string }> = {
  silver: {
    card: 'bg-[linear-gradient(135deg,#F4F6F7_0%,#D5DBDF_38%,#BCC5CC_70%,#DDE3E7_100%)]',
    text: 'text-brand-ink',
    muted: 'text-brand-ink/60',
    logo: 'color',
    arc: 'rgba(255,255,255,0.35)',
    ring: 'ring-white/60',
  },
  teal: {
    card: 'bg-[linear-gradient(135deg,#15595E_0%,#0A3A3E_55%,#072C2F_100%)]',
    text: 'text-white',
    muted: 'text-white/60',
    logo: 'light',
    arc: 'rgba(127,208,203,0.12)',
    ring: 'ring-[#3FA9A5]/40',
  },
  tint: {
    card: 'bg-[linear-gradient(135deg,#E6F5F3_0%,#CFEBE8_45%,#A9D9D4_100%)]',
    text: 'text-brand-ink',
    muted: 'text-brand-ink/60',
    logo: 'color',
    arc: 'rgba(255,255,255,0.4)',
    ring: 'ring-white/60',
  },
};

/** Gold contact chip, as on a bank card. */
function Chip() {
  return (
    <svg viewBox="0 0 50 38" className="w-12 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="chip-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3DC8B" />
          <stop offset="0.5" stopColor="#D2A63C" />
          <stop offset="1" stopColor="#EFD27A" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="49" height="37" rx="7" fill="url(#chip-gold)" stroke="#8F6B1A" strokeOpacity="0.6" />
      <g fill="none" stroke="#8F6B1A" strokeOpacity="0.65" strokeWidth="1">
        <path d="M0 13h16M0 25h16M34 13h16M34 25h16" />
        <path d="M16 0v10c0 3 3 4 3 9s-3 6-3 9v10M34 0v10c0 3-3 4-3 9s3 6 3 9v10" />
      </g>
    </svg>
  );
}

/**
 * A wallet balance drawn as a bank card: brand top-left, chip, the balance
 * where a card number would sit, holder bottom-left, currency bottom-right.
 */
export default function CurrencyCard({
  currency,
  balance,
  holder,
  details = [],
  caption,
  finish = 'silver',
  hidden = false,
  onToggleHidden,
}: CurrencyCardProps) {
  const f = FINISHES[finish];
  const mask = '••••••';

  return (
    <article
      className={`relative isolate overflow-hidden rounded-[1.75rem] aspect-[1.586] min-h-[230px] w-full p-6 sm:p-7 flex flex-col justify-between ring-1 ${f.ring} ${f.card} ${f.text} shadow-[0_30px_60px_-28px_rgba(17,101,106,0.6),0_10px_24px_-14px_rgba(47,163,159,0.45)]`}
    >
      {/* Embossed arcs, like the guilloche on a real card */}
      <svg viewBox="0 0 400 252" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 -z-10 w-full h-full">
        <circle cx="330" cy="40" r="170" fill="none" stroke={f.arc} strokeWidth="46" />
        <circle cx="390" cy="250" r="150" fill="none" stroke={f.arc} strokeWidth="38" />
      </svg>

      <header className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2.5">
          <UsizoMark tone={f.logo} className="h-8 w-auto" />
          <UsizoWordmark tone={f.logo} className="h-3 w-auto" />
        </span>
        <span className="flex items-center gap-2">
          <span className={`text-sm font-medium ${f.muted}`}>{currency} wallet</span>
          {onToggleHidden && (
            <button
              type="button"
              onClick={onToggleHidden}
              aria-label={hidden ? 'Show balances' : 'Hide balances'}
              aria-pressed={hidden}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors"
            >
              {hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
        </span>
      </header>

      <div>
        <Chip />
        <p className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-wide leading-none">
          {hidden ? mask : balance}
        </p>
      </div>

      <footer className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-medium text-lg leading-tight truncate">{holder}</p>
          {caption && <p className={`text-xs mt-0.5 truncate ${f.muted}`}>{caption}</p>}
        </div>
        <div className="flex items-end gap-5 flex-shrink-0">
          {details.map((d) => (
            <div key={d.label} className="text-right">
              <p className={`text-[10px] uppercase tracking-wider leading-tight ${f.muted}`}>{d.label}</p>
              <p className="text-sm font-semibold">{hidden ? mask : d.value}</p>
            </div>
          ))}
          <p className="font-display font-bold italic text-2xl leading-none tracking-tight">{currency}</p>
        </div>
      </footer>
    </article>
  );
}
