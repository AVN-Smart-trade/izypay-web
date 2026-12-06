import {
    AlertTriangle,
    ArrowLeftRight,
    ArrowRight,
    Clock,
    CreditCard,
    DollarSign,
    Link2,
    Package,
    Repeat,
    ShoppingBag,
    Sparkles,
    TrendingUp
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button } from '../../components/ui/button';
import { aiInsights, zimbabweOrders } from '../../lib/data';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { getDashboard, getInventory, getMyMerchants, getSales, type DashboardResponse, type InventoryResponse } from '../../api/merchant';
import { BentoIntro, PhotoBand } from '../../components/dashboard/Bento';
import StatCard from '../../components/dashboard/StatCard';

interface ShopData {
  shop: string;
  dash: DashboardResponse;
  products: InventoryResponse[];
  monthly: { month: string; sales: number }[];
}

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

function monthlySales(sales: { amount: number; timestamp: string }[]) {
  const byMonth = new Map<string, number>();
  for (const s of sales) {
    const key = s.timestamp.slice(0, 7);
    byMonth.set(key, (byMonth.get(key) ?? 0) + Number(s.amount));
  }
  return [...byMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, total]) => ({
      month: new Date(`${key}-01T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
      sales: Math.round(total * 100) / 100,
    }));
}

function buildStatCards(d: ShopData | null) {
  const lowStock = d ? d.products.filter((p) => p.quantity > 0 && p.quantity < 20).length : 0;
  const avg = d && d.dash.totalTransactions > 0 ? d.dash.totalSales / d.dash.totalTransactions : 0;
  return [
    {
      label: 'Total Sales', value: d ? money(d.dash.totalSales) : '—', sub: d ? `${d.dash.totalTransactions} transactions` : 'Loading…', badge: 'All time',
      icon: <DollarSign className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #2FA39F, #11656A)',
    },
    {
      label: 'Orders Today', value: d ? String(d.dash.dailyTransactions) : '—', sub: d ? `${d.dash.weeklyTransactions} this week` : 'Loading…', badge: 'Live',
      icon: <ShoppingBag className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #11656A, #2FA39F)',
    },
    {
      label: 'Total Products', value: d ? String(d.products.length) : '—', sub: d ? `${lowStock} low stock` : 'Loading…', badge: lowStock > 0 ? 'Alert' : 'OK',
      icon: <Package className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #55707D, #8FA1AC)',
    },
    {
      label: 'Avg. Order Value', value: d ? money(avg) : '—', sub: d ? `${money(d.dash.weeklySales)} sold this week` : 'Loading…', badge: '↑',
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'linear-gradient(135deg, #4F86A6, #11656A)',
    },
  ];
}
export default function VendorOverview() {
  const navigate = useNavigate();
  const [restocked, setRestocked] = useState<string[]>([]);
  const [shop, setShop] = useState<ShopData | null>(null);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const mine = await getMyMerchants();
        if (mine.length === 0 || !live) return;
        const [dash, products, sales] = await Promise.all([getDashboard(mine[0].id), getInventory(mine[0].id), getSales(mine[0].id)]);
        if (live) setShop({ shop: mine[0].name, dash, products, monthly: monthlySales(sales) });
      } catch {
        toast.error('Could not load your shop data');
      }
    })();
    return () => {
      live = false;
    };
  }, []);

  const statCards = buildStatCards(shop);
  const chart = shop?.monthly ?? [];
  return (
    <div className="space-y-6">
      {/* Stats */}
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
            spark={i === 0 && chart.length > 1 ? chart.map((d) => d.sales) : undefined}
            onClick={() => {
              if (s.label === 'Orders Today') navigate('/vendor/orders');
              else if (s.label === 'Total Products') navigate('/vendor/products');
              else if (s.label === 'Avg. Order Value') navigate('/vendor/analytics');
            }}
          />
        ))}
      </div>

      {/* Intro cards and shortcuts */}
      <BentoIntro
        stat={{
          label: 'Sales this week',
          value: shop ? money(shop.dash.weeklySales) : '—',
          note: 'Recorded on the platform',
          badge: shop ? ` sales` : '',
          icon: <DollarSign className="w-5 h-5" />,
          spark: chart.length > 1 ? chart.map((d) => d.sales) : undefined,
        }}
        title={shop?.shop ?? 'Your shop'}
        text="Your shop's sales, orders and stock in one view."
        image="https://images.unsplash.com/photo-1751130562241-3323a0362831?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
        cta={{ label: 'View analytics', to: '/vendor/analytics' }}
        panelTitle="Run your shop from here"
        panelText="Take payments, send money, pay suppliers and split revenue with your partners."
        eyebrow="Quick actions"
        actions={[
            { label: 'IzyPay Wallet', icon: <CreditCard className="w-5 h-5" />, to: '/vendor/izypay-wallet', color: '#11656A' },
            { label: 'P2P Transfer',  icon: <ArrowLeftRight className="w-5 h-5" />, to: '/vendor/p2p-transfer', color: '#4F86A6' },
            { label: 'SmartBarter',   icon: <Repeat className="w-5 h-5" />, to: '/vendor/smartbarter', color: '#D39A3B' },
            { label: 'Pay-by-Link',   icon: <Link2 className="w-5 h-5" />, to: '/vendor/pay-by-link', color: '#55707D' },
            { label: 'Revenue Split', icon: <TrendingUp className="w-5 h-5" />, to: '/vendor/revenue-split', color: '#2FA39F' },
            { label: 'Supplier Mkt',  icon: <ShoppingBag className="w-5 h-5" />, to: '/vendor/supplier-marketplace', color: '#55707D' },
          ]}
      />

      <PhotoBand
        title="Restock from verified suppliers"
        text="Order from wholesalers on the network and pay from your wallet."
        image="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
        cta={{ label: 'Open supplier marketplace', to: '/vendor/supplier-marketplace' }}
      />

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Sales Chart */}
        <div className="dash-card lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-xl">Revenue Trend</h3>
            <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-2xl">Last 6 Months</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chart}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#11656A" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#11656A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9EC" />
              <XAxis dataKey="month" stroke="#aaa" tick={{ fontSize: 11 }} />
              <YAxis stroke="#aaa" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="sales" stroke="#11656A" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insights */}
        <div className="rounded-[2rem] p-5 border shadow-sm" style={{ background: '#0A3A3E', borderColor: 'rgba(17,101,106,0.3)' }}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(188,197,204,0.18)' }}>
              <Sparkles className="w-5 h-5" style={{ color: '#DCE3E7' }} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-xl text-white">ZivaAI Insights</h3>
              <p className="text-xs text-white/50">Powered by AI</p>
            </div>
          </div>
          <div className="space-y-3">
            {aiInsights.slice(0, 3).map((insight, index) => (
              <div key={index} className="p-3 rounded-3xl text-xs text-white/80 leading-relaxed"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                {insight}
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 text-xs font-bold bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white" onClick={() => toast.info(aiInsights.join(' | '))}>
            View All Insights
          </Button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="dash-card">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-semibold text-xl">Recent Orders</h3>
          <Button variant="ghost" size="sm" className="gap-1 text-xs font-semibold" style={{ color: '#11656A' }} onClick={() => navigate('/vendor/orders')}>
            View All <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
        <div className="space-y-3">
          {zimbabweOrders.slice(0, 4).map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => navigate('/vendor/orders')}>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  order.status === 'delivered' ? 'bg-green-100' :
                  order.status === 'pending' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  <ShoppingBag className={`w-4 h-4 ${
                    order.status === 'delivered' ? 'text-green-600' :
                    order.status === 'pending' ? 'text-yellow-600' : 'text-blue-600'
                  }`} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{order.id}</p>
                  <p className="text-xs text-gray-400">{order.customer}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock className="w-2.5 h-2.5 text-gray-300" />
                    <span className="text-[10px] text-gray-400">{order.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display font-semibold text-gray-900">${order.total.toFixed(2)}</p>
                <p className="text-xs text-gray-400">{order.items} items</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory Alerts */}
      <div className="dash-card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-red-50">
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-xl">Inventory Alerts</h3>
            <p className="text-xs text-gray-400">5 products need attention</p>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { name: 'Tomatoes (1kg)', units: 12 },
            { name: 'Onions (1kg)', units: 8 },
          ].map(item => (
            <div key={item.name} className="flex items-center justify-between p-3 bg-red-50 rounded-3xl">
              <div>
                <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                <p className="text-xs text-red-500 font-medium">Only {item.units} units left</p>
              </div>
              <Button size="sm" className=" text-xs font-bold" style={{ background: '#11656A' }}
                onClick={() => {
                  if (!restocked.includes(item.name)) {
                    setRestocked(prev => [...prev, item.name]);
                    toast.success(`Restock order placed for ${item.name}`);
                  } else {
                    toast.info(`${item.name} restock already requested`);
                  }
                }}
              >
                {restocked.includes(item.name) ? '✓ Restocked' : 'Restock'}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

