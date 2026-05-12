import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Home } from 'lucide-react';

const OrderSuccess = () => {
  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 max-w-lg w-full text-center">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Successful!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Your order has been placed successfully. We've sent a confirmation email to you.
          You can track your order status in the dashboard.
        </p>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8">
          <p className="text-sm text-gray-500 mb-1">Order Number</p>
          <p className="text-xl font-bold text-gray-900">#ORD-839201</p>
          
          <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between text-sm">
            <span className="text-gray-500">Estimated Delivery:</span>
            <span className="font-bold text-gray-900">25-35 min</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/tracking" className="flex-1 btn-primary py-3 flex justify-center gap-2">
            Track Order <ArrowRight size={18} />
          </Link>
          <Link to="/" className="flex-1 btn-secondary py-3 flex justify-center gap-2">
            <Home size={18} /> Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
