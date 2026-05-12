import { Outlet, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import MobileBottomNav from '../components/MobileBottomNav';
import { Home } from 'lucide-react';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar isDashboard={true} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      
      <MobileBottomNav isDashboard={true} />

      {/* Floating Home Button */}
      <Link 
        to="/" 
        className="fixed bottom-24 md:bottom-8 right-6 z-50 p-4 bg-primary-500 text-white rounded-full shadow-2xl hover:bg-primary-600 transition-all hover:scale-110 group"
        title="Go to Website"
      >
        <Home size={24} />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Back to Home
        </span>
      </Link>
    </div>
  );
};

export default DashboardLayout;
