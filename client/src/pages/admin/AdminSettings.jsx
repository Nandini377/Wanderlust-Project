import React, { useState, useEffect } from 'react';
import { Settings, Save, ShieldCheck, Mail, Phone, DollarSign, Database } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const AdminSettings = () => {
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
    <div className="max-w-4xl mx-auto space-y-6 pb-16 text-gray-200">
      <div>
        <h2 className="text-2xl font-black text-white">Platform Settings</h2>
        <p className="text-xs sm:text-sm text-gray-400">
          Configure financial rates, taxation percentages, concierge contact channels, and system variables.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Financial & Commission Settings */}
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-surface-adminBorder pb-3">
            <DollarSign className="w-4 h-4 mr-2 text-brand-400" />
            Financial & Tax Calculations
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Government Tax & GST Rate (%)
              </label>
              <input
                type="number"
                value={settings.taxPercentage}
                onChange={(e) => setSettings({ ...settings, taxPercentage: Number(e.target.value) })}
                required
                min="0"
                max="50"
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Flat Platform Service Fee (INR ₹)
              </label>
              <input
                type="number"
                value={settings.serviceFeeFlat}
                onChange={(e) => setSettings({ ...settings, serviceFeeFlat: Number(e.target.value) })}
                required
                min="0"
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Brand & Support Contact */}
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-surface-adminBorder pb-3">
            <Mail className="w-4 h-4 mr-2 text-brand-400" />
            Brand Identity & Support Lines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Platform Name
              </label>
              <input
                type="text"
                value={settings.platformName}
                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                required
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Primary Brand Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Concierge Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                required
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                24/7 Telephone Hotline
              </label>
              <input
                type="tel"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                required
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* System Flags */}
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-surface-adminBorder pb-3">
            <ShieldCheck className="w-4 h-4 mr-2 text-brand-400" />
            Security & Registration Modes
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-surface-admin border border-surface-adminBorder cursor-pointer">
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">
                  Allow Public User Registrations
                </p>
                <p className="text-[11px] text-gray-400">
                  Allow new travelers to create accounts from customer portal.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.allowNewRegistrations}
                onChange={(e) =>
                  setSettings({ ...settings, allowNewRegistrations: e.target.checked })
                }
                className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 accent-brand-600"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm rounded-btn shadow-md transition-all disabled:opacity-50"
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
