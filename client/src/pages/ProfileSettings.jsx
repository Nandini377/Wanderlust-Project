import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Lock, Bell, Shield, ArrowLeft, Save, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ProfileSettings = () => {
  const { user, updateUser } = useAuth();
  const { success, error: toastError } = useToast();

  // Profile fields
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Preference switches
  const [emailNotifications, setEmailNotifications] = useState(
    user?.preferences?.emailNotifications ?? true
  );
  const [travelRecommendations, setTravelRecommendations] = useState(
    user?.preferences?.travelRecommendations ?? true
  );
  const [bookingUpdates, setBookingUpdates] = useState(
    user?.preferences?.bookingUpdates ?? true
  );

  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPass, setChangingPass] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const res = await api.put('/auth/update-profile', {
        name,
        phone,
        bio,
        avatar,
        preferences: {
          emailNotifications,
          travelRecommendations,
          bookingUpdates,
        },
      });
      updateUser(res.data.data);
      success('Profile details updated successfully!');
    } catch (err) {
      toastError(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toastError('New passwords do not match');
      return;
    }
    try {
      setChangingPass(true);
      await api.put('/auth/change-password', {
        currentPassword,
        newPassword,
      });
      success('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      toastError(err.message);
    } finally {
      setChangingPass(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center space-x-3">
        <Link
          to="/profile"
          className="p-2 rounded-full hover:bg-gray-100 text-content-secondary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-content-primary">Account Settings</h1>
          <p className="text-xs sm:text-sm text-content-secondary">
            Manage your personal profile, security credentials, and travel preferences.
          </p>
        </div>
      </div>

      {/* Section 1: Personal Information */}
      <form
        onSubmit={handleProfileSave}
        className="bg-white rounded-card p-6 sm:p-8 border border-borderLight shadow-subtle space-y-6"
      >
        <div className="flex items-center space-x-2 pb-3 border-b border-borderLight text-brand-700">
          <User className="w-5 h-5" />
          <h2 className="text-lg font-bold">Personal Information</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              Email Address (Read-only)
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full bg-gray-100 text-content-muted text-sm font-semibold p-2.5 rounded-input border border-borderLight cursor-not-allowed"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
            />
          </div>


          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              Traveler Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-surface text-sm p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Section: Preferences Toggles */}
        <div className="pt-4 border-t border-borderLight space-y-4">
          <h3 className="text-sm font-extrabold text-content-primary">Notifications & Recommendations</h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-surface border border-borderLight cursor-pointer">
              <div>
                <p className="text-xs sm:text-sm font-bold text-content-primary">
                  Email Notifications
                </p>
                <p className="text-[11px] text-content-muted">
                  Receive booking updates, receipts, and cancellation notices.
                </p>
              </div>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 accent-brand-600"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-surface border border-borderLight cursor-pointer">
              <div>
                <p className="text-xs sm:text-sm font-bold text-content-primary">
                  Travel Recommendations
                </p>
                <p className="text-[11px] text-content-muted">
                  Personalized hotel deals, seasonal promos, and curated destination guides.
                </p>
              </div>
              <input
                type="checkbox"
                checked={travelRecommendations}
                onChange={(e) => setTravelRecommendations(e.target.checked)}
                className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 accent-brand-600"
              />
            </label>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center space-x-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm rounded-btn shadow-sm transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{savingProfile ? 'Saving Changes...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>

      {/* Section 2: Security / Password Change */}
      <form
        onSubmit={handlePasswordChange}
        className="bg-white rounded-card p-6 sm:p-8 border border-borderLight shadow-subtle space-y-6"
      >
        <div className="flex items-center space-x-2 pb-3 border-b border-borderLight text-brand-700">
          <Lock className="w-5 h-5" />
          <h2 className="text-lg font-bold">Security & Password</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={changingPass}
            className="inline-flex items-center space-x-2 px-6 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm rounded-btn shadow-sm transition-all disabled:opacity-50"
          >
            <Lock className="w-4 h-4" />
            <span>{changingPass ? 'Updating...' : 'Update Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSettings;
