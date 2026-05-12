import { Bell, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';

const Settings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [prefs, setPrefs] = useState({
    orderUpdates: true,
    promotions: false
  });

  const [passwords, setPasswords] = useState({
    current: '',
    new: ''
  });

  useEffect(() => {
    if (user?.settings) {
      setPrefs(user.settings);
    }
  }, [user]);

  const handleToggle = async (key) => {
    const newPrefs = { ...prefs, [key]: !prefs[key] };
    setPrefs(newPrefs);
    
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, { settings: newPrefs });
      toast.success('Preferences updated');
    } catch (error) {
      toast.error('Failed to update preferences');
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (!passwords.current || !passwords.new) {
      toast.error('Please fill in both password fields');
      return;
    }

    setLoading(true);
    try {
      const userObj = auth.currentUser;
      const credential = EmailAuthProvider.credential(userObj.email, passwords.current);
      
      await reauthenticateWithCredential(userObj, credential);
      await updatePassword(userObj, passwords.new);
      
      toast.success('Password updated successfully!');
      setPasswords({ current: '', new: '' });
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to update password. Check your current password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Toaster position="top-center" />
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>

      <div className="space-y-6">
        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-1">
              <Bell className="text-gray-400" size={20} />
              <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
            </div>
            <p className="text-gray-500 text-sm">Manage how you receive updates and alerts.</p>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Order Updates</p>
                <p className="text-sm text-gray-500">Get notified about your order status.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={prefs.orderUpdates} 
                  onChange={() => handleToggle('orderUpdates')}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Promotions & Offers</p>
                <p className="text-sm text-gray-500">Receive special discounts and promotions.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={prefs.promotions} 
                  onChange={() => handleToggle('promotions')}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-1">
              <Lock className="text-gray-400" size={20} />
              <h2 className="text-lg font-bold text-gray-900">Security</h2>
            </div>
            <p className="text-gray-500 text-sm">Update your password and secure your account.</p>
          </div>
          <form className="p-6 space-y-4" onSubmit={handlePasswordUpdate}>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
               <input 
                type="password" 
                className="input-field max-w-md" 
                placeholder="••••••••" 
                value={passwords.current}
                onChange={(e) => setPasswords({...passwords, current: e.target.value})}
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
               <input 
                type="password" 
                className="input-field max-w-md" 
                placeholder="••••••••" 
                value={passwords.new}
                onChange={(e) => setPasswords({...passwords, new: e.target.value})}
               />
            </div>
            <button type="submit" disabled={loading} className="btn-primary mt-2 flex items-center gap-2">
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
