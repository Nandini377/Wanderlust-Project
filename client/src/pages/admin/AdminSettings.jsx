import React, { useState, useEffect } from 'react';
import { Save, ShieldCheck, Mail, DollarSign } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminSettings = () => {
  const { isDark } = useAdminTheme();
  const [settings, setSettings] = useState({
    platformName: 'WanderLust',
    tagline: 'Smart Vacation & Hotel Booking Platform',
    supportEmail: 'support@wanderlust.com',
    supportPhone: '+91 (800) 456-7890',
    taxPercentage: 12,
    serviceFeeFlat: 500,
    currency: 'INR',
    currencySymbol: '₹',
    maintenanceMode: false,
    allowNewRegistrations: true,
  });

  const [saving, setSaving] = useState(false);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/admin/settings');
        if (res.data.data) {
          setSettings((prev) => ({ ...prev, ...res.data.data }));
        }
      } catch (err) {
        console.error('Failed to load settings:', err.message);
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put('/admin/settings', settings);
      success('Platform settings updated successfully!');
    } catch (err) {
      toastError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`max-w-4xl mx-auto space-y-6 pb-16 transition-colors duration-200 ${
        isDark ? 'text-gray-200' : 'text-slate-800'
      }`}
    >
      <div>
        <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
          Platform Settings
        </h2>
        <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
          Configure financial rates, taxation percentages, concierge contact channels, and system variables.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Financial & Commission Settings */}
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <DollarSign className="w-4 h-4 mr-2 text-[#075E54]" />
            Financial & Tax Calculations
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Government Tax & GST Rate (%)
              </label>
              <input
                type="number"
                value={settings.taxPercentage}
                onChange={(e) => setSettings({ ...settings, taxPercentage: Number(e.target.value) })}
                required
                min="0"
                max="50"
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Flat Platform Service Fee (INR ₹)
              </label>
              <input
                type="number"
                value={settings.serviceFeeFlat}
                onChange={(e) => setSettings({ ...settings, serviceFeeFlat: Number(e.target.value) })}
                required
                min="0"
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Brand & Support Contact */}
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <Mail className="w-4 h-4 mr-2 text-[#075E54]" />
            Brand Identity & Support Lines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Platform Name
              </label>
              <input
                type="text"
                value={settings.platformName}
                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                required
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Primary Brand Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Concierge Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                required
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                24/7 Telephone Hotline
              </label>
              <input
                type="tel"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                required
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>
          </div>
        </div>

        {/* System Flags */}
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4 mr-2 text-[#075E54]" />
            Security & Registration Modes
          </h3>

          <div className="space-y-3">
            <label
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                isDark
                  ? 'bg-[#071014] border-[#1A2C34]'
                  : 'bg-[#F8FAF9] border-slate-200'
              }`}
            >
              <div>
                <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Allow Public User Registrations
                </p>
                <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Allow new travelers to create accounts from customer portal.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.allowNewRegistrations}
                onChange={(e) =>
                  setSettings({ ...settings, allowNewRegistrations: e.target.checked })
                }
                className="w-5 h-5 text-[#075E54] rounded focus:ring-[#075E54] accent-[#075E54]"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-sm rounded-btn shadow-md transition-all disabled:opacity-50 active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Settings...' : 'Save Platform Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
