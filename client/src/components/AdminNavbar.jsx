import React from 'react';
import { Menu, Bell, Shield, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminNavbar = ({ onMenuClick, title = 'Dashboard' }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-surface-admin/95 backdrop-blur-md border-b border-surface-adminBorder px-4 sm:px-8 py-3.5 flex items-center justify-between text-white">
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-surface-adminCard lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-black tracking-tight text-white">{title}</h1>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Quick notification bell */}
        <div className="relative p-2 rounded-full text-gray-400 hover:text-white hover:bg-surface-adminCard cursor-pointer">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500" />
        </div>

        {/* Admin profile snippet */}
        <div className="flex items-center space-x-3 pl-3 border-l border-surface-adminBorder">
          <div className="w-8 h-8 rounded-full bg-stone-800 text-brand-gold flex items-center justify-center font-bold text-xs border border-stone-700">
            {(user?.name || 'A').trim().charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-white leading-tight">{user?.name}</p>
            <p className="text-[10px] font-semibold text-brand-400">Super Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
