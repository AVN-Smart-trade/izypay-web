import { Bell, LogOut, Menu, MessageSquare, Search, X } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { isDemo } from '../../demo/demoSession';
import { PHOTOS, PORTAL_PHOTO } from '../../lib/images';
import { isAdmin, portalFor } from '../../lib/roles';
import { NamedPhoto } from '../ui/photo';
import ChatWidget from '../chat/ChatWidget';
import { UsizoLogo, UsizoMark } from '../brand/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';

interface DashboardLayoutProps {
  children: ReactNode;
  userType: 'customer' | 'vendor' | 'agent' | 'admin' | 'government';
  navigation: Array<{ label: string; path: string; icon: any }>;
  userName?: string;
  userPhone?: string;
}

const userTypeConfig = {
  customer: { label: 'Customer portal', home: '/customer', intro: "Here's what's happening with your account today" },
  vendor: { label: 'Vendor portal', home: '/vendor', intro: 'See how your shop is performing' },
  agent: { label: 'Agent portal', home: '/agent', intro: 'Vendor onboarding and KYC in your territory' },
  admin: { label: 'Admin portal', home: '/admin', intro: 'Platform activity and alerts at a glance' },
  government: { label: 'Government portal', home: '/government', intro: 'Financial inclusion and digital commerce monitoring' },
};

const notifications = [
  { title: 'Payment received', desc: '$25.50 from Tendai Moyo', time: '2m ago', dot: 'var(--brand-teal)' },
  { title: 'New order placed', desc: 'Order #ORD-001235 pending', time: '1h ago', dot: 'var(--warning)' },
  { title: 'KYC approved', desc: 'Your identity was verified', time: '3h ago', dot: 'var(--success)' },
];

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

const roundButton =
  'relative w-12 h-12 rounded-full bg-card flex items-center justify-center text-foreground shadow-[0_6px_20px_-10px_rgba(14,42,46,0.25)] hover:text-primary transition-colors flex-shrink-0';

