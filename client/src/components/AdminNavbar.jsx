import React from 'react';
import { Menu, Bell, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAdminTheme } from '../context/AdminThemeContext';

const AdminNavbar = ({ onMenuClick, title = 'Dashboard' }) => {
  const { user } = useAuth();
  const { isDark, setThemeMode } = useAdminTheme();

  return (
    <header
      className={`sticky top-0 z-20 backdrop-blur-md border-b px-4 sm:px-8 py-3.5 flex items-center justify-between transition-colors duration-200 ${
        isDark
          ? 'bg-[#071014]/95 border-[#1A2C34] text-white'
          : 'bg-white/95 border-slate-200 text-[#071014] shadow-sm'
      }`}
    >
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuClick}
          className={`p-2 rounded-lg lg:hidden transition-colors ${
            isDark
              ? 'text-gray-400 hover:text-white hover:bg-[#0D1B20]'
              : 'text-slate-500 hover:text-[#075E54] hover:bg-[#E8F5F1]'
          }`}
          aria-label="Open sidebar menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1
            className={`text-lg font-black tracking-tight ${
              isDark ? 'text-white' : 'text-[#043F39]'
            }`}
          >
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Exactly Two Choices: ☀ WHITE / 🌙 BLACK Theme Segmented Switch */}
        <div
          className={`flex items-center p-1 rounded-xl border text-xs font-bold transition-all ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-[#E8F5F1] border-[#0D806F]/30'
          }`}
        >
          <button
            type="button"
            onClick={() => setThemeMode('light')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              !isDark
                ? 'bg-white text-[#075E54] shadow-sm border border-[#0D806F]/30 font-extrabold'
                : 'text-gray-400 hover:text-white'
            }`}
            title="Switch to White/Light Mode"
          >
            <Sun className="w-3.5 h-3.5 text-[#F5B301]" />
            <span>☀ WHITE</span>
          </button>

          <button
            type="button"
            onClick={() => setThemeMode('dark')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              isDark
                ? 'bg-[#071014] text-[#F5B301] shadow-sm border border-[#1A2C34] font-extrabold'
                : 'text-slate-600 hover:text-[#075E54]'
            }`}
            title="Switch to Black/Dark Mode"
          >
            <Moon className="w-3.5 h-3.5 text-[#F5B301]" />
            <span>🌙 BLACK</span>
          </button>
        </div>

        {/* Quick notification bell */}
        <div
          className={`relative p-2 rounded-full cursor-pointer transition-colors ${
            isDark
              ? 'text-gray-400 hover:text-white hover:bg-[#0D1B20]'
              : 'text-slate-600 hover:text-[#075E54] hover:bg-[#E8F5F1]'
          }`}
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#075E54]" />
        </div>

        {/* Admin profile snippet */}
        <div
          className={`flex items-center space-x-3 pl-3 border-l ${
            isDark ? 'border-[#1A2C34]' : 'border-slate-200'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border ${
              isDark
                ? 'bg-[#043F39] text-[#F5B301] border-[#0D806F]'
                : 'bg-[#E8F5F1] text-[#075E54] border-[#0D806F]/40 shadow-sm'
            }`}
          >
            {(user?.name || 'A').trim().charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p
              className={`text-xs font-bold leading-tight ${
                isDark ? 'text-white' : 'text-[#071014]'
              }`}
            >
              {user?.name || 'Administrator'}
            </p>
            <p className="text-[10px] font-semibold text-[#0D806F]">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
