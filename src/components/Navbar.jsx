import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User, X, LogOut, LayoutDashboard, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

const Navbar = ({ isDashboard = false }) => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Restaurants', path: '/restaurants' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary-500 text-white p-2 rounded-xl">
              <ShoppingBag size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              Quick<span className="text-primary-500">bite</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          {!isDashboard && (
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary-500 ${
                    location.pathname === link.path
                      ? 'text-primary-500'
                      : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {!isDashboard && (
              <Link
                to="/search"
                className="text-gray-600 hover:text-primary-500 transition-colors hidden sm:block"
              >
                <Search size={22} />
              </Link>
            )}

            <Link
              to="/cart"
              className="text-gray-600 hover:text-primary-500 transition-colors relative"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="hidden lg:flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-black transition-all"
                  >
                    Admin Panel
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  className="hidden sm:flex items-center gap-2 bg-gray-50 hover:bg-gray-100 p-1 pr-3 rounded-full transition-all border border-gray-100"
                >
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.name} 
                      className="w-8 h-8 rounded-full object-cover border border-white shadow-sm"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {user.name?.[0] || 'U'}
                    </div>
                  )}
                  <span className="text-sm font-bold text-gray-800">
                    {user.name?.split(' ')[0] || 'Account'}
                  </span>
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:block text-sm font-medium text-white bg-primary-500 hover:bg-primary-600 px-5 py-2 rounded-full shadow-sm shadow-primary-500/30 transition-all active:scale-95"
              >
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden text-gray-600 p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60] pt-16">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Dropdown Content */}
          <div className="relative bg-white border-b border-gray-100 shadow-xl animate-slide-down overflow-hidden">
            <div className="p-6 space-y-8">
              <nav className="grid gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-lg font-bold transition-all px-2 ${
                      location.pathname === link.path
                        ? 'text-primary-500 translate-x-2'
                        : 'text-gray-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="pt-6 border-t border-gray-100">
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
                      {user.photoURL ? (
                        <img 
                          src={user.photoURL} 
                          alt={user.name} 
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                          {user.name?.[0] || 'U'}
                        </div>
                      )}
                      <div>
                        <p className="font-extrabold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <Link 
                        to="/dashboard" 
                        className="flex items-center justify-center gap-2 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all"
                      >
                        <LayoutDashboard size={18} /> Dashboard
                      </Link>
                      {user.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          className="flex items-center justify-center gap-2 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all"
                        >
                          <UtensilsCrossed size={18} /> Admin
                        </Link>
                      )}
                    </div>

                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 py-4 text-rose-600 font-bold border-2 border-rose-100 rounded-2xl hover:bg-rose-50 transition-all"
                    >
                      <LogOut size={20} /> Sign Out
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-primary-500 text-white font-bold rounded-2xl hover:bg-primary-600 shadow-lg shadow-primary-500/20 transition-all"
                  >
                    Sign In to Quickbite
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