export default function DashboardLayout({
  children,
  userType,
  navigation,
  userName = 'Tendai Moyo',
  userPhone = '+263 77 123 4567',
}: DashboardLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  // Only used below the lg breakpoint, where the rail becomes a drawer.
  const [drawerOpen, setDrawerOpen] = useState(false);
  const cfg = userTypeConfig[userType];
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    signOut();
    navigate('/');
  };

  // Portal access is decided by the signed-in account's roles (an admin may open any portal).
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  const ownPortal = portalFor(user.authorities);
  if (!isAdmin(user.authorities) && ownPortal !== cfg.home) return <Navigate to={ownPortal} replace />;

  const isHome = location.pathname === cfg.home;
  const current = navigation.find((n) => n.path === location.pathname);
  const supportPath = navigation.find((n) => n.label === 'Support')?.path;
  const title = isHome ? `Hello, ${userName.split(' ')[0]}!` : current?.label ?? cfg.label;
  const subtitle = isHome ? cfg.intro : cfg.label;

  // Labels are hidden on the desktop rail until it is hovered or focused.
  const labelClass = `whitespace-nowrap text-sm font-medium transition-opacity duration-200 ${
    drawerOpen ? 'opacity-100' : 'opacity-0'
  } lg:opacity-0 lg:group-hover/rail:opacity-100 lg:group-focus-within/rail:opacity-100`;

  return (
    <div className="dash-bg min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 h-[88px] lg:h-[104px] bg-background/60 backdrop-blur-md">
        <div className="h-full flex items-center justify-between gap-4 px-4 lg:px-6">
          <div className="flex items-center gap-4 min-w-0">
            <button
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className={`${roundButton} lg:hidden`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              aria-label="Usizo Nexus home"
              className="hidden lg:flex w-[72px] justify-center flex-shrink-0"
            >
              <UsizoMark className="h-11 w-auto" />
            </Link>
            <div className="min-w-0">
              <h1 className="text-2xl lg:text-[2rem] font-semibold leading-tight truncate">{title}</h1>
              <p className="text-sm lg:text-base text-muted-foreground truncate">
                {subtitle}
                {isDemo() && <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 align-middle text-xs font-semibold text-accent">Demo mode</span>}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <input
                type="search"
                placeholder="Search…"
                aria-label="Search transactions, vendors and products"
                className="w-64 xl:w-96 h-14 pl-6 pr-16 rounded-full bg-card text-sm placeholder:text-muted-foreground shadow-[0_6px_20px_-10px_rgba(14,42,46,0.25)] focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span className="absolute right-1.5 top-1.5 w-11 h-11 rounded-full bg-brand-deep text-white flex items-center justify-center pointer-events-none">
                <Search className="w-4 h-4" />
              </span>
            </div>

            {supportPath && (
              <Link to={supportPath} aria-label="Support messages" className={`${roundButton} hidden sm:flex`}>
                <MessageSquare className="w-5 h-5" />
              </Link>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button aria-label="Notifications" className={roundButton}>
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-destructive ring-2 ring-card" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 rounded-3xl shadow-xl p-0 border-0">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h4 className="font-display font-semibold">Notifications</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">3 new</span>
                </div>
                <div className="p-2">
                  {notifications.map((n) => (
                    <div
                      key={n.title}
                      className="flex gap-3 px-3 py-3 rounded-2xl hover:bg-muted cursor-pointer transition-colors"
                    >
                      <span className="w-1 h-9 rounded-full flex-shrink-0" style={{ background: n.dot }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold">{n.title}</p>
                        <p className="text-xs text-muted-foreground">{n.desc}</p>
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{n.time}</span>
                    </div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Drawer backdrop (below lg only) */}
      {drawerOpen && (
        <button
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-40 bg-brand-ink/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Navigation rail: an icon pill on desktop that widens to show labels on hover */}
      <aside
        className={`group/rail peer fixed z-50 left-4 lg:left-6 top-4 lg:top-[104px] bottom-4 lg:bottom-6 flex flex-col bg-card rounded-[36px] overflow-hidden shadow-[0_12px_40px_-16px_rgba(14,42,46,0.3)] transition-[width,transform] duration-300 ease-out ${
          drawerOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-[120%]'
        } lg:translate-x-0 lg:w-[72px] lg:hover:w-64 lg:focus-within:w-64`}
      >
        <div className="lg:hidden flex items-center justify-between pl-5 pr-3 pt-4 pb-1">
          <UsizoLogo size={11} />
          <button
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                title={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-full transition-colors ${
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                    isActive ? 'bg-brand-deep text-white' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span className={`${labelClass} ${isActive ? 'font-semibold' : ''}`}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 space-y-1 border-t border-border flex-shrink-0">
          <button
            onClick={handleLogout}
            title="Sign out"
            className="w-full flex items-center gap-3 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <span className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <LogOut className="w-5 h-5" />
            </span>
            <span className={labelClass}>Sign out</span>
          </button>
          <div className="flex items-center gap-3">
            {user.imageUrl ? (
              <img src={user.imageUrl} alt="" className="w-12 h-12 rounded-full object-cover flex-shrink-0" referrerPolicy="no-referrer" />
            ) : (
              <span className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-display font-bold text-sm bg-primary text-primary-foreground">
                {getInitials(userName)}
              </span>
            )}
            <span className={`${labelClass} min-w-0`}>
              <span className="block font-semibold text-foreground truncate">{userName}</span>
              <span className="block text-xs text-muted-foreground truncate">{userPhone}</span>
            </span>
          </div>
        </div>
      </aside>

      {/* Page content: slides right to make room when the rail widens */}
      <main className="px-4 lg:pl-[120px] lg:pr-6 pb-8 transition-[padding] duration-300 ease-out lg:peer-hover:pl-[304px] lg:peer-focus-within:pl-[304px]">
        {isHome && (userType === 'agent' || userType === 'admin') && (
          <div className="relative isolate mb-6 h-36 overflow-hidden rounded-[2rem] sm:h-44">
            <NamedPhoto photo={PHOTOS[PORTAL_PHOTO[userType]]} className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-brand-teal/70 mix-blend-multiply" />
            <div className="absolute inset-0 -z-10 bg-brand-deep/45" />
            <p className="absolute bottom-4 left-6 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/90">{cfg.label}</p>
          </div>
        )}
        {children}
      </main>

      <ChatWidget portal={userType} />
    </div>
  );
}
