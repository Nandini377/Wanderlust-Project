import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Building,
  CalendarCheck,
  Users,
  Star,
  MapPin,
  Settings,
  ArrowLeft,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminSidebar = ({ isMobileOpen, onCloseMobile }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Hotels', path: '/admin/hotels', icon: Building },
    { name: 'Bookings', path: '/admin/bookings', icon: CalendarCheck },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Destinations', path: '/admin/destinations', icon: MapPin },
    { name: 'Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-dark-900 text-gray-300 border-r border-dark-700 w-64 select-none">
      
      {/* Brand Header */}
      <div className="p-6 border-b border-dark-700 flex items-center justify-between">
        <Link to="/admin" className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-bold text-white tracking-tight">
              Wander<span className="text-emerald-400">Admin</span>
            </span>
            <span className="block text-[10px] uppercase font-semibold text-gray-500 tracking-wider">
              Control Center
            </span>
          </div>
        </Link>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1 rounded-lg text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
          Management
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.exact}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-600/20'
                    : 'text-gray-400 hover:text-white hover:bg-dark-850'
                }`
              }
            >
              <Icon className="w-4 h-4 mr-3 flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-4 border-t border-dark-700 space-y-2">
        <Link
          to="/"
          className="flex items-center px-3.5 py-2 rounded-xl text-xs font-medium text-gray-400 hover:text-emerald-400 hover:bg-dark-850 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-3" />
          <span>Back to Main Website</span>
        </Link>
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="w-full flex items-center px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-4 h-4 mr-3" />
          <span>Log Out</span>
        </button>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-10 animate-fade-in">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
