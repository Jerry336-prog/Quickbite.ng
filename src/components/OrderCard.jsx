import { Clock, MapPin, CheckCircle, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderCard = ({ order }) => {
  const status = order.status || 'Pending';
  const isDelivered = status.toLowerCase() === 'delivered';
  
  const displayDate = order.createdAt 
    ? new Date(order.createdAt).toLocaleDateString() + ' ' + new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : order.date || 'Unknown Date';

  const numericTotal = typeof order.total === 'string' 
    ? parseFloat(order.total.replace('$', '')) 
    : order.total;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-bold text-gray-900">Order #{order.id.substring(0, 8)}...</h4>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              isDelivered ? 'bg-green-100 text-green-700' : 
              status.toLowerCase() === 'cancelled' ? 'bg-red-100 text-red-700' :
              'bg-primary-100 text-primary-700'
            }`}>
              {status}
            </span>
          </div>
          <p className="text-sm text-gray-500">{displayDate}</p>
        </div>
        <p className="font-bold text-gray-900">₦{numericTotal?.toLocaleString()}</p>
      </div>

      <div className="flex items-center gap-4 py-4 border-y border-gray-100 mb-4 overflow-x-auto hide-scrollbar">
        {order.items?.map((item, idx) => (
          <div key={idx} className="flex-shrink-0 flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden border border-gray-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{item.name}</p>
              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          {isDelivered ? (
            <><CheckCircle size={16} className="text-green-500"/> Delivered</>
          ) : status.toLowerCase() === 'cancelled' ? (
             <span className="text-red-500">Order Cancelled</span>
          ) : (
            <><Clock3 size={16} className="text-primary-500"/> Estimated arrival: 30-45m</>
          )}
        </div>
        
        <Link 
          to={`/tracking?id=${order.id}`}
          className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
        >
          {status.toLowerCase() === 'delivered' ? 'View Details' : 'Track Order'}
        </Link>
      </div>
    </div>
  );
};

export default OrderCard;
