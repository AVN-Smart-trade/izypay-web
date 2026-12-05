import {
    Activity,
    DollarSign,
    MapPin,
    Shield,
    TrendingUp,
    Users
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { provinceData, systemStats } from '../../lib/data';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import StatCard from '../../components/dashboard/StatCard';

const statCards = [
  {
    label: 'Financial Inclusion Rate', value: `${systemStats.financialInclusion}%`, sub: 'Target: 80% by Dec 2025', badge: '+4% ↑',
    icon: <TrendingUp className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #11656A, #2FA39F)',
  },
  {
    label: 'Active Participants', value: systemStats.totalUsers.toLocaleString(), sub: 'Across all 10 provinces', badge: 'Live',
    icon: <Users className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #2FA39F, #11656A)',
  },
  {
    label: 'Transaction Volume', value: `$${(systemStats.transactionVolume / 1000000).toFixed(1)}M`, sub: 'Platform lifetime value', badge: 'All-time',
    icon: <DollarSign className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #55707D, #8FA1AC)',
  },
  {
    label: 'Fraud Reduction', value: '87%', sub: 'Since platform launch', badge: '↓ 13%',
    icon: <Shield className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #4F86A6, #11656A)',
  },
];

export default function GovOverview() {
  const navigate = useNavigate();
  const inclusionTrend = [
    { month: 'Sep', rate: 68 },
    { month: 'Oct', rate: 70 },
    { month: 'Nov', rate: 72 },
    { month: 'Dec', rate: 74 },
    { month: 'Jan', rate: 75 },
    { month: 'Feb', rate: 76 },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="rounded-[2rem] overflow-hidden relative" style={{ background: '#0A3A3E' }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: '#BCC5CC' }} />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, white, white 1px, transparent 1px, transparent 8px)' }} />
        <img
          src="https://images.unsplash.com/photo-1678059466227-d19beeff7557?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxaaW1iYWJ3ZSUyMGdvdmVybm1lbnQlMjBidWlsZGluZyUyMG9mZmljaWFsfGVufDF8fHx8MTc3MjQ5NjAxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Government"
          className="absolute right-0 top-0 h-full w-1/3 object-cover opacity-10"
        />
        <div className="relative z-10 p-8">
          <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
            style={{ background: 'rgba(188,197,204,0.18)', color: '#DCE3E7' }}>
            Ministry of Finance — Read Only Access
          </span>
          <h1 className="text-3xl font-black text-white mb-2">National Economic Overview 🏛️</h1>
          <p className="text-white/60 text-sm">Financial Inclusion &amp; Digital Commerce Monitoring Dashboard</p>
        </div>
      </div>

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
            onClick={() => {
              if (s.label.includes('Fraud')) navigate('/government/compliance');
              else if (s.label.includes('Participant')) toast.info('Active participant data refreshed');
              else toast.info(`${s.label}: ${s.value}`);
            }}
          />
        ))}
      </div>

      {/* Inclusive Growth */}
      <div className="dash-card">
        <h2 className="font-display font-semibold text-xl mb-5">Inclusive Economic Growth</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: 'Women-Owned Businesses', value: `${systemStats.womenOwnedBusinesses}%`, sub: '2,228 women entrepreneurs', change: '+8%', color: '#11656A' },
            { label: 'Youth Participation (18–35)', value: `${systemStats.youthParticipation}%`, sub: '10,318 youth engaged', change: '+12%', color: '#55707D' },
            { label: 'Rural SME Participation', value: '34%', sub: '1,306 rural vendors', change: '+6%', color: '#2FA39F' },
          ].map(m => (
            <div key={m.label} className="p-5 rounded-3xl" style={{ background: `${m.color}08`, border: `1px solid ${m.color}22` }}>
              <p className="text-xs text-gray-400 font-medium mb-3">{m.label}</p>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-4xl font-black" style={{ color: m.color }}>{m.value}</p>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: `${m.color}15`, color: m.color }}>
                  <TrendingUp className="w-2.5 h-2.5 inline mr-0.5" />{m.change}
                </span>
              </div>
              <p className="text-xs text-gray-400">{m.sub}</p>
              <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: m.value, background: m.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="dash-card">
          <h3 className="font-display font-semibold text-xl mb-2">Financial Inclusion Progress</h3>
          <p className="text-xs text-gray-400 mb-5">On track to meet 80% national target by December 2025</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={inclusionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9EC" />
              <XAxis dataKey="month" stroke="#aaa" tick={{ fontSize: 11 }} />
              <YAxis domain={[60, 80]} stroke="#aaa" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="rate" stroke="#11656A" strokeWidth={3} dot={{ fill: '#11656A', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dash-card">
          <h3 className="font-display font-semibold text-xl mb-5">Economic Activity by Province</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={provinceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E9EC" />
              <XAxis dataKey="province" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 9 }} />
              <YAxis stroke="#aaa" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="volume" fill="#11656A" radius={[6, 6, 0, 0]} name="Transaction Volume ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SME Growth by Province */}
      <div className="dash-card">
        <h3 className="font-display font-semibold text-xl mb-5">SME Growth Index by Province</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {provinceData.map((province, i) => (
            <div key={province.province} className="p-4 rounded-3xl hover:shadow-md transition-all" style={{ background: 'rgba(17,101,106,0.05)', border: '1px solid rgba(17,101,106,0.1)' }}>
              <div className="flex items-center gap-1.5 mb-2">
                <MapPin className="w-3 h-3" style={{ color: '#11656A' }} />
                <p className="font-semibold text-gray-700 text-xs truncate">{province.province}</p>
              </div>
              <p className="text-2xl font-display font-semibold text-gray-900 mb-0.5">{province.vendors}</p>
              <p className="text-[10px] text-gray-400">Active SMEs</p>
              <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(47,163,159,0.12)', color: '#2FA39F' }}>
                +{10 + (i * 3)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Security & Compliance */}
      <div className="bg-white rounded-[2rem] p-5 border shadow-sm" style={{ borderColor: 'rgba(17,101,106,0.2)' }}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(17,101,106,0.1)' }}>
            <Shield className="w-5 h-5" style={{ color: '#11656A' }} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-xl">Platform Security &amp; Compliance</h3>
            <p className="text-xs text-gray-400">Real-time monitoring active</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Platform Uptime', value: '99.8%', color: '#2FA39F' },
            { label: 'Escrow Protected', value: `$${systemStats.escrowValue.toLocaleString()}`, color: '#11656A' },
            { label: 'Fraud Alerts (24h)', value: String(systemStats.fraudAlerts), color: '#55707D' },
            { label: 'AML Compliance', value: '100%', color: '#2FA39F' },
          ].map(m => (
            <div key={m.label} className="text-center p-4 rounded-3xl" style={{ background: `${m.color}08` }}>
              <p className="text-2xl font-black mb-1" style={{ color: m.color }}>{m.value}</p>
              <p className="text-xs text-gray-400 font-medium">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Read-only notice */}
      <div className="rounded-[2rem] p-4 flex items-start gap-3" style={{ background: 'rgba(17,101,106,0.05)', border: '1px solid rgba(17,101,106,0.15)' }}>
        <Activity className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#11656A' }} />
        <div>
          <p className="font-bold text-gray-800 text-sm mb-1">Read-Only Government Observer Access</p>
          <p className="text-xs text-gray-400 leading-relaxed">
            This dashboard provides real-time visibility into Zimbabwe's digital commerce ecosystem.
            All data is aggregated and anonymised for privacy protection. For detailed reports or
            administrative access, contact Usizo Nexus Operations.
          </p>
        </div>
      </div>
    </div>
  );
}

