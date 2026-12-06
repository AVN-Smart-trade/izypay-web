import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bike,
  ChevronDown,
  CreditCard,
  Landmark,
  Menu,
  QrCode,
  Quote,
  Repeat,
  Shield,
  ShoppingBasket,
  Store,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { UsizoLogo } from '../components/brand/Logo';
import { Button } from '../components/ui/button';
import { ABOUT_IMAGE, HERO_IMAGE } from '../lib/images';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#products', label: 'Products' },
  { href: '#about', label: 'About us' },
  { href: '#portals', label: 'Portals' },
  { href: '#contact', label: 'Contact us' },
];

const products = [
  {
    icon: CreditCard,
    name: 'IzyPay Wallet',
    desc: 'Hold USD, ZiG and DAC in one account. Pay merchants, save, and build a Trust Score that unlocks credit.',
  },
  {
    icon: ArrowLeftRight,
    name: 'P2P Transfer',
    desc: 'Send money to anyone on the network in seconds, in any currency, with no transfer fee.',
  },
  {
    icon: Repeat,
    name: 'SmartBarter',
    desc: 'Register grain, livestock or goods and receive Digital Asset Credits. 1 DAC = 1 USD, backed by real stock.',
  },
];

const features = [
  { icon: Store, title: 'Vendor storefronts', desc: 'Stock, orders and payments in one place, for a market stall or a wholesaler.' },
  { icon: Shield, title: 'Escrow on every order', desc: 'Payment is held until the buyer confirms delivery, then released.' },
  { icon: BadgeCheck, title: 'SentryID identity', desc: 'Biometric sign-up and a Trust Score from 0 to 1000.' },
  { icon: QrCode, title: 'Scan and shop', desc: 'Customers scan a product code and pay at the shelf.' },
  { icon: Users, title: 'Group buying', desc: 'Neighbours pool their orders to reach wholesale prices.' },
  { icon: BarChart3, title: 'Revenue split', desc: 'Each payment is divided automatically between partners.' },
  { icon: TrendingUp, title: 'ZivaAI analytics', desc: 'Demand forecasts drawn from your own sales history.' },
  { icon: Wallet, title: 'Live conversion', desc: 'Move between USD, ZiG and DAC at the current rate.' },
  { icon: Landmark, title: 'Government reporting', desc: 'Real-time monitoring and RBZ-ready financial reports.' },
];

const portals = [
  { icon: ShoppingBasket, title: 'Customers', path: '/customer', desc: 'Shop the marketplace, join group deals and pay by QR.' },
  { icon: Store, title: 'Vendors', path: '/vendor', desc: 'Run a storefront, manage orders and buy from suppliers.' },
  { icon: Bike, title: 'Field agents', path: '/agent', desc: 'Onboard vendors, manage a territory and track commission.' },
  { icon: Landmark, title: 'Government', path: '/government', desc: 'Monitor activity, review alerts and download reports.' },
];

const stats = [
  { value: '240', label: 'Active users' },
  { value: '384', label: 'Active vendors' },
  { value: '$2800', label: 'Transaction volume' },
  { value: '10', label: 'Provinces covered' },
];

const eyebrow = 'font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary';
const sectionTitle = 'font-display font-bold uppercase tracking-tight text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]';

