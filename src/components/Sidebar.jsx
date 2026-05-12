import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Heart, 
  Bell, 
  Settings, 
  LogOut,
  User,
  MapPin
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to logout", error);
    }
  };

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Orders', path: '/orders', icon: ShoppingBag },
    { name: 'Track Order', path: '/tracking', icon: MapPin },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Notifications', path: '/notifications', icon: Bell },
  ];

  const accountItems = [
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      isActive 
        ? 'bg-primary-50 text-primary-600 font-medium' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`;

  return (
    <div className="w-64 bg-white h-full border-r border-gray-100 flex flex-col py-6">
      <div className="px-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        <div className="space-y-1 mb-8">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.name} to={item.path} className={navClass} end>
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="space-y-1">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Account
          </p>
          {accountItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.name} to={item.path} className={navClass}>
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-auto">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors mt-4"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
