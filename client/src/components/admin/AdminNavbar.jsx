import React from 'react';
import { Menu, Bell, Shield, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminNavbar = ({ onOpenMobileSidebar, title = 'Dashboard' }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-dark-900 border-b border-dark-700 px-4 sm:px-8 py-3.5 flex items-center justify-between text-white shadow-md">
      
      {/* Left Title & Mobile Toggle */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center">
          {title}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button
          className="relative p-2 rounded-full text-gray-400 hover:text-white hover:bg-dark-800 transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full" />
        </button>

        {/* User Pill */}
        <div className="flex items-center space-x-3 pl-3 border-l border-dark-700">
          <img
            src={
              user?.avatar ||
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
            }
            alt={user?.name || 'Admin'}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500/50"
          />
          <div className="hidden sm:block text-left">
            <span className="block text-xs font-bold text-white truncate max-w-[120px]">
              {user?.name}
            </span>
            <span className="block text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
              Administrator
            </span>
          </div>
        </div>
      </div>

    </header>
  );
};

export default AdminNavbar;
