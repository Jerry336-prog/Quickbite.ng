import { Store, Truck, DollarSign, Clock, Save, Globe, ShieldCheck, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { toast, Toaster } from 'react-hot-toast';
import Loader from '../components/Loader';

const AdminSettings = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    restaurantName: 'Quickbite Nigeria',
    contactEmail: 'admin@quickbite.ng',
    phone: '+234 800 123 4567',
    address: '123 Victoria Island, Lagos',
    deliveryFee: 500,
    minOrder: 1500,
    taxRate: 7.5,
    isOpen: true,
    estimatedTime: '30-45 mins'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'global');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setSettings(docSnap.data());
        }
      } catch (error) {
        console.error("Settings fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'global'), settings);
      toast.success('Global settings updated successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl">
      <Toaster position="top-center" />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Platform Settings</h1>
        <p className="text-gray-500">Configure global parameters for your food delivery platform.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8 pb-12">
        {/* Restaurant Info */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <Store className="text-primary-500" size={24} />
            <h2 className="text-lg font-bold text-gray-900">Restaurant Information</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Business Name</label>
              <input 
                type="text" 
                className="input-field"
                value={settings.restaurantName}
                onChange={(e) => setSettings({...settings, restaurantName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Contact Email</label>
              <input 
                type="email" 
                className="input-field"
                value={settings.contactEmail}
                onChange={(e) => setSettings({...settings, contactEmail: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <input 
                type="text" 
                className="input-field"
                value={settings.phone}
                onChange={(e) => setSettings({...settings, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Address</label>
              <input 
                type="text" 
                className="input-field"
                value={settings.address}
                onChange={(e) => setSettings({...settings, address: e.target.value})}
              />
            </div>
          </div>
        </div>

        {/* Financial Settings */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <DollarSign className="text-primary-500" size={24} />
            <h2 className="text-lg font-bold text-gray-900">Fees & Rates</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Delivery Fee (₦)</label>
              <input 
                type="number" 
                className="input-field"
                value={settings.deliveryFee}
                onChange={(e) => setSettings({...settings, deliveryFee: Number(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Min. Order (₦)</label>
              <input 
                type="number" 
                className="input-field"
                value={settings.minOrder}
                onChange={(e) => setSettings({...settings, minOrder: Number(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Tax Rate (%)</label>
              <input 
                type="number" 
                step="0.1"
                className="input-field"
                value={settings.taxRate}
                onChange={(e) => setSettings({...settings, taxRate: Number(e.target.value)})}
              />
            </div>
          </div>
        </div>

        {/* Operational Settings */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <Clock className="text-primary-500" size={24} />
            <h2 className="text-lg font-bold text-gray-900">Operations</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Est. Delivery Time</label>
              <input 
                type="text" 
                className="input-field"
                placeholder="30-45 mins"
                value={settings.estimatedTime}
                onChange={(e) => setSettings({...settings, estimatedTime: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Store Status</label>
              <div className="flex items-center gap-4 pt-2">
                 <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={settings.isOpen}
                      onChange={() => setSettings({...settings, isOpen: !settings.isOpen})}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                  <span className={`text-sm font-bold ${settings.isOpen ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {settings.isOpen ? 'OPEN FOR BUSINESS' : 'CLOSED TEMPORARILY'}
                  </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            type="submit" 
            disabled={saving}
            className="btn-primary px-10 py-4 flex items-center gap-2 text-lg shadow-xl shadow-primary-500/20"
          >
            {saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
            {saving ? 'Saving...' : 'Save All Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
