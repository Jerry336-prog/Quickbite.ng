import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeUserOrders } from '../services/db';
import OrderCard from '../components/OrderCard';
import Loader from '../components/Loader';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => {
    let unsubscribe;
    if (user?.uid) {
      setLoading(true);
      unsubscribe = subscribeUserOrders(user.uid, (data) => {
        setOrders(data);
        setLoading(false);
      });
    }
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [user?.uid]);

  const filteredOrders = orders.filter(order => {
    // Define active as anything not Delivered or Cancelled
    const isPast = order.status === 'Delivered' || order.status === 'Cancelled';
    if (activeTab === 'active') return !isPast;
    return isPast;
  });

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'active' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Active Orders
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'past' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Past Orders
        </button>
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-3xl border border-gray-100">
          <p className="text-gray-500">No {activeTab} orders found.</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
