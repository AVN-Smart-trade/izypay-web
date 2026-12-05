import { ArrowRight, CheckCircle2, Clock, DollarSign, MapPin, Plus, Sparkles, Users } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { zimbabweUsers } from '../../lib/data';
import StatCard from '../../components/dashboard/StatCard';

const statCards = [
  {
    label: 'Vendors Onboarded', value: '24', sub: 'This month', badge: '+4 this week',
    icon: <Users className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #11656A, #2FA39F)',
  },
  {
    label: 'Commission Earned', value: '$480.00', sub: '$20 per vendor', badge: 'Active',
    icon: <DollarSign className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #2FA39F, #11656A)',
  },
  {
    label: 'Pending KYC', value: '5', sub: 'Awaiting approval', badge: 'Action needed',
    icon: <Clock className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #55707D, #8FA1AC)',
  },
  {
    label: 'Approval Rate', value: '96%', sub: '23 of 24 approved', badge: 'Excellent',
    icon: <CheckCircle2 className="w-6 h-6" />,
    gradient: 'linear-gradient(135deg, #4F86A6, #11656A)',
  },
];

export default function AgentOverview() {
  const pendingKYC = [
    { id: 1, business: "Chitungwiza Groceries", owner: "Farai Madziva", location: "Chitungwiza", date: "2025-03-01" },
    { id: 2, business: "Norton Farm Supplies", owner: "Precious Nyoni", location: "Norton", date: "2025-03-02" },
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

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Pending KYC */}
        <div className="dash-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-xl">Pending KYC Approvals</h3>
            <span className="text-[10px] font-bold px-2 py-1 rounded-full" style={{ background: 'rgba(85,112,125,0.12)', color: '#55707D' }}>5 Pending</span>
          </div>
          <div className="space-y-4">
            {pendingKYC.map((vendor) => (
              <div key={vendor.id} className="bg-gray-50 rounded-3xl p-4 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-gray-900">{vendor.business}</p>
                    <p className="text-sm text-gray-400">{vendor.owner}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                      <MapPin className="w-3 h-3" /> {vendor.location}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1"
                    style={{ background: 'rgba(85,112,125,0.12)', color: '#55707D' }}>
                    <Clock className="w-2.5 h-2.5" /> Pending
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs font-bold">View Documents</Button>
                  <Button size="sm" className="flex-1 text-xs font-bold" style={{ background: '#11656A' }}>Follow Up</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Onboardings */}
        <div className="dash-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-xl">Recent Onboardings</h3>
            <Button size="sm" variant="outline" className="gap-1.5 text-xs font-bold">
              <Plus className="w-3.5 h-3.5" /> New Vendor
            </Button>
          </div>
          <div className="space-y-3">
            {zimbabweUsers.vendors.slice(0, 4).map((vendor) => (
              <div key={vendor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{vendor.business}</p>
                  <p className="text-xs text-gray-400">{vendor.location}</p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                  vendor.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {vendor.verified ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                  {vendor.verified ? 'Verified' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="rounded-[2rem] overflow-hidden relative" style={{ background: '#0A3A3E' }}>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20" style={{ background: '#2FA39F' }} />
        <div className="relative z-10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3"
              style={{ background: 'rgba(47,163,159,0.2)', color: '#2FA39F' }}>Commission</span>
            <h3 className="text-xl font-black text-white mb-1">Onboard More Vendors</h3>
            <p className="text-white/60 text-sm">Earn $20 commission for each verified vendor you onboard</p>
          </div>
          <Button size="lg" className=" font-bold px-6 whitespace-nowrap flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #2FA39F, #11656A)', color: 'white' }}>
            Start Onboarding <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="dash-card">
        <h3 className="font-display font-semibold text-xl mb-4">Vendor Coverage Map</h3>
        <div className="rounded-3xl h-72 flex items-center justify-center"
          style={{ background: 'linear-gradient(160deg, rgba(17,101,106,0.05), rgba(47,163,159,0.05))', border: '1px dashed rgba(17,101,106,0.2)' }}>
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-3" style={{ color: '#11656A' }} />
            <p className="font-bold text-gray-600">Zimbabwe Province Coverage</p>
            <p className="text-sm text-gray-400">24 vendors across Harare &amp; Bulawayo</p>
          </div>
        </div>
      </div>
    </div>
  );
}

