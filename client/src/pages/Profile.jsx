import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  LogOut,
  MapPin,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If user is not authenticated or was signed out, immediately redirect to Login
  useEffect(() => {
    if (!isAuthenticated || !user) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  if (!user) {
    return null;
  }

  const initial = user.name ? user.name.trim().charAt(0).toUpperCase() : 'T';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-6">
      {/* Clean Header with Deep Charcoal Typography (No background image) */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
          My Profile
        </h1>
        <p className="text-xs sm:text-sm text-content-secondary">
          Manage your personal details and WanderLust traveler profile.
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-borderLight shadow-elevated space-y-8">
        {/* User Identity - Clean Monogram Badge (NO profile image as requested) */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-stone-900 text-brand-gold flex items-center justify-center font-bold text-3xl shadow-sm border border-stone-800 flex-shrink-0">
            {initial}
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl font-bold text-content-primary">
                {user.name}
              </h2>
              {isAdmin ? (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-stone-100 text-stone-800 border border-stone-200 flex items-center">
                  <Shield className="w-3 h-3 mr-1 text-brand-gold" />
                  Administrator
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Verified Traveler
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-content-secondary flex items-center justify-center sm:justify-start">
              <Mail className="w-3.5 h-3.5 mr-1.5 text-brand-gold flex-shrink-0" />
              <span className="truncate">{user.email}</span>
            </p>

            <p className="text-xs text-content-muted flex items-center justify-center sm:justify-start">
              <MapPin className="w-3.5 h-3.5 mr-1.5 text-brand-gold flex-shrink-0" />
              <span>India</span>
            </p>
          </div>
        </div>

        {/* Basic Account Information Grid */}
        <div className="pt-6 border-t border-borderLight space-y-4">
          <h3 className="text-sm font-bold text-content-primary uppercase tracking-wider">
            Account Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface p-4 rounded-2xl border border-borderLight space-y-1">
              <span className="text-[11px] font-semibold text-content-muted block">Full Name</span>
              <p className="text-sm font-bold text-content-primary">{user.name}</p>
            </div>

            <div className="bg-surface p-4 rounded-2xl border border-borderLight space-y-1">
              <span className="text-[11px] font-semibold text-content-muted block">Email Address</span>
              <p className="text-sm font-bold text-content-primary truncate">{user.email}</p>
            </div>

            <div className="bg-surface p-4 rounded-2xl border border-borderLight space-y-1">
              <span className="text-[11px] font-semibold text-content-muted block">Phone Number</span>
              <p className="text-sm font-bold text-content-primary">{user.phone || '+91 98765 43210'}</p>
            </div>

            <div className="bg-surface p-4 rounded-2xl border border-borderLight space-y-1">
              <span className="text-[11px] font-semibold text-content-muted block">Member Status</span>
              <p className="text-sm font-bold text-content-primary flex items-center text-emerald-600">
                <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
                Active Member
              </p>
            </div>
          </div>
        </div>

        {/* Bio / Traveler Note */}
        <div className="pt-4 border-t border-borderLight space-y-2">
          <h3 className="text-sm font-bold text-content-primary uppercase tracking-wider">
            About Traveler
          </h3>
          <p className="text-xs sm:text-sm text-content-secondary leading-relaxed bg-surface p-4 rounded-2xl border border-borderLight">
            {user.bio ||
              'Enthusiastic traveler discovering scenic mountain retreats, royal palaces, and tranquil coastal shores across India.'}
          </p>
        </div>

        {/* Sign Out Button */}
        <div className="pt-4 border-t border-borderLight flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-dangerRed font-bold text-xs sm:text-sm rounded-xl border border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
