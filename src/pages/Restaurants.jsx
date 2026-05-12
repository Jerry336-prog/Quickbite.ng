import { useState, useEffect } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import { Filter } from 'lucide-react';
import { getRestaurants } from '../services/db';
import Loader from '../components/Loader';

const Restaurants = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      const data = await getRestaurants();
      setRestaurants(data);
      setLoading(false);
    };
    fetchRestaurants();
  }, []);

  const categories = ['All', 'Seafood', 'Local Cuisine', 'Rice Dishes', 'Proteins', 'Small Chops', 'Fast Food', 'Continental'];
  
  const filteredRestaurants = activeCategory === 'All' 
    ? restaurants 
    : restaurants.filter(r => 
        Array.isArray(r.categories) 
          ? r.categories.includes(activeCategory) 
          : r.categories === activeCategory
      );

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">All Restaurants</h1>
            <p className="text-gray-500">Discover top-rated places near you</p>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shrink-0">
            <Filter size={18} /> Filters
          </button>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-8 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === category
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-500 hover:text-primary-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Restaurants;
