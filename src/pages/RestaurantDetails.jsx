import { useParams } from 'react-router-dom';
import { Star, Clock, MapPin, Info, ArrowLeft } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { Link } from 'react-router-dom';

const RestaurantDetails = () => {
  const { id } = useParams();

  // Mock data
  const restaurant = {
    id,
    name: 'The Spice House',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    categories: ['Indian', 'Curry', 'Spicy'],
    rating: 4.7,
    reviews: 320,
    deliveryTime: '25-40 min',
    deliveryFee: '$2.99',
    distance: '2.4 km',
    minOrder: '$15.00',
    about: 'Authentic Indian cuisine made with love and traditional recipes passed down through generations. Known for our signature butter chicken and garlic naan.',
  };

  const menu = [
    { id: 1, name: 'Butter Chicken', restaurant: restaurant.name, price: 16.99, rating: 4.9, reviews: 156, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Main Course' },
    { id: 2, name: 'Garlic Naan', restaurant: restaurant.name, price: 4.50, rating: 4.8, reviews: 89, image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Breads' },
    { id: 3, name: 'Chicken Tikka Masala', restaurant: restaurant.name, price: 15.99, rating: 4.7, reviews: 112, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Main Course' },
    { id: 4, name: 'Vegetable Samosa', restaurant: restaurant.name, price: 6.99, rating: 4.6, reviews: 67, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Appetizers' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 w-full">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <Link to="/restaurants" className="absolute top-6 left-6 z-20 bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
          <ArrowLeft size={20} className="text-gray-900" />
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        {/* Info Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-10 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {restaurant.categories.map((category, idx) => (
                  <span key={idx} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-sm font-medium">
                    {category}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1.5 font-medium text-gray-900">
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
                  {restaurant.rating} <span className="text-gray-500 font-normal">({restaurant.reviews} ratings)</span>
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                <span className="flex items-center gap-1.5">
                  <Clock size={16} className="text-gray-400" />
                  {restaurant.deliveryTime}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-gray-400" />
                  {restaurant.distance}
                </span>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4 md:min-w-[200px] flex flex-col gap-3 border border-gray-100">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Delivery Fee</span>
                <span className="font-medium text-gray-900">{restaurant.deliveryFee}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Minimum Order</span>
                <span className="font-medium text-gray-900">{restaurant.minOrder}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-100">
            <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Info size={18} className="text-primary-500" /> About
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{restaurant.about}</p>
          </div>
        </div>

        {/* Menu */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Menu</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menu.map(item => (
              <FoodCard key={item.id} food={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
