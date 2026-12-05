import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bike,
  CreditCard,
  Landmark,
  QrCode,
  Repeat,
  Shield,
  ShoppingBasket,
  Store,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router';
import { UsizoLogo } from '../components/brand/Logo';
import { Button } from '../components/ui/button';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1662831328216-2c14f3c61939?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxaaW1iYWJ3ZSUyMEhhcmFyZSUyMHNreWxpbmUlMjBjaXR5fGVufDF8fHx8MTc3MjQ5NTU1MXww&ixlib=rb-4.1.0&q=80&w=1600';
const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1751130562241-3323a0362831?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBtYXJrZXQlMjB2ZW5kb3IlMjBlbnRyZXByZW5ldXJ8ZW58MXx8fHwxNzcyNDk1NTUyfDA&ixlib=rb-4.1.0&q=80&w=1080';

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
  { value: '24,567', label: 'Active users' },
  { value: '3,842', label: 'Active vendors' },
  { value: '$2.8M+', label: 'Transaction volume' },
  { value: '10', label: 'Provinces covered' },
];

const sectionTitle = 'font-display font-bold uppercase tracking-wide text-3xl sm:text-4xl text-center';

export default function Landing() {
  return (
    <div id="home" className="min-h-screen bg-white text-foreground overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Usizo Nexus home">
            <UsizoLogo size={13} />
          </Link>
          <nav className="hidden md:flex items-center gap-9 text-[15px] font-medium text-gray-600">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#about" className="hover:text-primary transition-colors">About us</a>
            <a href="#portals" className="hover:text-primary transition-colors">Portals</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact us</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" className="font-semibold">Log in</Button>
            </Link>
            <Link to="/register" className="hidden sm:block">
              <Button className="font-semibold rounded-full px-6">Sign up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero: photo under a teal wash, everything centred */}
      <section className="relative isolate">
        <img src={HERO_IMAGE} alt="" className="absolute inset-0 -z-20 w-full h-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-brand-teal/80 mix-blend-multiply" />
        <div className="absolute inset-0 -z-10 bg-brand-deep/45" />

        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-28 sm:py-36 text-center text-white">
          <h1 className="font-display font-bold uppercase tracking-wide text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            We help your business trade
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            Usizo Nexus gives vendors, customers and field agents across Zimbabwe one place to sell, pay and
            get paid: a marketplace with escrow, a three-currency wallet and fee-free transfers.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#products">
              <Button
                size="lg"
                className="h-14 px-10 rounded-2xl bg-white text-brand-teal hover:bg-white/90 font-display font-semibold uppercase tracking-wider text-base shadow-xl shadow-black/20"
              >
                Learn more
              </Button>
            </a>
            <Link to="/register">
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-10 rounded-2xl bg-transparent border-white/50 text-white hover:bg-white/10 hover:text-white font-display font-semibold uppercase tracking-wider text-base"
              >
                Create account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Our products: tall rounded cards with the icon badge riding the top edge */}
      <section id="products" className="py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className={sectionTitle}>Our products</h2>
          <div className="mt-20 grid md:grid-cols-3 gap-x-8 gap-y-16">
            {products.map(({ icon: Icon, name, desc }) => (
              <div key={name} className="relative bg-gray-100 rounded-[2.5rem] px-8 pt-16 pb-10 text-center">
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center ring-8 ring-white">
                  <Icon className="w-8 h-8" />
                </span>
                <h3 className="font-display font-semibold uppercase tracking-wider text-lg text-gray-600">{name}</h3>
                <p className="mt-4 text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="font-semibold">{title}</h4>
                  <p className="mt-1 text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About us: solid teal band, copy left, rounded photo right */}
      <section id="about" className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="font-display font-bold uppercase tracking-wide text-3xl sm:text-4xl">About us</h2>
            <p className="mt-6 text-white/85 leading-relaxed">
              Usizo Nexus is a digital commerce and payments platform built for Zimbabwe. We connect informal
              traders, established businesses and their customers on one network, with identity verification
              and escrow built in so that people who have never met can trade with confidence.
            </p>
            <p className="mt-4 text-white/85 leading-relaxed">
              58% of the vendors on the platform are women-owned businesses, and 42% are run by entrepreneurs
              under 35.
            </p>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display font-bold text-2xl sm:text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-xs text-white/70">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={ABOUT_IMAGE}
            alt="A market vendor at her stall"
            className="w-full h-[380px] object-cover rounded-[2.5rem] bg-brand-deep"
          />
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <figure className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <span className="mx-auto w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-2xl">
            SM
          </span>
          <blockquote className="mt-8 font-display font-semibold text-2xl sm:text-3xl leading-snug">
            "Finally, a platform built for us."
          </blockquote>
          <figcaption className="mt-5">
            <p className="font-semibold text-primary">Sithembile M.</p>
            <p className="text-sm text-gray-500">Vendor, Bulawayo</p>
          </figcaption>
        </figure>
      </section>

      {/* Portals */}
      <section id="portals" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className={sectionTitle}>Choose your portal</h2>
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
            {portals.map(({ icon: Icon, title, path, desc }) => (
              <div key={title} className="relative bg-white rounded-[2.5rem] px-6 pt-14 pb-8 text-center flex flex-col shadow-[0_14px_36px_-18px_rgba(14,42,46,0.18)]">
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center ring-8 ring-gray-50">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="font-display font-semibold uppercase tracking-wider text-gray-600">{title}</h3>
                <p className="mt-3 mb-6 text-sm text-gray-500 leading-relaxed flex-1">{desc}</p>
                <Link to={path}>
                  <Button variant="outline" className="rounded-full px-6 font-semibold border-primary/30 text-primary hover:bg-primary hover:text-white">
                    Open portal
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section id="contact" className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center">
          <h2 className="font-display font-bold uppercase tracking-wide text-3xl sm:text-4xl">
            Open your free account
          </h2>
          <p className="mt-4 text-white/85 max-w-xl mx-auto">
            No monthly fees and no charge for transfers between people.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/register">
              <Button
                size="lg"
                className="h-14 px-10 rounded-2xl bg-white text-brand-teal hover:bg-white/90 font-display font-semibold uppercase tracking-wider text-base gap-2"
              >
                Sign up <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-10 rounded-2xl bg-transparent border-white/50 text-white hover:bg-white/10 hover:text-white font-display font-semibold uppercase tracking-wider text-base"
              >
                Log in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-ink text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <UsizoLogo tone="light" size={14} tagline />
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-brand-steel">
            <Link to="/register" className="hover:text-white transition-colors">For vendors</Link>
            <Link to="/register" className="hover:text-white transition-colors">For customers</Link>
            <Link to="/agent" className="hover:text-white transition-colors">Field agents</Link>
            <Link to="/government" className="hover:text-white transition-colors">Government</Link>
            <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-brand-steel/70">
            <p>&copy; 2026 Usizo Nexus</p>
            <p className="flex items-center gap-1.5">
              <BadgeCheck className="w-4 h-4" /> RBZ compliant
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
