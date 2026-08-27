import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Plane,
  Heart,
  User as UserIcon,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Calendar,
  Shield,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  // Simplified navigation links
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Hotels', path: '/hotels' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-borderLight shadow-sm transition-all duration-200 h-[72px] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between">
          {/* Brand Logo with Signature Warm Gold Brand Accent */}
          <Link to="/" className="flex items-center space-x-1.5 group flex-shrink-0">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-gold font-serif italic group-hover:text-brand-gold-hover transition-colors">
              Wanderlust
            </span>
            <Plane className="w-5 h-5 text-brand-gold fill-brand-gold transform -rotate-12 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>

          {/* Desktop Navigation Links (Home, Destinations, Hotels, About Us) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 h-[72px]">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `h-full flex items-center text-sm transition-all relative font-semibold px-1 group ${
                    isActive
                      ? 'text-brand-gold font-bold'
                      : 'text-content-secondary hover:text-stone-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <div className="h-full flex items-center relative">
                    <span className={isActive ? 'text-brand-gold font-extrabold tracking-wide' : 'group-hover:text-brand-gold transition-colors'}>
                      {link.name}
                    </span>
                    {isActive && (
                      <span className="absolute bottom-0 inset-x-0 h-[3px] bg-brand-gold rounded-t-full shadow-sm" />
                    )}
                  </div>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Items: Logged In vs Logged Out State */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {/* List Your Stay CTA Button */}
            <Link
              to="/add-listing"
              className={`inline-flex items-center space-x-1.5 text-xs font-bold transition-all py-1.5 px-3 rounded-full border ${
                location.pathname === '/add-listing'
                  ? 'bg-stone-900 text-brand-gold border-stone-900 shadow-sm'
                  : 'bg-amber-50/80 hover:bg-amber-100/90 text-stone-900 border-brand-gold/40 shadow-2xs'
              }`}
              title="List your personal property on WanderLust"
            >
              <PlusCircle className="w-3.5 h-3.5 text-brand-gold" />
              <span>List Your Stay</span>
            </Link>

            {isAuthenticated && user ? (
              <>
                {/* Wishlist Link */}
                <Link
                  to="/wishlist"
                  className={`flex items-center space-x-1.5 text-xs font-semibold transition-all py-1.5 px-3 rounded-full border ${
                    location.pathname === '/wishlist'
                      ? 'bg-amber-50 text-brand-gold border-brand-gold/40 shadow-xs font-bold'
                      : 'text-content-primary hover:text-brand-gold hover:bg-surface border-transparent hover:border-borderLight'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${location.pathname === '/wishlist' ? 'text-brand-gold fill-brand-gold' : 'text-content-secondary'}`} />
                  <span>Wishlist</span>
                  {wishlistCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 rounded-full bg-stone-900 text-brand-gold text-[10px] font-bold">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-1.5 py-1.5 px-3 rounded-full hover:bg-surface border border-borderLight transition-all"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-content-primary">
                      {user.name?.split(' ')[0] || 'Profile'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-content-secondary transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white shadow-modal border border-borderLight py-2 animate-fadeIn z-50">
                      <div className="px-4 py-2.5 border-b border-borderLight">
                        <p className="text-xs text-content-secondary font-medium">Signed in as</p>
                        <p className="text-sm font-bold text-content-primary truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-content-muted truncate">
                          {user.email}
                        </p>
                        {isAdmin && (
                          <span className="inline-flex items-center px-2 py-0.5 mt-1.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-800 border border-stone-200">
                            <Shield className="w-3 h-3 mr-1 text-brand-gold" /> Admin Access
                          </span>
                        )}
                      </div>

                      <div className="py-1">
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center px-4 py-2 text-sm text-stone-900 font-semibold hover:bg-surface transition-colors"
                          >
                            <Shield className="w-4 h-4 mr-3 text-brand-gold" />
                            Admin Dashboard
                          </Link>
                        )}
                        <Link
                          to="/profile"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-content-primary hover:bg-surface transition-colors"
                        >
                          <UserIcon className="w-4 h-4 mr-3 text-content-secondary" />
                          Profile Overview
                        </Link>
                        <Link
                          to="/add-listing"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-content-primary hover:bg-surface transition-colors"
                        >
                          <PlusCircle className="w-4 h-4 mr-3 text-brand-gold" />
                          My Personal Listings
                        </Link>
                        <Link
                          to="/bookings"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-content-primary hover:bg-surface transition-colors"
                        >
                          <Calendar className="w-4 h-4 mr-3 text-content-secondary" />
                          My Bookings
                        </Link>
                        <Link
                          to="/wishlist"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-content-primary hover:bg-surface transition-colors"
                        >
                          <Heart className="w-4 h-4 mr-3 text-content-secondary" />
                          Wishlist ({wishlistCount})
                        </Link>
                      </div>

                      <div className="border-t border-borderLight pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center px-4 py-2 text-sm text-dangerRed hover:bg-rose-50 transition-colors text-left font-medium"
                        >
                          <LogOut className="w-4 h-4 mr-3 text-dangerRed" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-xs sm:text-sm font-bold text-content-primary hover:text-brand-gold transition-colors py-2 px-3"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="text-xs sm:text-sm font-bold bg-stone-900 hover:bg-stone-800 text-white py-2 px-4 rounded-xl shadow-sm transition-all border border-stone-800"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Actions: Wishlist + Hamburger */}
          <div className="flex items-center space-x-2 md:hidden">
            <Link to="/wishlist" className="relative p-2 text-content-secondary">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-content-secondary hover:text-content-primary hover:bg-surface"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[72px] left-0 right-0 bottom-0 bg-white border-t border-borderLight px-6 pt-4 pb-8 space-y-4 overflow-y-auto animate-fadeIn z-50">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                    isActive
                      ? 'text-brand-gold bg-amber-50/80 border-l-4 border-brand-gold shadow-2xs'
                      : 'text-content-primary hover:bg-surface hover:text-brand-gold'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/add-listing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2.5 px-4 py-3 rounded-xl text-base font-bold bg-amber-50/90 text-stone-900 border border-brand-gold/40 shadow-xs"
            >
              <PlusCircle className="w-4 h-4 text-brand-gold" />
              <span>List Your Stay</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-borderLight space-y-2">
            {isAuthenticated && user ? (
              <>
                <div className="px-4 py-2.5 bg-surface rounded-xl">
                  <p className="text-sm font-bold text-content-primary">{user.name}</p>
                  <p className="text-xs text-content-muted">{user.email}</p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 py-2.5 rounded-xl text-sm text-content-primary hover:bg-surface"
                >
                  <UserIcon className="w-4 h-4 mr-3 text-content-secondary" />
                  Profile Overview
                </Link>
                <Link
                  to="/bookings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 py-2.5 rounded-xl text-sm text-content-primary hover:bg-surface"
                >
                  <Calendar className="w-4 h-4 mr-3 text-content-secondary" />
                  My Bookings
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 py-2.5 rounded-xl text-sm text-content-primary hover:bg-surface"
                >
                  <Heart className="w-4 h-4 mr-3 text-content-secondary" />
                  My Wishlist ({wishlistCount})
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold text-dangerRed hover:bg-rose-50 text-left"
                >
                  <LogOut className="w-4 h-4 mr-3 text-dangerRed" />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-bold text-stone-900 border border-stone-200 rounded-xl hover:bg-surface"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center font-bold bg-stone-900 text-white rounded-xl shadow-sm hover:bg-stone-800"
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
