import { ArrowLeft, Eye, EyeOff, type LucideIcon } from 'lucide-react';
import { useMemo, useState, type ComponentProps, type ReactNode } from 'react';
import { Link } from 'react-router';
import { UsizoMark } from '../brand/Logo';
import { PHOTOS, PHOTO_CREDITS, type PhotoName } from '../../lib/images';
import { NamedPhoto } from '../ui/photo';
import { Input } from '../ui/input';
import { cn } from '../ui/utils';

interface AuthShellProps {
  title: string;
  subtitle?: ReactNode;
  /** Where the back link goes, and what it says. Pass onBack for history navigation. */
  backTo?: string;
  backLabel?: string;
  onBack?: () => void;
  /** Wider card for forms with two-column rows. */
  wide?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  /** Background photograph (under the teal wash). */
  photo?: PhotoName;
}

/** Deterministic pseudo-random number in [0, 1) so the globe looks the same on every render. */
function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * The top of a globe rising from the bottom of the screen, covered in a
 * network of connected points: the "nexus" in the name.
 */
function NetworkGlobe() {
  const { nodes, links } = useMemo(() => {
    const cx = 720;
    const cy = 900;
    const r = 780;
    const lats = [26, 37, 48, 59, 70, 81];
    const rows = lats.map((lat, row) => {
      const count = Math.max(3, Math.round(13 * Math.cos((lat * Math.PI) / 180)));
      return Array.from({ length: count }, (_, i) => {
        const seed = row * 31 + i;
        const lon = -78 + (156 * (i + 0.5)) / count + (seeded(seed) - 0.5) * 9;
        const phi = ((lat + (seeded(seed + 500) - 0.5) * 6) * Math.PI) / 180;
        const lam = (lon * Math.PI) / 180;
        return {
          x: cx + r * Math.cos(phi) * Math.sin(lam),
          y: cy - r * Math.sin(phi),
          size: 2 + seeded(seed + 900) * 3.5,
          bright: seeded(seed + 1300) > 0.78,
        };
      });
    });

    const links: Array<[number, number, number, number]> = [];
    rows.forEach((row, ri) => {
      row.forEach((n, i) => {
        if (i < row.length - 1) links.push([n.x, n.y, row[i + 1].x, row[i + 1].y]);
        const above = rows[ri + 1];
        if (above) {
          const j = Math.min(above.length - 1, Math.round((i / row.length) * above.length));
          links.push([n.x, n.y, above[j].x, above[j].y]);
          if (j + 1 < above.length) links.push([n.x, n.y, above[j + 1].x, above[j + 1].y]);
        }
      });
    });
    return { nodes: rows.flat(), links };
  }, []);

  return (
    <svg
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 w-full h-[62vh] min-h-[340px] pointer-events-none"
    >
      <defs>
        <radialGradient id="globe-fill" cx="50%" cy="0%" r="75%">
          <stop offset="0%" stopColor="#1F8A8C" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#11656A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0A3A3E" stopOpacity="0" />
        </radialGradient>
        <filter id="globe-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <circle cx={720} cy={900} r={780} fill="url(#globe-fill)" />
      <circle cx={720} cy={900} r={780} fill="none" stroke="#3FA9A5" strokeOpacity={0.45} strokeWidth={1.2} />

      <g stroke="#3FA9A5" strokeOpacity={0.3} strokeWidth={0.9}>
        {links.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.size * 2.2} fill={n.bright ? '#BFF3EE' : '#3FA9A5'} opacity={0.55} filter="url(#globe-glow)" />
          <circle cx={n.x} cy={n.y} r={n.size} fill={n.bright ? '#ffffff' : '#7FD0CB'} />
        </g>
      ))}
    </svg>
  );
}

interface AuthInputProps extends ComponentProps<typeof Input> {
  icon?: LucideIcon;
}

/** Text field for the auth card: leading icon, and a show/hide toggle on passwords. */
export function AuthInput({ icon: Icon, type, className, ...props }: AuthInputProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/55 pointer-events-none" />
      )}
      <Input
        type={isPassword && visible ? 'text' : type}
        className={cn(
          'h-12 rounded-xl border-black/10 bg-white/80 text-foreground placeholder:text-foreground/45 focus-visible:border-[#11656A] focus-visible:ring-[#11656A]/20',
          Icon && 'pl-11',
          isPassword && 'pr-12',
          className,
        )}
        {...props}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-foreground/55 hover:text-foreground hover:bg-black/5 transition-colors"
        >
          {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
}

/**
 * Shared frame for the sign-in, registration and verification screens:
 * a glass card floating over a dark teal sky, with the network globe below.
 */
export default function AuthShell({
  title,
  subtitle,
  backTo = '/',
  backLabel = 'Back to home',
  onBack,
  wide = false,
  children,
  footer,
  photo = 'shopkeeper',
}: AuthShellProps) {
  const backClass = 'inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors';

  return (
    // "auth-light" flips the white-on-dark text used by the individual auth pages (see styles/theme.css).
    <div className="auth-light relative min-h-screen overflow-hidden bg-white text-foreground">
      {/* Real photograph in its natural colours, under a white veil so the dark text stays readable */}
      <NamedPhoto photo={PHOTOS[photo]} className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-white/65" />
      <NetworkGlobe />

      <div className="relative z-10 min-h-screen flex flex-col px-4 sm:px-8 py-6">
        <div className="flex items-center justify-between gap-4">
          {onBack ? (
            <button type="button" onClick={onBack} className={backClass}>
              <ArrowLeft className="w-4 h-4" />
              {backLabel}
            </button>
          ) : (
            <Link to={backTo} className={backClass}>
              <ArrowLeft className="w-4 h-4" />
              {backLabel}
            </Link>
          )}
          <p className="text-sm text-white/40">&copy; Usizo Nexus, 2026</p>
        </div>

        <div className="flex-1 flex items-center justify-center pt-16 pb-10">
          <div className={`relative w-full ${wide ? 'max-w-xl' : 'max-w-md'}`}>
            {/* The mark sits half on, half off the top edge of the card */}
            <Link
              to="/"
              aria-label="Usizo Nexus home"
              className="absolute left-1/2 -translate-x-1/2 -top-11 z-10 drop-shadow-[0_10px_24px_rgba(63,169,165,0.45)]"
            >
              <UsizoMark animated barColor="#11656A" className="h-[88px] w-auto" />
            </Link>

            <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/75 backdrop-blur-xl shadow-[0_40px_120px_-40px_rgba(10,58,62,0.45)] px-6 sm:px-10 pt-20 pb-9">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/60 blur-3xl pointer-events-none"
              />

              <div className="relative">
                <h1 className="text-center text-[1.7rem] sm:text-[1.8rem] font-semibold tracking-tight text-white">
                  {title}
                </h1>
                {subtitle && <p className="mt-2 text-center text-white/65">{subtitle}</p>}
                <div className="mt-8">{children}</div>
                {footer && (
                  <div className="mt-8 pt-6 border-t border-dashed border-white/15 text-center text-sm text-white/65">
                    {footer}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-white/40 space-y-1">
          <p>Protected by SentryID biometric verification</p>
          {PHOTO_CREDITS[photo] && <p className="text-[11px] text-white/30">{PHOTO_CREDITS[photo]}</p>}
        </div>
      </div>
    </div>
  );
}
