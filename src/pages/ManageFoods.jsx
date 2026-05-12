import { Plus, Search, Edit, Trash2, X, Loader2, Star, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getFoods, addFood, updateFood, deleteFood, getRestaurants } from '../services/db';
import { toast, Toaster } from 'react-hot-toast';
import Loader from '../components/Loader';

const ManageFoods = () => {
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: 'In Stock',
    image: '',
    restaurant: '',
    restaurantId: '',
    rating: '4.5',
    time: '20-30 min'
  });

  const fetchData = async () => {
    setLoading(true);
    const [foodsData, restaurantsData] = await Promise.all([
      getFoods(),
      getRestaurants()
    ]);
    setFoods(foodsData);
    setRestaurants(restaurantsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (food = null) => {
    if (food) {
      setEditingFood(food);
      let cleanPrice = food.price ? food.price.toString().replace(/\$/g, '') : '';
      setFormData({
        name: food.name || '',
        price: cleanPrice,
        category: food.category || '',
        stock: food.stock || 'In Stock',
        image: food.image || '',
        restaurant: food.restaurant || '',
        restaurantId: food.restaurantId || '',
        rating: food.rating || '4.5',
        time: food.time || '20-30 min'
      });
    } else {
      setEditingFood(null);
      setFormData({
        name: '',
        price: '',
        category: '',
        stock: 'In Stock',
        image: '',
        restaurant: '',
        restaurantId: '',
        rating: '4.5',
        time: '20-30 min'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingFood(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const numericPrice = parseFloat(formData.price.toString().replace(/\$/g, ''));
      if (isNaN(numericPrice)) {
        toast.error('Invalid price format');
        return;
      }

      if (!formData.restaurantId) {
        toast.error('Please select a restaurant');
        return;
      }

      const selectedRestaurant = restaurants.find(r => r.id === formData.restaurantId);

      const payload = {
        ...formData,
        price: numericPrice,
        restaurant: selectedRestaurant.name,
        restaurantId: formData.restaurantId,
        rating: parseFloat(formData.rating),
        updatedAt: new Date().toISOString()
      };

      if (editingFood) {
        await updateFood(editingFood.id, payload);
        toast.success('Food updated successfully');
      } else {
        await addFood(payload);
        toast.success('Food added successfully');
      }
      handleCloseModal();
      fetchData();
    } catch (error) {
      console.error(error);
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteFood(id);
        toast.success('Food deleted successfully');
        fetchFoods();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const filteredFoods = foods.filter(food => 
    food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    food.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading && !isModalOpen) return <Loader />;

  return (
    <div>
      <Toaster position="top-center" />
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Foods</h1>
          <p className="text-gray-500">Add, edit, or remove menu items.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary flex items-center gap-2 shrink-0">
          <Plus size={18} /> Add New Food
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search foods..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                <th className="p-4 font-medium">Food Name</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Rating/Time</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredFoods.length > 0 ? (
                filteredFoods.map((food) => (
                  <tr key={food.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={food.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-medium text-gray-900">{food.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600">{food.category}</td>
                    <td className="p-4 font-medium text-gray-900">
                      ₦{typeof food.price === 'number' ? food.price.toLocaleString() : food.price.toString().replace(/\$/g, '')}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col text-xs gap-1">
                        <span className="flex items-center gap-1 text-yellow-600 font-bold">
                          <Star size={12} fill="currentColor" /> {food.rating || 'N/A'}
                        </span>
                        <span className="flex items-center gap-1 text-gray-500">
                          <Clock size={12} /> {food.time || 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleOpenModal(food)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                          <Edit size={18} />
                        </button>
                        <button onClick={() => handleDelete(food.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">No foods found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold">{editingFood ? 'Edit Food' : 'Add New Food'}</h2>
              <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₦)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    placeholder="12.99"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant</label>
                  <select 
                    required
                    value={formData.restaurantId}
                    onChange={(e) => setFormData({...formData, restaurantId: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="">Select Restaurant</option>
                    {restaurants.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select 
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="">Select Category</option>
                    <option value="Local Cuisines">Local Cuisines</option>
                    <option value="Sea Food">Sea Food</option>
                    <option value="Rice Dish">Rice Dishes (Jollof, etc.)</option>
                    <option value="Proteins">Proteins (Suya, Fish, Meat)</option>
                    <option value="Small Chops">Small Chops & Snacks</option>
                    <option value="Burger">Burger</option>
                    <option value="Pizza">Pizza</option>
                    <option value="Sushi">Sushi</option>
                    <option value="Salad">Salad</option>
                    <option value="Pasta">Pasta</option>
                    <option value="Drinks">Drinks & Beverages</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    min="1"
                    max="5"
                    required
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Time</label>
                  <input 
                    type="text" 
                    required
                    placeholder="20-30 min"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select 
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input 
                  type="text" 
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={handleCloseModal} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-primary-500 text-white rounded-xl font-bold flex items-center justify-center gap-2">
                  {editingFood ? 'Update Food' : 'Add Food'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageFoods;
