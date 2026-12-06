import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Clock,
  QrCode,
  Repeat,
  Shield,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
  Wallet,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button } from '../../components/ui/button';
import { zimbabweTransactions } from '../../lib/data';
import { toast } from 'sonner';
import { useAuth } from '../../context/AuthContext';
import { BentoIntro, PhotoBand } from '../../components/dashboard/Bento';
import StatCard from '../../components/dashboard/StatCard';

const statCards = [
  {
    label: 'Wallet Balance',
    value: '$245.50',
    sub: 'ZiG 1,847',
    badge: 'Active',
    icon: <Wallet className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #11656A, #2FA39F)',
  },
  {
    label: 'Trust Score',
    value: '92/100',
    sub: 'Excellent standing',
    badge: '+2 pts',
    icon: <Shield className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #55707D, #8FA1AC)',
  },
  {
    label: 'Total Orders',
    value: '47',
    sub: '3 pending delivery',
    badge: 'Active',
    icon: <ShoppingBag className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #2FA39F, #11656A)',
  },
  {
    label: 'Escrow Balance',
    value: '$120.00',
    sub: '2 transactions pending',
    badge: 'Protected',
    icon: <Shield className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #4F86A6, #11656A)',
  },
];

export default function CustomerOverview() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [walletData, setWalletData] = useState<Record<string, any>>({});
  const [escrowItems, setEscrowItems] = useState(
    zimbabweTransactions.filter(t => t.escrow).slice(0, 2)
  );

  useEffect(() => {
    if (user?.id) {
      import('../../api/wallet').then(({ getWallets }) => {
        getWallets(user.id).then(setWalletData).catch(() => {});
      });
    }
  }, [user]);

  // Show a dash until the wallet has loaded, instead of a misleading $0.00.
  const walletReady = Object.keys(walletData).length > 0;
  const usdWallet = walletData['USD'] || { balance: 0, reservedBalance: 0 };
  const zigWallet = walletData['ZIG'] || { balance: 0, reservedBalance: 0 };
  const usd = (n: number) => (walletReady ? `$${Number(n).toFixed(2)}` : '—');
  const zig = (n: number) => (walletReady ? `ZiG ${Number(n).toFixed(2)}` : 'Loading…');

  const statCards = [
    {
      label: 'Wallet Balance',
      value: usd(usdWallet.balance),
      sub: zig(zigWallet.balance),
      badge: 'Active',
      icon: <Wallet className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #11656A, #2FA39F)',
    },
    {
      label: 'Trust Score',
      value: '92/100',
      sub: 'Excellent standing',
      badge: '+2 pts',
      icon: <Shield className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #55707D, #8FA1AC)',
    },
    {
      label: 'Total Orders',
      value: '47',
      sub: '3 pending delivery',
      badge: 'Active',
      icon: <ShoppingBag className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #2FA39F, #11656A)',
    },
    {
      label: 'Escrow Balance',
      value: usd(usdWallet.reservedBalance || 0),
      sub: 'Protected funds',
      badge: 'Protected',
      icon: <Shield className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #4F86A6, #11656A)',
    },
  ];

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleConfirmDelivery = (txn: typeof escrowItems[0]) => {
    setEscrowItems(prev => prev.filter(t => t.id !== txn.id));
    toast.success(`Delivery confirmed for ${txn.vendor}! Funds released from escrow.`);
  };

  const handleDispute = (txn: typeof escrowItems[0]) => {
    navigate('/customer/disputes');
    toast.info(`Opening dispute for order from ${txn.vendor}`);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((s, i) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            sub={s.sub}
            badge={s.badge}
            icon={s.icon}
            bars={i === 0}
            tint={i === 1}
            filled={i === statCards.length - 1}
            onClick={() => {
              if (s.label === 'Wallet Balance') navigate('/customer/wallet');
              else if (s.label === 'Total Orders') navigate('/customer/transactions');
              else if (s.label === 'Escrow Balance') navigate('/customer/disputes');
            }}
          />
        ))}
      </div>

      {/* Intro cards and shortcuts */}
      <BentoIntro
        stat={{
          label: 'Wallet balance',
          value: usd(usdWallet.balance),
          note: zig(zigWallet.balance),
          icon: <Wallet className="w-5 h-5" />,
        }}
        title="IzyPay Wallet"
        text="Hold USD, ZiG and DAC in one account and pay any vendor on the network."
        image="https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
        cta={{ label: 'Open wallet', to: '/customer/izypay-wallet' }}
        panelTitle="Shop with escrow on your side"
        panelText="Every payment is held safely and only released to the vendor once you confirm your order has arrived."
        eyebrow="Quick actions"
        actions={[
            { label: 'Marketplace', icon: <Store className="w-5 h-5" />, to: '/customer/marketplace', color: '#11656A' },
            { label: 'Scan & Pay', icon: <QrCode className="w-5 h-5" />, to: '/customer/scan-and-shop', color: '#55707D' },
            { label: 'Top Up', icon: <Wallet className="w-5 h-5" />, to: '/customer/izypay-wallet', color: '#2FA39F' },
            { label: 'P2P Send', icon: <ArrowLeftRight className="w-5 h-5" />, to: '/customer/p2p-transfer', color: '#4F86A6' },
            { label: 'SmartBarter', icon: <Repeat className="w-5 h-5" />, to: '/customer/smartbarter', color: '#D39A3B' },
            { label: 'Group Buy', icon: <Users className="w-5 h-5" />, to: '/customer/group-buying', color: '#55707D' },
          ]}
      />

      <PhotoBand
        title="Discover Zimbabwe's best vendors"
        text="Shop from verified local businesses across all 10 provinces."
        image="https://images.unsplash.com/photo-1751130562241-3323a0362831?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
        imageAlt="A market vendor at her stall"
        cta={{ label: 'Explore marketplace', to: '/customer/marketplace' }}
      />

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Recent Transactions */}
        <div className="dash-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-xl">Recent Transactions</h3>
            <Link to="/customer/transactions">
              <Button variant="ghost" size="sm" className="gap-1 text-xs font-semibold" style={{ color: '#11656A' }}>
                View All <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {zimbabweTransactions.slice(0, 4).map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => navigate('/customer/transactions')}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    txn.status === 'completed' ? 'bg-green-100' :
                    txn.status === 'escrow' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    {txn.status === 'completed' ? <CheckCircle2 className="w-4 h-4 text-green-600" /> :
                     txn.status === 'escrow' ? <Shield className="w-4 h-4 text-yellow-600" /> :
                     <Clock className="w-4 h-4 text-blue-600" />}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{txn.vendor}</p>
                    <p className="text-xs text-gray-400">{txn.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display font-semibold text-gray-900">${txn.amount.toFixed(2)}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    txn.status === 'completed' ? 'bg-green-100 text-green-700' :
                    txn.status === 'escrow' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>{txn.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Escrow */}
        <div className="dash-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-xl">Pending Escrow</h3>
            <span
              className="text-[10px] font-bold px-2 py-1 rounded-full"
              style={{ background: 'rgba(85,112,125,0.12)', color: '#55707D' }}
            >
              {escrowItems.length} Active
            </span>
          </div>

          {escrowItems.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-400" />
              <p className="text-sm">All escrow transactions resolved!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {escrowItems.map((txn) => (
                <div key={txn.id} className="bg-gray-50 rounded-3xl p-4 space-y-3 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-gray-900">{txn.vendor}</p>
                      <p className="text-xs text-gray-400">{txn.id}</p>
                    </div>
                    <p className="font-display font-semibold text-lg text-gray-900">${txn.amount.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Shield className="w-3.5 h-3.5 text-yellow-500" />
                    <span>Protected by escrow until delivery confirmed</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 text-xs font-bold"
                      style={{ background: '#11656A' }}
                      onClick={() => handleConfirmDelivery(txn)}
                    >
                      Confirm Delivery
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs font-bold"
                      onClick={() => handleDispute(txn)}
                    >
                      Dispute
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            className="mt-4 p-3 rounded-3xl flex items-start gap-3"
            style={{ background: 'rgba(85,112,125,0.08)', border: '1px solid rgba(85,112,125,0.2)' }}
          >
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#55707D' }} />
            <div className="text-xs">
              <p className="font-bold mb-0.5" style={{ color: '#55707D' }}>Escrow Protection Active</p>
              <p className="text-gray-400">Your payment is held securely until you confirm receipt of goods.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
