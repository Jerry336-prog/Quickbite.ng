import { ShoppingBag, Star, Heart, Clock, MapPin, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeUserOrders, getUserData } from '../services/db';
import { Link } from 'react-router-dom';
import DashboardCard from '../components/DashboardCard';
import OrderCard from '../components/OrderCard';
import Loader from '../components/Loader';

const Dashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe;
    if (user?.uid) {
      setLoading(true);
      
      // Subscribe to real-time orders
      unsubscribe = subscribeUserOrders(user.uid, (data) => {
        setOrders(data);
        setLoading(false);
      });

      // Fetch user profile data once
      getUserData(user.uid).then(data => {
        setUserData(data);
      });
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [user?.uid]);

  if (loading) return <Loader />;

  const recentOrders = orders.slice(0, 3);
  const favoritesCount = userData?.favorites?.length || 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name || 'User'}! 👋</h1>
        <p className="text-gray-500 text-lg">Manage your orders and account details here.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard title="Total Orders" value={orders.length.toString()} icon={ShoppingBag} color="primary" />
        <DashboardCard title="Favorites" value={favoritesCount.toString()} icon={Heart} color="red" />
        <DashboardCard title="Rewards" value="450 pts" icon={Star} color="yellow" />
        <DashboardCard title="Active Status" value={orders.some(o => o.status !== 'Delivered' && o.status !== 'Cancelled') ? '1 Active' : 'No active'} icon={Clock} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
            <Link to="/orders" className="text-primary-600 hover:text-primary-700 text-sm font-medium">View All</Link>
          </div>
          <div className="space-y-4">
            {recentOrders.length > 0 ? (
              recentOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-gray-100 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag size={32} className="text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No orders yet</h3>
                <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet.</p>
                <Link to="/" className="btn-primary inline-flex">Explore Menu</Link>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          {/* Quick Actions */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="bg-white rounded-2xl border border-gray-100 p-2 shadow-sm">
              <Link to="/" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Order Food</h4>
                  <p className="text-xs text-gray-500">Find something delicious</p>
                </div>
              </Link>
              
              <Link to="/favorites" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center shrink-0">
                  <Heart size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Favorites</h4>
                  <p className="text-xs text-gray-500">Reorder your favorites</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Delivery Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Delivery Info</h2>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-500 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Primary Address</h4>
                  <p className="text-sm text-gray-500">{userData?.address || 'No address set'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-primary-500 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Phone Number</h4>
                  <p className="text-sm text-gray-500">{userData?.phone || 'No phone set'}</p>
                </div>
              </div>
              <Link to="/profile" className="block text-center text-primary-600 text-sm font-bold pt-2 hover:underline">
                Edit Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
