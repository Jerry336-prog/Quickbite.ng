import { Users, UtensilsCrossed, ShoppingBag, DollarSign, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardCard from '../components/DashboardCard';
import { getAllOrders, getFoods, getAllUsers } from '../services/db';
import Loader from '../components/Loader';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [orders, foods, users] = await Promise.all([
          getAllOrders(),
          getFoods(),
          getAllUsers()
        ]);

        // Calculate total revenue
        const totalRevenue = orders.reduce((sum, order) => {
          const val = typeof order.total === 'string' 
            ? parseFloat(order.total.replace(/[₦\$]/g, '')) 
            : order.total;
          return sum + (isNaN(val) ? 0 : val);
        }, 0);

        setStats([
          { title: 'Total Revenue', value: `₦${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'primary' },
          { title: 'Total Orders', value: orders.length.toString(), icon: ShoppingBag, color: 'blue' },
          { title: 'Active Users', value: users.length.toString(), icon: Users, color: 'green' },
          { title: 'Menu Items', value: foods.length.toString(), icon: UtensilsCrossed, color: 'purple' },
        ]);

        setRecentOrders(orders.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500">Welcome to your admin control panel.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <DashboardCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-primary-600 text-sm font-medium flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="p-4 font-medium">Order ID</th>
                  <th className="p-4 font-medium">Customer</th>
                  <th className="p-4 font-medium">Total</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.length > 0 ? (
                  recentOrders.map((order, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">
                        {order.id.length > 10 ? `#${order.id.substring(0, 8)}...` : `#${order.id}`}
                      </td>
                      <td className="p-4 text-gray-600">{order.userName || order.customer || 'Unknown'}</td>
                      <td className="p-4 font-medium text-gray-900">
                        {typeof order.total === 'number' ? `₦${order.total.toLocaleString()}` : (order.total?.toString().replace(/[₦\$]/g, ''))}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 text-sm text-right">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">No orders found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
           <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
           <div className="space-y-3">
             <Link to="/admin/foods" className="w-full flex items-center gap-3 p-3 text-left rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center">
                  <UtensilsCrossed size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Add New Food</h4>
                  <p className="text-xs text-gray-500">Update your menu</p>
                </div>
             </Link>
             <Link to="/admin/users" className="w-full flex items-center gap-3 p-3 text-left rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
                  <Users size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Manage Users</h4>
                  <p className="text-xs text-gray-500">View customer data</p>
                </div>
             </Link>
             <Link to="/admin/orders" className="w-full flex items-center gap-3 p-3 text-left rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Manage Orders</h4>
                  <p className="text-xs text-gray-500">Check current sales</p>
                </div>
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
