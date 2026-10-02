import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Hotel,
  CalendarCheck,
  Users,
  MapPin,
  Star,
  Bookmark,
  Settings,
  LogOut,
  ArrowLeft,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAdminTheme } from '../context/AdminThemeContext';

const AdminSidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const { logout } = useAuth();
  const { isDark } = useAdminTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Hotels', path: '/admin/hotels', icon: Hotel },
    { name: 'Bookings', path: '/admin/bookings', icon: CalendarCheck },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Destinations', path: '/admin/destinations', icon: MapPin },
    { name: 'Travel Lists', path: '/admin/travel-lists', icon: Bookmark },
    { name: 'Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#043F39] text-white border-r border-[#075E54] transition-colors duration-200">
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-[#075E54]">
        <Link to="/admin" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 rounded-xl bg-[#075E54] flex items-center justify-center text-[#F5B301] shadow-md border border-[#0D806F]/40">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white">
              Wander<span className="text-[#F5B301]">Lust</span>
            </span>
            <span className="block text-[10px] font-bold tracking-wider text-[#A3D9C9] uppercase">
              Admin Portal
            </span>
          </div>
        </Link>

        {setIsMobileOpen && (
          <button
            onClick={() => setIsMobileOpen(false)}
            className="p-1 rounded-lg lg:hidden text-[#E8F5F1] hover:text-white hover:bg-[#075E54]"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-grow p-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#A3D9C9]/80">
          Management
        </div>

        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.exact}
            onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-[#0D806F] text-white shadow-md border-l-4 border-[#F5B301]'
                  : 'text-[#E8F5F1] hover:bg-[#075E54]/70 hover:text-white'
              }`
            }
          >
            <item.icon className="w-4 h-4" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      {/* Footer / Back to Site & Logout */}
      <div className="p-4 border-t border-[#075E54] space-y-2">
        <Link
          to="/"
          className="flex items-center space-x-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#E8F5F1] hover:bg-[#075E54]/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Live Website</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-950/40 hover:text-rose-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[80vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
