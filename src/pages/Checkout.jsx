import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, ChevronRight, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder, getGlobalSettings } from '../services/db';
import { toast, Toaster } from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState(null);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    instructions: ''
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const data = await getGlobalSettings();
      setSettings(data);
    };
    fetchSettings();
  }, []);
  
  const deliveryFee = settings?.deliveryFee || 0;
  const taxRate = (settings?.taxRate || 0) / 100;
  const total = cartTotal + deliveryFee + (cartTotal * taxRate);
  
  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to place an order');
      return;
    }

    if (settings && !settings.isOpen) {
      toast.error('Sorry, we are currently closed for new orders.');
      return;
    }

    setLoading(true);
    
    try {
      const orderData = {
        userId: user.uid,
        userName: formData.fullName || user.name || 'Guest',
        userEmail: user.email,
        items: cart,
        subtotal: cartTotal,
        tax: cartTotal * taxRate,
        deliveryFee: deliveryFee,
        total: total,
        address: formData.address,
        phone: formData.phone,
        instructions: formData.instructions,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };

      const orderId = await createOrder(orderData);
      clearCart();
      navigate(`/order-success?id=${orderId}`);
    } catch (error) {
      console.error("Order failed:", error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-8 pb-24 md:pb-8">
      <Toaster position="top-center" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <form onSubmit={handlePlaceOrder} className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-2/3 space-y-6">
            
            {/* Delivery Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <MapPin className="text-primary-500" /> Delivery Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    className="input-field" 
                    placeholder="John Doe" 
                    value={formData.fullName} 
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    required 
                    type="tel" 
                    className="input-field" 
                    placeholder="+1 (234) 567-890" 
                    value={formData.phone} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                  <input 
                    required 
                    type="text" 
                    className="input-field" 
                    placeholder="Street Address" 
                    value={formData.address} 
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Instructions (Optional)</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="E.g. Leave at the door" 
                    value={formData.instructions} 
                    onChange={(e) => setFormData({...formData, instructions: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <CreditCard className="text-primary-500" /> Payment Method
              </h2>
              
              <div className="space-y-4 border border-primary-200 bg-primary-50/50 p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" id="card" className="w-4 h-4 text-primary-600" defaultChecked />
                    <label htmlFor="card" className="font-medium text-gray-900">Credit / Debit Card</label>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-8 h-5 bg-gray-200 rounded shrink-0"></div>
                    <div className="w-8 h-5 bg-gray-200 rounded shrink-0"></div>
                  </div>
                </div>
                
                <div className="space-y-4 pt-4 border-t border-primary-100">
                   <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Card Number</label>
                    <input required type="text" className="input-field py-2" placeholder="0000 0000 0000 0000" defaultValue="4242 4242 4242 4242" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Expiry Date</label>
                      <input required type="text" className="input-field py-2" placeholder="MM/YY" defaultValue="12/25" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">CVC</label>
                      <input required type="text" className="input-field py-2" placeholder="123" defaultValue="123" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Summary</h2>
              
              <div className="flex justify-between items-center text-lg font-bold text-gray-900 mb-8 border-b border-gray-100 pb-4">
                <span>Total to Pay</span>
                <span className="text-primary-600">₦{total.toLocaleString()}</span>
              </div>
              
              {settings && !settings.isOpen && (
                <div className="mb-4 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3">
                  <AlertCircle className="text-rose-500 shrink-0 mt-0.5" size={18} />
                  <p className="text-xs text-rose-700 font-medium">
                    We are currently closed and not accepting new orders. Please check back later!
                  </p>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading || (settings && !settings.isOpen)}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : (settings && !settings.isOpen ? 'Store Closed' : 'Place Order')} <ChevronRight size={20} />
              </button>
              <p className="text-xs text-center text-gray-400 mt-4">
                By placing this order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
