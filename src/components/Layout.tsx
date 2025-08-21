import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  Building2, 
  Brain, 
  Bell,
  Search,
  User,
  Menu,
  X
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Centers', href: '/centers', icon: Building2 },
    { name: 'Predictions', href: '/predictions', icon: Brain },
    { name: 'Notifications', href: '/notifications', icon: Bell },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'block' : 'hidden'} fixed inset-0 z-50 lg:relative lg:inset-auto lg:z-auto lg:block lg:w-64 bg-walmart-blue transition-all duration-300`}>
        <div className="flex items-center justify-between p-4 border-b border-walmart-blue-dark">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-walmart-yellow rounded-full flex items-center justify-center">
              <span className="text-walmart-blue font-bold text-lg">W</span>
            </div>
            <span className="ml-3 text-white font-semibold text-lg">Walmart Admin</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white hover:text-walmart-yellow"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="mt-5 px-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`${
                  isActive 
                    ? 'bg-walmart-blue-dark text-walmart-yellow' 
                    : 'text-white hover:bg-walmart-blue-dark hover:text-walmart-yellow'
                } group flex items-center px-2 py-2 text-base font-medium rounded-md transition-colors duration-200 mb-1`}
              >
                <Icon className="mr-4 h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <div className="ml-4 flex items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search centers, products..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-walmart-blue focus:border-transparent w-64"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="w-6 h-6 text-gray-500 hover:text-walmart-blue cursor-pointer" />
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">3</span>
                </span>
              </div>
              
              <div className="relative">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-walmart-blue">
                  <User className="w-6 h-6" />
                  <span className="hidden md:block">Admin</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;