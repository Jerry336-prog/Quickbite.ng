import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Star, Clock, Minus, Plus, ShoppingBag, ArrowLeft, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getFoodById, toggleFavorite } from '../services/db';
import Loader from '../components/Loader';
import { toast } from 'react-hot-toast';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchFood = async () => {
      setLoading(true);
      const data = await getFoodById(id);
      setFood(data);
      if (user?.favorites?.includes(id)) {
        setIsFavorite(true);
      }
      setLoading(false);
    };
    fetchFood();
  }, [id, user?.favorites]);

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    try {
      const res = await toggleFavorite(user.uid, id);
      setIsFavorite(res.isFavorite);
      toast.success(res.isFavorite ? 'Added to favorites' : 'Removed from favorites');
    } catch (error) {
      toast.error('Failed to update favorites');
    }
  };

  if (loading) return <Loader />;
  if (!food) return <div className="text-center py-20">Food not found</div>;

  const handleAddToCart = () => {
    // Add multiple items based on quantity
    for (let i = 0; i < quantity; i++) {
      addToCart(food);
    }
    toast.success(`${quantity} ${food.name} added to cart`);
  };

  const numericPrice = typeof food.price === 'string' 
    ? parseFloat(food.price.replace(/\$/g, '')) 
    : food.price;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
+
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-3xl overflow-hidden shadow-sm relative">
              <img src={food.image} alt={food.name} className="w-full h-auto aspect-square object-cover" />
              <button 
                onClick={handleToggleFavorite}
                className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-md text-gray-400 hover:text-red-500 transition-colors"
              >
                <Heart size={24} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm text-primary-600 font-medium mb-3 bg-primary-50 w-fit px-3 py-1 rounded-full">
                <Clock size={16} /> {food.time || '20-30 min'}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{food.name}</h1>
              <p className="text-lg text-gray-500 hover:text-primary-600 transition-colors cursor-pointer w-fit" onClick={() => navigate(`/restaurants/${food.restaurantId}`)}>
                By {food.restaurant || 'Quickbite Kitchen'}
              </p>
            </div>

            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400 fill-yellow-400" size={24} />
                <span className="text-xl font-bold text-gray-900">{food.rating || '4.5'}</span>
                <span className="text-gray-500">({food.reviews || '120+'} reviews)</span>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-gray-500 flex items-center gap-2">
                <span className="bg-gray-100 p-1.5 rounded-md">🔥</span> {food.calories || '500 kcal'}
              </div>
            </div>

            <div className="mb-8 flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{food.description || 'No description available for this item.'}</p>
              
              {food.ingredients && (
                <>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {food.ingredients.map((ing, idx) => (
                      <span key={idx} className="bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg text-sm text-gray-700">
                        {ing}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Action Area */}
            <div className="flex items-center gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-100">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-bold text-gray-900 w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>

              <button 
                onClick={handleAddToCart}
                className="flex-1 btn-primary py-4 text-lg flex items-center justify-center gap-3 shadow-primary-500/25"
              >
                <ShoppingBag size={24} />
                Add to Cart - ₦{(numericPrice * quantity).toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
