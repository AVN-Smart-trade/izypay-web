import {
    Activity,
    AlertTriangle,
    DollarSign,
    Shield,
    Store,
    Users,
    Zap
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button } from '../../components/ui/button';
import { provinceData, systemStats } from '../../lib/data';
import StatCard from '../../components/dashboard/StatCard';

const statCards = [
  {
    label: 'Total Users', value: systemStats.totalUsers.toLocaleString(), sub: '+15% this month', badge: '↑ Growth',
    icon: <Users className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #11656A, #2FA39F)',
  },
  {
    label: 'Active Vendors', value: systemStats.activeVendors.toLocaleString(), sub: `${systemStats.womenOwnedBusinesses}% women-owned`, badge: 'Active',
    icon: <Store className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #2FA39F, #11656A)',
  },
  {
    label: 'Transaction Volume', value: `$${(systemStats.transactionVolume / 1000000).toFixed(2)}M`, sub: 'Platform total', badge: 'All-time',
    icon: <DollarSign className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #55707D, #8FA1AC)',
  },
  {
    label: 'Escrow Value', value: `$${systemStats.escrowValue.toLocaleString()}`, sub: 'Currently held', badge: 'Secured',
    icon: <Shield className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #4F86A6, #11656A)',
  },
];

export default function AdminOverview() {
  const activityData = [
    { time: '00:00', transactions: 45 },
    { time: '04:00', transactions: 12 },
    { time: '08:00', transactions: 156 },
    { time: '12:00', transactions: 289 },
    { time: '16:00', transactions: 234 },
    { time: '20:00', transactions: 98 },
  ];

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
          />
        ))}
      </div>

      {/* Alerts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="dash-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-red-50">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-xl">Fraud Alerts</h3>
              <p className="text-xs text-gray-400">{systemStats.fraudAlerts} flagged today</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-red-50 rounded-3xl">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm text-gray-900">Suspicious transaction pattern</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-600">High</span>
              </div>
              <p className="text-xs text-gray-400">TXN-2025-001240 Â· Multiple small transactions</p>
              <Button size="sm" variant="outline" className="mt-3 text-xs font-bold">Investigate</Button>
            </div>
          </div>
        </div>

        <div className="dash-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(17,101,106,0.1)' }}>
              <Activity className="w-5 h-5" style={{ color: '#11656A' }} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-xl">System Health</h3>
              <p className="text-xs text-gray-400">All systems operational</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: 'API Response Time', value: '145ms', ok: true },
              { label: 'Uptime',            value: '99.98%', ok: true },
              { label: 'Active Sessions',   value: '8,421', ok: null },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-3xl">
                <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  item.ok === true ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="dash-card">
          <h3 className="font-display font-semibold text-xl mb-5">Transaction Activity (24h)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9EC" />
              <XAxis dataKey="time" stroke="#aaa" tick={{ fontSize: 11 }} />
              <YAxis stroke="#aaa" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="transactions" stroke="#11656A" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dash-card">
          <h3 className="font-display font-semibold text-xl mb-5">Volume by Province</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={provinceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9EC" />
              <XAxis dataKey="province" stroke="#aaa" tick={{ fontSize: 10 }} />
              <YAxis stroke="#aaa" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="volume" fill="#11656A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Financial Inclusion Metrics */}
      <div className="dash-card">
        <h3 className="font-display font-semibold text-xl mb-5">Financial Inclusion Metrics</h3>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {[
            { label: 'Overall Inclusion Rate', value: `${systemStats.financialInclusion}%`, color: '#11656A' },
            { label: 'Women Participation',    value: `${systemStats.womenOwnedBusinesses}%`, color: '#2FA39F' },
            { label: 'Youth Participation',    value: `${systemStats.youthParticipation}%`, color: '#55707D' },
            { label: 'Rural Coverage',         value: '34%', color: '#4F86A6' },
          ].map(m => (
            <div key={m.label} className="p-4 rounded-3xl" style={{ background: `${m.color}0d`, border: `1px solid ${m.color}22` }}>
              <p className="text-xs text-gray-400 font-medium mb-2">{m.label}</p>
              <p className="text-3xl font-black" style={{ color: m.color }}>{m.value}</p>
              <div className="mt-3 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: m.value, background: m.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