/** Fades and lifts content in once as it scrolls into view. Shows immediately for reduced-motion users. */
function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth in-page anchors, restored when leaving the page and skipped for reduced-motion users.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.style.scrollBehavior = 'smooth';
    return () => {
      root.style.scrollBehavior = previous;
    };
  }, []);

  return (
    <div id="home" className="min-h-screen bg-white text-foreground overflow-x-hidden antialiased">
      <a
        href="#products"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Navbar */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? 'border-border bg-white/80 shadow-[0_8px_30px_-18px_rgba(14,42,46,0.35)] backdrop-blur-xl' : 'border-transparent bg-white'
        }`}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-8 ${scrolled ? 'h-16' : 'h-20'}`}>
          <Link to="/" aria-label="Usizo Nexus home" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50">
            <UsizoLogo size={13} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 text-[15px] font-medium text-gray-600 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" className="font-semibold">
                Log in
              </Button>
            </Link>
            <Link to="/register" className="hidden sm:block">
              <Button className="rounded-full px-6 font-semibold shadow-md shadow-primary/25 transition-transform hover:-translate-y-0.5">Sign up</Button>
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <nav aria-label="Mobile" className="min-h-0 overflow-hidden border-t border-border bg-white">
            <div className="flex flex-col px-5 py-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-base font-medium text-gray-700 hover:bg-primary/5 hover:text-primary">
                  {l.label}
                </a>
              ))}
              <Link to="/register" onClick={() => setMenuOpen(false)} className="mt-2 pb-2 sm:hidden">
                <Button className="w-full rounded-full font-semibold">Sign up</Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero: photo under the teal wash, everything centred */}
      <section className="relative isolate">
        <img src={HERO_IMAGE} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-brand-teal/80 mix-blend-multiply" />
        <div className="absolute inset-0 -z-10 bg-brand-deep/45" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-deep/50 to-transparent" />

        <div className="mx-auto max-w-4xl px-5 pb-40 pt-24 text-center text-white sm:px-8 sm:pb-48 sm:pt-32">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white/90 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Marketplace · Wallet · Escrow
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              We help your business trade
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              Usizo Nexus gives vendors, customers and field agents across Zimbabwe one place to sell, pay and get paid: a marketplace with
              escrow, a three-currency wallet and fee-free transfers.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#products">
                <Button
                  size="lg"
                  className="h-14 rounded-2xl bg-white px-10 font-display text-base font-semibold uppercase tracking-wider text-brand-teal shadow-xl shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  Learn more
                </Button>
              </a>
              <Link to="/register">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-2xl border-white/50 bg-white/5 px-10 font-display text-base font-semibold uppercase tracking-wider text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
                >
                  Create account
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>

        <a
          href="#products"
          aria-label="Scroll to products"
          className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-white/70 transition-colors hover:text-white sm:block"
        >
          <ChevronDown className="h-6 w-6 animate-bounce motion-reduce:animate-none" />
        </a>
      </section>

      {/* Stats strip overlapping the hero edge */}
      <section aria-label="Platform at a glance" className="relative z-10 -mt-24 px-5 sm:-mt-28 sm:px-8">
        <Reveal>
          <dl className="mx-auto grid max-w-5xl grid-cols-2 divide-y divide-gray-100 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_30px_60px_-30px_rgba(14,42,46,0.45)] md:grid-cols-4 md:divide-x md:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-7 text-center">
                <dd className="font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">{s.value}</dd>
                <dt className="mt-1 text-sm text-gray-500">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Our products */}
      <section id="products" className="scroll-mt-24 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className={eyebrow}>What we offer</p>
            <h2 className={`${sectionTitle} mt-3`}>Our products</h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {products.map(({ icon: Icon, name, desc }, i) => (
              <Reveal key={name} delay={i * 90}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_28px_50px_-28px_rgba(14,42,46,0.35)]">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="relative mt-6 font-display text-lg font-semibold uppercase tracking-wider text-foreground">{name}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-gray-500">{desc}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={(i % 3) * 70}>
                <div className="group flex h-full items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-5 transition-all duration-300 hover:border-primary/20 hover:bg-white hover:shadow-lg hover:shadow-primary/5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-semibold">{title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-gray-500">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About us: solid teal band, copy left, rounded photo right */}
      <section id="about" className="relative scroll-mt-24 overflow-hidden bg-primary text-white">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Who we are</p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">About us</h2>
            <p className="mt-6 leading-relaxed text-white/85">
              Usizo Nexus is a digital commerce and payments platform built for Zimbabwe. We connect informal traders, established businesses and
              their customers on one network, with identity verification and escrow built in so that people who have never met can trade with
              confidence.
            </p>
            <p className="mt-4 leading-relaxed text-white/85">
              58% of the vendors on the platform are women-owned businesses, and 42% are run by entrepreneurs under 35.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <dd className="font-display text-4xl font-bold">58%</dd>
                <dt className="mt-1 text-sm text-white/75">Women-owned vendors</dt>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <dd className="font-display text-4xl font-bold">42%</dd>
                <dt className="mt-1 text-sm text-white/75">Entrepreneurs under 35</dt>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2.75rem] bg-white/10" />
              <img
                src={ABOUT_IMAGE}
                alt="A market vendor at her stall"
                className="relative h-[300px] w-full rounded-[2.5rem] bg-brand-deep object-cover shadow-2xl shadow-black/25 sm:h-[420px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 sm:py-28">
        <Reveal>
          <figure className="relative mx-auto max-w-3xl rounded-[2rem] border border-gray-100 bg-gray-50/70 px-6 py-14 text-center sm:px-14">
            <span className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
              <Quote className="h-6 w-6" />
            </span>
            <blockquote className="text-balance font-display text-2xl font-semibold leading-snug sm:text-3xl">
              "Finally, a platform built for us."
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-white">SM</span>
              <span className="text-left">
                <span className="block font-semibold text-primary">Sithembile M.</span>
                <span className="block text-sm text-gray-500">Vendor, Bulawayo</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Portals */}
      <section id="portals" className="scroll-mt-24 bg-gray-50 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className={eyebrow}>Get started</p>
            <h2 className={`${sectionTitle} mt-3`}>Choose your portal</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portals.map(({ icon: Icon, title, path, desc }, i) => (
              <Reveal key={title} delay={i * 80}>
                <Link
                  to={path}
                  className="group flex h-full flex-col rounded-3xl border border-transparent bg-white p-7 shadow-[0_14px_36px_-18px_rgba(14,42,46,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_28px_50px_-24px_rgba(14,42,46,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-wider">{title}</h3>
                  <p className="mb-6 mt-2 flex-1 text-sm leading-relaxed text-gray-500">{desc}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Open portal
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-primary text-white">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-brand-deep/40 blur-3xl" />
        <Reveal>
          <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24">
            <h2 className="font-display text-3xl font-bold uppercase leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">Open your free account</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">No monthly fees and no charge for transfers between people.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/register">
                <Button
                  size="lg"
                  className="h-14 gap-2 rounded-2xl bg-white px-10 font-display text-base font-semibold uppercase tracking-wider text-brand-teal shadow-xl shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  Sign up <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-2xl border-white/50 bg-transparent px-10 font-display text-base font-semibold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  Log in
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="bg-brand-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row">
          <UsizoLogo tone="light" size={14} tagline />
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-brand-steel">
            <Link to="/register" className="transition-colors hover:text-white">For vendors</Link>
            <Link to="/register" className="transition-colors hover:text-white">For customers</Link>
            <Link to="/agent" className="transition-colors hover:text-white">Field agents</Link>
            <Link to="/government" className="transition-colors hover:text-white">Government</Link>
            <Link to="/admin" className="transition-colors hover:text-white">Admin</Link>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-sm text-brand-steel/70 sm:flex-row sm:px-8">
            <p>&copy; 2026 Usizo Nexus</p>
            <p className="flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4" /> RBZ compliant
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
