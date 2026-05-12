import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Clock3, MapPin, Truck, Phone, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getOrderById } from '../services/db';
import Loader from '../components/Loader';

const Tracking = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (orderId) {
        setLoading(true);
        const data = await getOrderById(orderId);
        setOrder(data);
        setLoading(false);
      } else {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <Loader />;

  if (!orderId || !order) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No order selected for tracking</h2>
        <p className="text-gray-500 mb-8">Please select an order from your dashboard to track its status.</p>
        <Link to="/orders" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft size={20} /> Back to My Orders
        </Link>
      </div>
    );
  }

  // Determine status steps based on Firestore status
  const currentStatus = order.status || 'Pending';
  
  const steps = [
    { title: 'Order Confirmed', time: 'Received', completed: true },
    { 
      title: 'Preparing Food', 
      time: ['Processing', 'Delivering', 'Delivered'].includes(currentStatus) ? 'Done' : 'Waiting...', 
      completed: ['Processing', 'Delivering', 'Delivered'].includes(currentStatus),
      active: currentStatus === 'Processing'
    },
    { 
      title: 'On the Way', 
      time: ['Delivering', 'Delivered'].includes(currentStatus) ? 'In Transit' : 'Pending', 
      completed: ['Delivering', 'Delivered'].includes(currentStatus),
      active: currentStatus === 'Delivering'
    },
    { 
      title: 'Delivered', 
      time: currentStatus === 'Delivered' ? 'Completed' : 'Estimated 30m', 
      completed: currentStatus === 'Delivered',
      active: currentStatus === 'Delivered'
    },
  ];

  if (currentStatus === 'Cancelled') {
    steps.push({ title: 'Order Cancelled', time: 'Reason: Not Specified', completed: true, active: true, error: true });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <Link to="/orders" className="text-sm font-medium text-primary-600 mb-2 flex items-center gap-1 hover:underline">
            <ArrowLeft size={14} /> Back to Orders
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Track Order</h1>
          <p className="text-gray-500">Order #{order.id.substring(0, 8)}...</p>
        </div>
        <div className="bg-primary-50 text-primary-700 px-4 py-2 rounded-xl font-bold">
          {currentStatus === 'Delivered' ? 'Delivered successfully' : 'Est. Arrival: 30-45 mins'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Map Placeholder */}
          <div className="bg-gray-200 rounded-3xl h-[400px] relative overflow-hidden border border-gray-100 shadow-sm">
             <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000&q=80" alt="Map" className="w-full h-full object-cover opacity-70 grayscale" />
             <div className="absolute inset-0 bg-blue-500/10"></div>
             
             {/* Fake path and markers */}
             <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
               <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center">🍔</div>
             </div>
             
             <div className="absolute top-1/2 left-1/2 w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-primary-500/40 z-10">
               <Truck size={24} />
             </div>
             
             <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-white text-primary-500 rounded-full flex items-center justify-center shadow-lg">
               <MapPin size={24} />
             </div>
             
             {/* Driver Info */}
             <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-2xl shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80" alt="Driver" className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-gray-900">Michael S.</h4>
                    <p className="text-sm text-gray-500">Your Courier • 4.9 ⭐</p>
                  </div>
                </div>
                <button className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Phone size={18} />
                </button>
             </div>
          </div>
        </div>

        <div>
          {/* Timeline */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Order Status</h3>
            
            <div className="space-y-6 relative">
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 shadow-sm ${
                    step.active ? 'bg-primary-500 text-white ring-4 ring-primary-100' :
                    step.completed ? (step.error ? 'bg-red-500 text-white' : 'bg-green-500 text-white') : 'bg-gray-100 text-gray-400'
                  }`}>
                    {step.completed && !step.active ? <CheckCircle size={20} /> : <Clock3 size={20} />}
                  </div>
                  <div>
                    <h4 className={`font-bold ${step.active ? 'text-gray-900' : step.completed ? (step.error ? 'text-red-600' : 'text-gray-700') : 'text-gray-400'}`}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-500">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
