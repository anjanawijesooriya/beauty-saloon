import { IconCalendar, IconCurrencyDollar, IconUsers, IconStar, IconTrendingUp, IconTrendingDown } from '@tabler/icons-react';
import { formatPrice } from '@/lib/utils';

const STATS = [
  { label: "Today's Bookings", value: '24', icon: IconCalendar, change: '+12%', up: true, color: 'bg-brand-50 text-brand-400' },
  { label: 'Monthly Revenue', value: formatPrice(485000), icon: IconCurrencyDollar, change: '+8.3%', up: true, color: 'bg-teal-50 text-teal-400' },
  { label: 'Active Stylists', value: '12', icon: IconUsers, change: '+2', up: true, color: 'bg-purple-50 text-purple-400' },
  { label: 'Avg. Satisfaction', value: '4.8 / 5', icon: IconStar, change: '+0.1', up: true, color: 'bg-gold-100 text-gold-600' },
];

const RECENT_BOOKINGS = [
  { id: 'B001', customer: 'Amasha Silva', service: 'Box Braids', stylist: 'Nimesha P.', time: '09:00', status: 'confirmed' },
  { id: 'B002', customer: 'Thilini G.', service: 'Glow Facial', stylist: 'Kavya R.', time: '10:30', status: 'in_progress' },
  { id: 'B003', customer: 'Sachini R.', service: 'Bridal Makeup', stylist: 'Dilini F.', time: '13:00', status: 'pending' },
  { id: 'B004', customer: 'Hiruni B.', service: 'Glam Makeup', stylist: 'Shalini M.', time: '14:00', status: 'confirmed' },
  { id: 'B005', customer: 'Nadee W.', service: 'Scalp Treatment', stylist: 'Nimesha P.', time: '15:30', status: 'completed' },
];

const REVENUE_BY_CATEGORY = [
  { category: 'Natural Hair', revenue: 185000, pct: 38 },
  { category: 'Bridal', revenue: 145000, pct: 30 },
  { category: 'Facials', revenue: 95000, pct: 20 },
  { category: 'Makeup', revenue: 60000, pct: 12 },
];

const statusBadge: Record<string, string> = {
  pending: 'badge-upcoming',
  confirmed: 'badge-confirmed',
  in_progress: 'badge-confirmed',
  completed: 'badge-completed',
  cancelled: 'badge-cancelled',
};

const statusLabel: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-neutral-900 mb-1">Dashboard</h1>
        <p className="text-neutral-500 text-sm">Welcome back — here&apos;s your salon at a glance.</p>
      </div>

      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {STATS.map(({ label, value, icon: Icon, change, up, color }) => (
          <div key={label} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}>
                <Icon size={18} />
              </div>
              <div className={`flex items-center gap-0.5 text-xs font-medium ${up ? 'text-teal-600' : 'text-red-500'}`}>
                {up ? <IconTrendingUp size={12} /> : <IconTrendingDown size={12} />} {change}
              </div>
            </div>
            <div className="font-bold text-xl text-neutral-900">{value}</div>
            <div className="text-xs text-neutral-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent bookings */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-neutral-900">Today&apos;s Bookings</h2>
            <a href="/admin/bookings" className="text-xs text-brand-400 hover:text-brand-600">View all</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100">
                  <th className="text-left py-2 text-xs text-neutral-400 font-medium">Customer</th>
                  <th className="text-left py-2 text-xs text-neutral-400 font-medium">Service</th>
                  <th className="text-left py-2 text-xs text-neutral-400 font-medium">Stylist</th>
                  <th className="text-left py-2 text-xs text-neutral-400 font-medium">Time</th>
                  <th className="text-left py-2 text-xs text-neutral-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {RECENT_BOOKINGS.map((b) => (
                  <tr key={b.id} className="hover:bg-neutral-50">
                    <td className="py-3 font-medium text-neutral-900">{b.customer}</td>
                    <td className="py-3 text-neutral-600">{b.service}</td>
                    <td className="py-3 text-neutral-600">{b.stylist}</td>
                    <td className="py-3 text-neutral-600">{b.time}</td>
                    <td className="py-3">
                      <span className={statusBadge[b.status]}>{statusLabel[b.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Revenue by category */}
        <div className="card p-5">
          <h2 className="font-semibold text-neutral-900 mb-4">Revenue by Category</h2>
          <div className="space-y-4">
            {REVENUE_BY_CATEGORY.map(({ category, revenue, pct }) => (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-neutral-700">{category}</span>
                  <span className="font-medium text-neutral-900">{formatPrice(revenue)}</span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-400 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-xs text-neutral-400 mt-1">{pct}% of total</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
