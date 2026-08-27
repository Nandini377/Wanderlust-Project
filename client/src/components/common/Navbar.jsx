import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  Heart,
  User as UserIcon,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Calendar,
  Settings,
  Shield,
  Star,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Hotels', path: '/hotels' },
    { name: 'Offers', path: '/offers' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E9E7] transition-all shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* LEFT: Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform duration-200">
              <Compass className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#17201E] group-hover:text-emerald-700 transition-colors">
                Wander<span className="text-emerald-600">Lust</span>
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-[#6B7471] -mt-1 hidden sm:block">
                Luxury Stays
              </span>
            </div>
          </Link>

          {/* CENTER: Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50/80 font-semibold'
                      : 'text-[#17201E] hover:text-emerald-600 hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT: Actions & User Section */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2 text-[#17201E] hover:text-emerald-600 hover:bg-gray-50 rounded-full transition-colors"
              title="Saved Stays"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-emerald-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Admin shortcut badge if admin */}
            {isAdmin && (
              <Link
                to="/admin"
                className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-dark-900 text-emerald-400 text-xs font-semibold hover:bg-dark-850 transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Admin Console</span>
              </Link>
            )}

            {/* Auth Buttons or User Dropdown */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 pr-2.5 rounded-full hover:bg-gray-100/80 transition-all border border-transparent hover:border-gray-200"
                >
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt={user?.name || 'User'}
                    className="w-8 h-8 rounded-full object-cover ring-1 ring-emerald-600/30"
                  />
                  <span className="hidden sm:block text-xs font-semibold text-[#17201E] max-w-[100px] truncate">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#6B7471]" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#E5E9E7] py-2 z-50 animate-fade-in divide-y divide-gray-100">
                    <div className="px-4 py-2.5">
                      <p className="text-xs font-medium text-gray-500">Signed in as</p>
                      <p className="text-sm font-bold text-[#17201E] truncate">{user?.name}</p>
                      <p className="text-xs text-[#6B7471] truncate">{user?.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-sm text-[#17201E] hover:bg-gray-50 hover:text-emerald-600 transition-colors"
                      >
                        <UserIcon className="w-4 h-4 mr-2.5 text-gray-400" />
                        My Profile
                      </Link>
                      <Link
                        to="/bookings"
                        className="flex items-center px-4 py-2 text-sm text-[#17201E] hover:bg-gray-50 hover:text-emerald-600 transition-colors"
                      >
                        <Calendar className="w-4 h-4 mr-2.5 text-gray-400" />
                        My Bookings
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center px-4 py-2 text-sm text-[#17201E] hover:bg-gray-50 hover:text-emerald-600 transition-colors"
                      >
                        <Heart className="w-4 h-4 mr-2.5 text-gray-400" />
                        Saved Wishlist
                      </Link>
                      <Link
                        to="/reviews"
                        className="flex items-center px-4 py-2 text-sm text-[#17201E] hover:bg-gray-50 hover:text-emerald-600 transition-colors"
                      >
                        <Star className="w-4 h-4 mr-2.5 text-gray-400" />
                        My Reviews
                      </Link>
                    </div>

                    {isAdmin && (
                      <div className="py-1 bg-emerald-50/50">
                        <Link
                          to="/admin"
                          className="flex items-center px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100/60 transition-colors"
                        >
                          <Shield className="w-4 h-4 mr-2.5 text-emerald-600" />
                          Admin Dashboard
                        </Link>
                      </div>
                    )}

                    <div className="py-1">
                      <Link
                        to="/profile/settings"
                        className="flex items-center px-4 py-2 text-sm text-[#17201E] hover:bg-gray-50 transition-colors"
                      >
                        <Settings className="w-4 h-4 mr-2.5 text-gray-400" />
                        Account Settings
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          navigate('/');
                        }}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4 mr-2.5 text-red-500" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-[#17201E] hover:text-emerald-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#17201E] hover:bg-gray-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E9E7] bg-white px-4 pt-2 pb-6 space-y-3 shadow-lg animate-fade-in">
          <div className="space-y-1 pt-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50 font-semibold'
                      : 'text-[#17201E] hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-100 space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center px-4 py-2.5 text-sm font-medium text-[#17201E] hover:bg-gray-50 rounded-lg"
                >
                  <UserIcon className="w-4 h-4 mr-3 text-emerald-600" />
                  My Profile ({user?.name})
                </Link>
                <Link
                  to="/bookings"
                  className="flex items-center px-4 py-2.5 text-sm font-medium text-[#17201E] hover:bg-gray-50 rounded-lg"
                >
                  <Calendar className="w-4 h-4 mr-3 text-emerald-600" />
                  My Bookings
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center px-4 py-2.5 text-sm font-medium text-[#17201E] hover:bg-gray-50 rounded-lg"
                >
                  <Heart className="w-4 h-4 mr-3 text-emerald-600" />
                  Saved Wishlist ({wishlistCount})
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center px-4 py-2.5 text-sm font-semibold text-emerald-700 bg-emerald-50 rounded-lg"
                  >
                    <Shield className="w-4 h-4 mr-3 text-emerald-600" />
                    Admin Console
                  </Link>
                )}
                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <LogOut className="w-4 h-4 mr-3 text-red-500" />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/login"
                  className="btn-secondary w-full justify-center text-center"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary w-full justify-center text-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
