import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toggleRestaurantFavorite } from '../services/db';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const RestaurantCard = ({ restaurant }) => {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (user?.favRestaurants) {
      setIsFavorite(user.favRestaurants.includes(restaurant?.id));
    }
  }, [user, restaurant]);

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to favorite restaurants');
      return;
    }
    try {
      const result = await toggleRestaurantFavorite(user.uid, restaurant.id);
      setIsFavorite(result.isFavorite);
      toast.success(result.isFavorite ? 'Added to favorites' : 'Removed from favorites');
    } catch (error) {
      toast.error('Failed to update favorites');
    }
  };

  const data = restaurant;

  return (
    <Link to={`/restaurants/${data.id}`} className="block group">
      <div className="card-base">
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <img 
            src={data.image} 
            alt={data.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          
          <button 
            onClick={handleToggleFavorite}
            className="absolute top-4 right-4 z-20 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-rose-500 transition-all shadow-lg"
          >
            <Heart size={20} className={isFavorite ? 'fill-rose-500 text-rose-500' : ''} />
          </button>
          
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white font-bold text-xl mb-1">{data.name}</h3>
            <div className="flex items-center gap-3 text-white/90 text-sm">
              <span className="flex items-center gap-1">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                {data.rating} ({data.reviews})
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {data.deliveryTime}
              </span>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {data.categories.map((category, idx) => (
              <span key={idx} className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs font-medium">
                {category}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-gray-100">
            <span className="flex items-center gap-1">
              <MapPin size={16} className="text-primary-500" />
              {data.distance}
            </span>
            <span>Delivery: {data.deliveryFee}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
