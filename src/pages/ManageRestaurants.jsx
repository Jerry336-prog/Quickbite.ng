import { Plus, Search, Edit, Trash2, X, Loader2, MapPin, Phone, Globe, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getRestaurants, addRestaurant, updateRestaurant, deleteRestaurant } from '../services/db';
import { toast, Toaster } from 'react-hot-toast';
import Loader from '../components/Loader';

const ManageRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    categories: '', // Comma separated string for input
    rating: '4.5',
    reviews: '120',
    image: '',
    deliveryTime: '20-30 min',
    deliveryFee: '500',
    distance: '2.5 km',
    isPopular: false
  });

  const fetchRestaurants = async () => {
    setLoading(true);
    const data = await getRestaurants();
    setRestaurants(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleOpenModal = (restaurant = null) => {
    if (restaurant) {
      setEditingRestaurant(restaurant);
      setFormData({
        name: restaurant.name || '',
        address: restaurant.address || '',
        phone: restaurant.phone || '',
        categories: Array.isArray(restaurant.categories) ? restaurant.categories.join(', ') : restaurant.categories || '',
        rating: restaurant.rating || '4.5',
        reviews: restaurant.reviews || '120',
        image: restaurant.image || '',
        deliveryTime: restaurant.deliveryTime || '20-30 min',
        deliveryFee: restaurant.deliveryFee || '500',
        distance: restaurant.distance || '2.5 km',
        isPopular: restaurant.isPopular || false
      });
    } else {
      setEditingRestaurant(null);
      setFormData({
        name: '',
        address: '',
        phone: '',
        categories: '',
        rating: '4.5',
        reviews: '120',
        image: '',
        deliveryTime: '20-30 min',
        deliveryFee: '500',
        distance: '2.5 km',
        isPopular: false
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRestaurant(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        categories: formData.categories.split(',').map(c => c.trim()).filter(c => c !== ''),
        rating: parseFloat(formData.rating),
        reviews: parseInt(formData.reviews),
        // Ensure deliveryFee has currency symbol if it's a number
        deliveryFee: formData.deliveryFee.toString().startsWith('₦') ? formData.deliveryFee : `₦${formData.deliveryFee}`
      };

      if (editingRestaurant) {
        const updatePayload = {
          ...editingRestaurant,
          ...payload,
          updatedAt: new Date().toISOString()
        };
        await updateRestaurant(editingRestaurant.id, updatePayload);
        toast.success('Restaurant updated successfully');
      } else {
        await addRestaurant(payload);
        toast.success('Restaurant added successfully');
      }
      handleCloseModal();
      fetchRestaurants();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this restaurant? All associated dishes might become orphaned.')) {
      try {
        await deleteRestaurant(id);
        toast.success('Restaurant deleted successfully');
        fetchRestaurants();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (Array.isArray(r.categories) ? r.categories.join(' ') : r.categories || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading && !isModalOpen) return <Loader />;

  return (
    <div>
      <Toaster position="top-center" />
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Restaurants</h1>
          <p className="text-gray-500">Add or edit restaurant partners.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary flex items-center gap-2 shrink-0">
          <Plus size={18} /> Add New Restaurant
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search restaurants..." 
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
                <th className="p-4 font-medium">Restaurant</th>
                <th className="p-4 font-medium">Cuisine</th>
                <th className="p-4 font-medium">Address</th>
                <th className="p-4 font-medium">Contact</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredRestaurants.length > 0 ? (
                filteredRestaurants.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={r.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <span className="font-medium text-gray-900 block">{r.name}</span>
                          <span className="text-xs text-yellow-600 flex items-center gap-0.5">
                            <Star size={10} fill="currentColor" /> {r.rating}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                       {Array.isArray(r.categories) ? r.categories.join(', ') : r.categories}
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                       <span className="line-clamp-1">{r.address}</span>
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                      <div>{r.phone}</div>
                      <div className="text-xs text-gray-400">Fee: {r.deliveryFee}</div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleOpenModal(r)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                          <Edit size={18} />
                        </button>
                        <button onClick={() => handleDelete(r.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">No restaurants found</td>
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
              <h2 className="text-xl font-bold">{editingRestaurant ? 'Edit Restaurant' : 'Add New Restaurant'}</h2>
              <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant Name</label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categories (comma separated)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Local Cuisines, Sea Food, Fast Food"
                    value={formData.categories}
                    onChange={(e) => setFormData({...formData, categories: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reviews</label>
                    <input 
                      type="number" 
                      required
                      value={formData.reviews}
                      onChange={(e) => setFormData({...formData, reviews: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="text" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Time</label>
                  <input 
                    type="text" 
                    required
                    placeholder="20-30 min"
                    value={formData.deliveryTime}
                    onChange={(e) => setFormData({...formData, deliveryTime: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Fee (₦)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="500"
                    value={formData.deliveryFee}
                    onChange={(e) => setFormData({...formData, deliveryFee: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Distance (e.g., 2.4 km)</label>
                <input 
                  type="text" 
                  required
                  placeholder="2.4 km"
                  value={formData.distance}
                  onChange={(e) => setFormData({...formData, distance: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    required
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="isPopular"
                  checked={formData.isPopular}
                  onChange={(e) => setFormData({...formData, isPopular: e.target.checked})}
                  className="rounded text-primary-500 focus:ring-primary-500"
                />
                <label htmlFor="isPopular" className="text-sm font-medium text-gray-700">Mark as Popular Restaurant</label>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={handleCloseModal} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-primary-500 text-white rounded-xl font-bold">
                  {editingRestaurant ? 'Update Restaurant' : 'Add Restaurant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRestaurants;
