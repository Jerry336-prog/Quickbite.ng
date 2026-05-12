import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0 bg-white p-4 rounded-xl shadow-sm mb-3">
      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-bold text-gray-900">{item.name}</h4>
          <button 
            onClick={() => removeFromCart(item.id)}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
        <p className="text-gray-500 text-sm mb-3">{item.restaurant}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-100">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-white rounded-md shadow-sm transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="font-semibold text-gray-900 w-4 text-center text-sm">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-white rounded-md shadow-sm transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>
          
          <span className="font-bold text-primary-600">
            ₦{((typeof item.price === 'string' ? parseFloat(item.price.replace(/\$/g, '')) : item.price) * item.quantity).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
