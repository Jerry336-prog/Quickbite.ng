import { TrendingUp, ShoppingBag, Users, DollarSign, ArrowUpRight, ArrowDownRight, Package } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getAllOrders, getAllUsers } from '../services/db';
import Loader from '../components/Loader';

const AdminAnalytics = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    averageOrderValue: 0,
    recentSales: [],
    topItems: []
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const [orders, users] = await Promise.all([
          getAllOrders(),
          getAllUsers()
        ]);

        // Calculate Stats
        const revenue = orders.reduce((acc, order) => {
            const total = typeof order.total === 'string' ? parseFloat(order.total.replace(/[₦\$]/g, '')) : order.total;
           return acc + (total || 0);
        }, 0);

        // Calculate Top Items
        const itemMap = {};
        orders.forEach(order => {
          order.items?.forEach(item => {
            itemMap[item.name] = (itemMap[item.name] || 0) + (item.quantity || 1);
          });
        });

        const topItems = Object.entries(itemMap)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        setStats({
          totalRevenue: revenue,
          totalOrders: orders.length,
          totalUsers: users.length,
          averageOrderValue: orders.length > 0 ? revenue / orders.length : 0,
          recentSales: orders.slice(0, 6),
          topItems
        });
      } catch (error) {
        console.error("Analytics fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <Loader />;

  const statCards = [
    { title: 'Total Revenue', value: `₦${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, trend: '+12.5%', isUp: true, color: 'emerald' },
    { title: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingBag, trend: '+8.2%', isUp: true, color: 'blue' },
    { title: 'Avg. Order Value', value: `₦${stats.averageOrderValue.toLocaleString()}`, icon: TrendingUp, trend: '-2.1%', isUp: false, color: 'amber' },
    { title: 'Total Customers', value: stats.totalUsers.toString(), icon: Users, trend: '+5.4%', isUp: true, color: 'purple' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics Overview</h1>
        <p className="text-gray-500">In-depth performance metrics for your business.</p>
      </div>

      {/* Stat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}>
                  <Icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${stat.isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.trend}
                  {stat.isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart (Simplified with CSS bars) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-gray-900">Revenue Trend</h3>
            <select className="bg-gray-50 border-none text-sm font-medium rounded-lg px-3 py-1.5 focus:ring-0 cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {[45, 60, 40, 80, 55, 90, 70].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3">
                <div 
                  className="w-full bg-primary-500/20 hover:bg-primary-500 rounded-t-lg transition-all cursor-pointer relative group"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ₦{(height * 1200).toLocaleString()}
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-medium">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Top Selling Items</h3>
          <div className="space-y-6">
            {stats.topItems.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
                    <Package size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.count} orders</p>
                  </div>
                </div>
                <div className="h-2 w-24 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 rounded-full" 
                    style={{ width: `${(item.count / stats.topItems[0].count) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
