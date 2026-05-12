import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary-500 text-white p-1.5 rounded-lg">
                <ShoppingBag size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">
                Quick<span className="text-primary-500">bite</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Fast, fresh, and hot. Delivering your favorite meals from top restaurants right to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <Phone size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <MapPin size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Contact</Link></li>
              <li><Link to="/careers" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Careers</Link></li>
              <li><Link to="/blog" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/faq" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Help & FAQ</Link></li>
              <li><Link to="/terms" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link to="/refund" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Newsletter</h3>
            <p className="text-gray-500 text-sm mb-4">Subscribe to get special offers and updates.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
              />
              <button 
                type="submit" 
                className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-r-lg text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Quickbite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
