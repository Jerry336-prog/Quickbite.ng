import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin, Truck, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';
import SkeletonLoader from '../components/SkeletonLoader';
import { getFoods, getGlobalSettings, getRestaurants } from '../services/db';

const Home = () => {
  const [popularFoods, setPopularFoods] = useState([]);
  const [popularRestaurants, setPopularRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const [foods, restaurants, settingsData] = await Promise.all([
        getFoods(4),
        getRestaurants(),
        getGlobalSettings()
      ]);
      setPopularFoods(foods);
      // Filter for popular restaurants or just take the first 3
      const popular = restaurants.filter(r => r.isPopular).slice(0, 3);
      setPopularRestaurants(popular.length > 0 ? popular : restaurants.slice(0, 3));
      setSettings(settingsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const categories = [
    { name: 'Swallow', icon: '🍲' },
    { name: 'Rice Dish', icon: '🍚' },
    { name: 'Proteins', icon: '🍢' },
    { name: 'Burger', icon: '🍔' },
    { name: 'Pizza', icon: '🍕' },
    { name: 'Drinks', icon: '🥤' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-primary-50 overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary-200 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-yellow-200 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-full md:w-1/2 space-y-8">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border font-medium text-sm ${settings?.isOpen ? 'border-primary-100 text-primary-600' : 'border-rose-100 text-rose-600'}`}>
                {settings?.isOpen ? (
                  <><Truck size={16} /> Fast Delivery in {settings?.estimatedTime || '30 mins'}</>
                ) : (
                  <><AlertCircle size={16} /> Currently Closed</>
                )}
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                The Fastest <br />
                Delivery in <span className="text-primary-500">Your City</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Craving your favorite food? Get it delivered hot and fresh directly to your doorstep with our lightning-fast service.
              </p>
              
              <div className="max-w-md w-full">
                <SearchBar placeholder="What are you craving today?" />
              </div>
            </div>
            
            <div className="w-full md:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Delicious food" 
                className="rounded-full w-full max-w-lg mx-auto shadow-2xl border-8 border-white object-cover aspect-square animate-[spin_60s_linear_infinite]"
              />
              {/* Floating badges */}
              <div className="absolute top-10 right-10 bg-white p-3 rounded-2xl shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                <span className="text-2xl">🔥</span>
              </div>
              <div className="absolute bottom-20 left-10 bg-white p-3 rounded-2xl shadow-lg animate-bounce" style={{ animationDuration: '4s' }}>
                <span className="text-2xl">🌟</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Explore Categories</h2>
            <p className="text-gray-500">Discover flavors from around the world</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link key={category.name} to={`/search?category=${category.name}`} className="group">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:border-primary-200 hover:-translate-y-1 transition-all">
                <div className="w-16 h-16 mx-auto bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4 group-hover:bg-primary-50 transition-colors">
                  {category.icon}
                </div>
                <h3 className="font-medium text-gray-900">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Popular Right Now</h2>
              <p className="text-gray-500">The most ordered dishes in your area</p>
            </div>
            <Link to="/search" className="hidden sm:flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors">
              See All <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => <SkeletonLoader key={i} />)
            ) : (
              popularFoods.map(food => (
                <FoodCard key={food.id} food={food} />
              ))
            )}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/search" className="btn-secondary w-full justify-center">
              View All Food
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Restaurants */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Featured Restaurants</h2>
              <p className="text-gray-500">Order from the best restaurants in town</p>
            </div>
            <Link to="/restaurants" className="hidden sm:flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors">
              View All <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse"></div>)
            ) : (
              popularRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
        <p className="text-gray-500 mb-16 max-w-2xl mx-auto">Get your favorite food in 3 simple steps</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-gray-200 -z-10 transform -translate-y-1/2 border-dashed border-t-2 border-gray-300"></div>
          
          <div className="bg-white p-6">
            <div className="w-20 h-20 mx-auto bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Choose Location</h3>
            <p className="text-gray-500">Enter your address to see restaurants delivering to your area.</p>
          </div>
          
          <div className="bg-white p-6">
            <div className="w-20 h-20 mx-auto bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Pick Your Food</h3>
            <p className="text-gray-500">Browse menus, read reviews, and select your favorite meals.</p>
          </div>
          
          <div className="bg-white p-6">
            <div className="w-20 h-20 mx-auto bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Fast Delivery</h3>
            <p className="text-gray-500">Track your order in real-time until it arrives at your door.</p>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-primary-600 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to order delicious food?</h2>
          <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of happy customers who trust Quickbite for their daily meals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/restaurants" className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-3 rounded-xl font-bold text-lg shadow-lg transition-colors">
              Find Restaurants
            </Link>
            <Link to="/register" className="bg-primary-800 text-white hover:bg-primary-900 border border-primary-700 px-8 py-3 rounded-xl font-bold text-lg shadow-lg transition-colors">
              Create an Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
