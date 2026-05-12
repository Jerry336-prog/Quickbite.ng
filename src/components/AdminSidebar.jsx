import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  UtensilsCrossed,
  Settings, 
  LogOut,
  X,
  PieChart,
  Store
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = ({ isOpen, setIsOpen }) => {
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
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Restaurants', path: '/admin/restaurants', icon: Store },
    { name: 'Manage Foods', path: '/admin/foods', icon: UtensilsCrossed },
    { name: 'Manage Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Analytics', path: '/admin/analytics', icon: PieChart },
  ];

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      isActive 
        ? 'bg-primary-500 text-white font-medium shadow-md shadow-primary-500/20' 
        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
    }`;

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="bg-primary-500 text-white p-1.5 rounded-lg">
            <UtensilsCrossed size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Quick<span className="text-primary-500">Admin</span>
          </span>
        </div>
        <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
          <X size={24} />
        </button>
      </div>

      <div className="flex flex-col h-[calc(100%-73px)]">
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Management
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.name} to={item.path} className={navClass} end={item.path === '/admin'}>
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <div className="pt-6 mt-6 border-t border-gray-800">
             <NavLink to="/admin/settings" className={navClass}>
                <Settings size={20} />
                <span>Settings</span>
              </NavLink>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full bg-gray-800 hover:bg-red-500/10 hover:text-red-500 text-gray-300 py-3 rounded-xl transition-all"
          >
            <LogOut size={18} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
