import { Link } from 'react-router-dom';
import { Star, Plus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toggleFavorite } from '../services/db';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  
  // Mock data if not provided
  const data = food || {
    id: 1,
    name: 'Spicy Chicken Burger',
    restaurant: 'Quickbite Kitchen',
    price: 12.99,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    category: 'Burger',
    time: '20-30 min'
  };

  const [isFavorited, setIsFavorited] = useState(user?.favorites?.includes(data.id));

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    try {
      const res = await toggleFavorite(user.uid, data.id);
      setIsFavorited(res.isFavorite);
      toast.success(res.isFavorite ? 'Added to favorites' : 'Removed from favorites');
    } catch (error) {
      toast.error('Failed to update favorites');
    }
  };

  return (
    <div className="card-base group relative">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={data.image} 
          alt={data.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Favorite Button */}
        <button 
          onClick={handleFavorite}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm z-20 ${
            isFavorited ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
        </button>

        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm flex items-center gap-1">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          {data.rating || '4.5'} <span className="text-gray-500 font-normal">({data.reviews || '120+'})</span>
        </div>
        
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-gray-600 shadow-sm">
          {data.time || '25 min'}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <Link to={`/food/${data.id}`} className="hover:text-primary-500 transition-colors">
            <h3 className="font-bold text-gray-900 text-lg line-clamp-1">{data.name}</h3>
          </Link>
        </div>
        <p className="text-gray-500 text-sm mb-3">{data.restaurant || 'Quickbite Kitchen'}</p>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-primary-600">
            {typeof data.price === 'number' ? `₦${data.price.toLocaleString()}` : (data.price?.startsWith('₦') ? data.price : `₦${data.price}`)}
          </span>
          <button 
            onClick={() => addToCart(data)}
            className="bg-primary-50 hover:bg-primary-500 text-primary-600 hover:text-white p-2.5 rounded-full transition-colors"
            aria-label="Add to cart"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
