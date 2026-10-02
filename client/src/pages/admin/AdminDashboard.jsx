import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Hotel,
  CalendarCheck,
  Users,
  DollarSign,
  ArrowRight,
  Plus,
  Star,
  AlertCircle,
  RefreshCw,
  Inbox,
  Sun,
  Moon,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import api from '../../api/axios';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useAdminTheme } from '../../context/AdminThemeContext';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const { isDark, setThemeMode } = useAdminTheme();
  const { demoLogin, login } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [authenticating, setAuthenticating] = useState(false);

  const fetchDashboardStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/admin/stats');
      if (res.data) {
        const payload = res.data.data || res.data;
        setStats(payload);
      } else {
        throw new Error('Received empty response from admin stats server.');
      }
    } catch (err) {
      console.error('[AdminDashboard] Failed to load stats from backend:', err);
      const errMsg =
        err.response?.data?.message ||
        err.message ||
        'Unable to load dashboard data. Please check your admin permissions and database connection.';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  // Loading State (Skeleton Cards & Skeleton Table)
  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className={`h-8 w-56 rounded-lg ${isDark ? 'bg-[#0D1B20]' : 'bg-slate-200'}`} />
            <div className={`h-4 w-80 rounded-lg ${isDark ? 'bg-[#0D1B20]' : 'bg-slate-200'}`} />
          </div>
          <div className="flex items-center space-x-3">
            <div className={`h-10 w-36 rounded-lg ${isDark ? 'bg-[#0D1B20]' : 'bg-slate-200'}`} />
            <div className={`h-10 w-36 rounded-lg ${isDark ? 'bg-[#0D1B20]' : 'bg-slate-200'}`} />
          </div>
        </div>

        {/* 4 Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`h-36 rounded-card border p-6 space-y-3 ${
                isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex justify-between items-center">
                <div className={`h-3 w-24 rounded ${isDark ? 'bg-[#1A2C34]' : 'bg-slate-200'}`} />
                <div className={`w-9 h-9 rounded-xl ${isDark ? 'bg-[#1A2C34]' : 'bg-slate-200'}`} />
              </div>
              <div className={`h-8 w-20 rounded ${isDark ? 'bg-[#1A2C34]' : 'bg-slate-200'}`} />
              <div className={`h-3 w-32 rounded ${isDark ? 'bg-[#1A2C34]' : 'bg-slate-200'}`} />
            </div>
          ))}
        </div>

        {/* Big Table Skeleton */}
        <div
          className={`h-96 rounded-card border p-6 space-y-4 ${
            isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className={`h-6 w-48 rounded ${isDark ? 'bg-[#1A2C34]' : 'bg-slate-200'}`} />
          <div className={`h-64 w-full rounded ${isDark ? 'bg-[#071014]' : 'bg-slate-100'}`} />
        </div>
      </div>
    );
  }

  const handleQuickAdminLogin = async () => {
    try {
      setAuthenticating(true);
      await demoLogin('admin');
      await fetchDashboardStats();
    } catch (e) {
      console.error('Failed to re-authenticate admin:', e);
    } finally {
      setAuthenticating(false);
    }
  };

  // Error State with Retry and Auth Recovery
  if (error) {
    const isAuthError =
      error.toLowerCase().includes('token') ||
      error.toLowerCase().includes('authorized') ||
      error.toLowerCase().includes('admin access') ||
      error.toLowerCase().includes('401') ||
      error.toLowerCase().includes('403');

    return (
      <div
        className={`p-8 sm:p-12 rounded-card border text-center space-y-4 max-w-xl mx-auto my-12 transition-colors ${
          isDark
            ? 'bg-[#0D1B20] border-rose-900/50 text-gray-200'
            : 'bg-white border-rose-200 text-slate-800 shadow-md'
        }`}
      >
        <div className="w-14 h-14 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold">
          {isAuthError ? 'Admin Authentication Required' : 'Unable to Load Dashboard Data'}
        </h3>
        <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
          {error}
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          {isAuthError ? (
            <>
              <button
                type="button"
                onClick={handleQuickAdminLogin}
                disabled={authenticating}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#075E54] hover:bg-[#0D806F] disabled:opacity-50 text-white font-bold text-sm rounded-btn shadow-md transition-all active:scale-95 cursor-pointer"
              >
                {authenticating ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
                <span>Sign In as Admin (admin@wanderlust.com)</span>
              </button>
              <Link
                to="/login"
                className={`inline-flex items-center space-x-2 px-4 py-2.5 font-bold text-sm rounded-btn border transition-all ${
                  isDark
                    ? 'bg-[#071014] border-[#1A2C34] text-gray-300 hover:text-white'
                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-900'
                }`}
              >
                Go to Login Page
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={fetchDashboardStats}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-sm rounded-btn shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // Real Database Calculations (Strictly 0 if absent, no fake growth or dummy stats)
  const totalUsers =
    typeof stats?.totalUsers === 'number'
      ? stats.totalUsers
      : typeof stats?.kpis?.totalUsers?.value === 'number'
      ? stats.kpis.totalUsers.value
      : 0;
  const totalHotels =
    typeof stats?.totalHotels === 'number'
      ? stats.totalHotels
      : typeof stats?.kpis?.totalHotels?.value === 'number'
      ? stats.kpis.totalHotels.value
      : 0;
  const totalBookings =
    typeof stats?.totalBookings === 'number'
      ? stats.totalBookings
      : typeof stats?.kpis?.totalBookings?.value === 'number'
      ? stats.kpis.totalBookings.value
      : 0;
  const totalRevenue =
    typeof stats?.totalRevenue === 'number'
      ? stats.totalRevenue
      : typeof stats?.kpis?.totalRevenue?.value === 'number'
      ? stats.kpis.totalRevenue.value
      : 0;

  const recentBookings = Array.isArray(stats?.recentBookings) ? stats.recentBookings : [];
  const recentReviews = Array.isArray(stats?.recentReviews) ? stats.recentReviews : [];
  const revenueChartData = Array.isArray(stats?.revenueChartData) ? stats.revenueChartData : [];
  const maxRevenue = Math.max(...revenueChartData.map((d) => d.revenue || 0), 1);

  const kpiCards = [
    {
      title: 'Total Users',
      value: totalUsers,
      sublabel: 'Registered accounts in database',
      icon: Users,
      link: '/admin/users',
      color: isDark
        ? 'text-[#E8F5F1] bg-[#043F39] border-[#075E54]'
        : 'text-[#075E54] bg-[#E8F5F1] border-[#0D806F]/30',
    },
    {
      title: 'Total Hotels',
      value: totalHotels,
      sublabel: 'Listed properties in database',
      icon: Hotel,
      link: '/admin/hotels',
      color: isDark
        ? 'text-[#E8F5F1] bg-[#043F39] border-[#075E54]'
        : 'text-[#0D806F] bg-[#E8F5F1] border-[#0D806F]/30',
    },
    {
      title: 'Total Bookings',
      value: totalBookings,
      sublabel: 'Total reservations in database',
      icon: CalendarCheck,
      link: '/admin/bookings',
      color: isDark
        ? 'text-[#E8F5F1] bg-[#043F39] border-[#075E54]'
        : 'text-[#075E54] bg-[#E8F5F1] border-[#0D806F]/30',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      sublabel: 'Gross confirmed revenue',
      icon: DollarSign,
      link: '/admin/bookings',
      color: isDark
        ? 'text-[#F5B301] bg-[#2A2300] border-[#F5B301]/40'
        : 'text-[#B48200] bg-[#FFF8E7] border-[#F5B301]/40',
    },
  ];

  return (
    <div className="space-y-8 pb-12 transition-colors duration-200">
      {/* Top Banner with Quick Actions & Visible Theme Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className={`text-2xl font-black tracking-tight ${
              isDark ? 'text-white' : 'text-[#043F39]'
            }`}
          >
            Executive Overview
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
            Real-time platform metrics, hotel reservations, and guest satisfaction ratings.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Explicit Two-Choice Theme Segmented Switch */}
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
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                !isDark
                  ? 'bg-white text-[#075E54] font-extrabold border border-[#0D806F]/30 shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Switch to White/Light Mode"
            >
              <Sun className="w-3.5 h-3.5 text-[#F5B301]" />
              <span>☀ Light</span>
            </button>

            <button
              type="button"
              onClick={() => setThemeMode('dark')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#071014] text-[#F5B301] font-extrabold border border-[#1A2C34] shadow-sm'
                  : 'text-slate-600 hover:text-[#075E54]'
              }`}
              title="Switch to Black/Dark Mode"
            >
              <Moon className="w-3.5 h-3.5 text-[#F5B301]" />
              <span>🌙 Dark</span>
            </button>
          </div>

          <Link
            to="/admin/hotels/new"
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#075E54] hover:bg-[#043F39] text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Hotel</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, idx) => (
          <Link
            key={idx}
            to={kpi.link}
            className={`p-6 rounded-card border transition-all space-y-3 group block ${
              isDark
                ? 'bg-[#0D1B20] border-[#1A2C34] hover:border-[#0D806F]/50'
                : 'bg-white border-slate-200 hover:border-[#075E54]/40 hover:shadow-md shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  isDark ? 'text-gray-400' : 'text-slate-500'
                }`}
              >
                {kpi.title}
              </span>
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${kpi.color}`}>
                <kpi.icon className="w-5 h-5" />
              </div>
            </div>

            <div>
              <p
                className={`text-2xl sm:text-3xl font-black ${
                  isDark ? 'text-white' : 'text-[#071014]'
                }`}
              >
                {kpi.value}
              </p>
            </div>

            <div
              className={`text-xs font-medium ${
                isDark ? 'text-gray-400' : 'text-slate-500'
              }`}
            >
              <span>{kpi.sublabel}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Revenue Trend Visualizer (Real Monthly Totals) */}
      <div
        className={`p-6 sm:p-8 rounded-card border space-y-6 transition-colors ${
          isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
              Monthly Booking Revenue Trend
            </h3>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              Annual transaction volume in INR ({new Date().getFullYear()})
            </p>
          </div>
          <span
            className={`text-xs font-mono px-3 py-1 rounded-full border ${
              isDark
                ? 'bg-[#043F39] text-[#E8F5F1] border-[#075E54]'
                : 'bg-[#E8F5F1] text-[#075E54] border-[#0D806F]/30'
            }`}
          >
            FY {new Date().getFullYear()} Live
          </span>
        </div>

        {/* Visual Revenue Bars */}
        <div
          className={`grid grid-cols-12 gap-2 sm:gap-3 items-end h-44 sm:h-56 pt-4 border-b pb-2 ${
            isDark ? 'border-[#1A2C34]' : 'border-slate-200'
          }`}
        >
          {revenueChartData.map((item, idx) => {
            const heightPercent = maxRevenue > 0 ? Math.round((item.revenue / maxRevenue) * 100) : 0;
            return (
              <div key={idx} className="flex flex-col items-center h-full justify-end group">
                <div
                  className={`text-[10px] opacity-0 group-hover:opacity-100 transition-opacity mb-1 font-mono font-bold ${
                    isDark ? 'text-[#E8F5F1]' : 'text-[#075E54]'
                  }`}
                >
                  ₹{Math.round(item.revenue / 1000)}k
                </div>
                <div
                  className="w-full rounded-t-md bg-[#075E54] group-hover:bg-[#0D806F] transition-all duration-300 min-h-[4px]"
                  style={{ height: `${Math.max(heightPercent, 3)}%` }}
                  title={`${item.month}: ${formatCurrency(item.revenue)}`}
                />
                <span
                  className={`text-[10px] font-bold mt-2 ${
                    isDark ? 'text-gray-400' : 'text-slate-500'
                  }`}
                >
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Recent Bookings Table + Recent Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Recent Bookings (2 Cols) */}
        <div
          className={`lg:col-span-2 rounded-card border p-6 space-y-4 transition-colors ${
            isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div
            className={`flex items-center justify-between pb-3 border-b ${
              isDark ? 'border-[#1A2C34]' : 'border-slate-200'
            }`}
          >
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
              Recent Bookings
            </h3>
            <Link
              to="/admin/bookings"
              className="text-xs font-bold text-[#075E54] hover:text-[#043F39] hover:underline flex items-center"
            >
              <span>View All Bookings</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          {recentBookings.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${
                  isDark ? 'bg-[#071014] text-gray-500' : 'bg-[#E8F5F1] text-[#075E54]'
                }`}
              >
                <Inbox className="w-6 h-6" />
              </div>
              <p
                className={`text-sm font-semibold ${
                  isDark ? 'text-gray-300' : 'text-slate-700'
                }`}
              >
                No bookings yet
              </p>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                New reservations made by customers will appear here in real-time.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead
                  className={`uppercase font-mono border-b ${
                    isDark ? 'text-gray-400 border-[#1A2C34]' : 'text-slate-500 border-slate-200'
                  }`}
                >
                  <tr>
                    <th className="pb-3 font-semibold">Booking ID</th>
                    <th className="pb-3 font-semibold">Customer</th>
                    <th className="pb-3 font-semibold">Hotel</th>
                    <th className="pb-3 font-semibold">Check-in</th>
                    <th className="pb-3 font-semibold">Check-out</th>
                    <th className="pb-3 font-semibold text-center">Rooms</th>
                    <th className="pb-3 font-semibold">Total Amount</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y ${
                    isDark
                      ? 'divide-[#1A2C34] text-gray-300'
                      : 'divide-slate-100 text-slate-700'
                  }`}
                >
                  {recentBookings.map((b) => {
                    const bookingId = b.bookingId || (b._id ? b._id.slice(-6).toUpperCase() : 'N/A');
                    const customerName = b.guestInfo?.fullName || b.user?.name || 'Guest';
                    const hotelName = b.hotel?.name || 'Hotel Stay';
                    const checkInDate = formatDate(b.checkIn);
                    const checkOutDate = formatDate(b.checkOut);
                    const roomCount = b.rooms || b.roomQuantity || 1;
                    const totalPrice = b.pricing?.totalPrice ?? b.totalPrice ?? 0;

                    return (
                      <tr
                        key={b._id}
                        className={`transition-colors ${
                          isDark ? 'hover:bg-[#043F39]/20' : 'hover:bg-[#E8F5F1]/50'
                        }`}
                      >
                        <td className="py-3.5 font-mono font-bold text-[#075E54]">
                          #{bookingId}
                        </td>
                        <td
                          className={`py-3.5 font-semibold ${
                            isDark ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {customerName}
                        </td>
                        <td
                          className={`py-3.5 max-w-[130px] truncate ${
                            isDark ? 'text-gray-300' : 'text-slate-700'
                          }`}
                          title={hotelName}
                        >
                          {hotelName}
                        </td>
                        <td
                          className={`py-3.5 ${
                            isDark ? 'text-gray-400' : 'text-slate-500'
                          }`}
                        >
                          {checkInDate}
                        </td>
                        <td
                          className={`py-3.5 ${
                            isDark ? 'text-gray-400' : 'text-slate-500'
                          }`}
                        >
                          {checkOutDate}
                        </td>
                        <td
                          className={`py-3.5 text-center font-semibold ${
                            isDark ? 'text-gray-300' : 'text-slate-700'
                          }`}
                        >
                          {roomCount}
                        </td>
                        <td
                          className={`py-3.5 font-bold ${
                            isDark ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {formatCurrency(totalPrice)}
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                              b.status === 'confirmed'
                                ? isDark
                                  ? 'bg-[#043F39] text-[#E8F5F1] border border-[#075E54]'
                                  : 'bg-[#E8F5F1] text-[#075E54] border border-[#0D806F]/30'
                                : b.status === 'completed'
                                ? isDark
                                  ? 'bg-blue-950 text-blue-400 border border-blue-800'
                                  : 'bg-blue-50 text-blue-700 border border-blue-200'
                                : isDark
                                ? 'bg-rose-950 text-rose-400 border border-rose-800'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Reviews Moderation Feed (1 Col) */}
        <div
          className={`lg:col-span-1 rounded-card border p-6 space-y-4 transition-colors ${
            isDark ? 'bg-[#0D1B20] border-[#1A2C34]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div
            className={`flex items-center justify-between pb-3 border-b ${
              isDark ? 'border-[#1A2C34]' : 'border-slate-200'
            }`}
          >
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
              Recent Reviews
            </h3>
            <Link
              to="/admin/reviews"
              className="text-xs font-bold text-[#075E54] hover:text-[#043F39] hover:underline flex items-center"
            >
              <span>Moderate</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          {recentReviews.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p
                className={`text-xs font-medium ${
                  isDark ? 'text-gray-400' : 'text-slate-500'
                }`}
              >
                No guest reviews yet
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentReviews.map((r) => (
                <div
                  key={r._id}
                  className={`p-3.5 rounded-xl border space-y-1.5 transition-colors ${
                    isDark
                      ? 'bg-[#071014] border-[#1A2C34]'
                      : 'bg-[#F8FAF9] border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-bold ${
                        isDark ? 'text-white' : 'text-[#071014]'
                      }`}
                    >
                      {r.user?.name || 'Traveler'}
                    </span>
                    <div className="flex items-center text-[#F5B301]">
                      <Star className="w-3.5 h-3.5 fill-[#F5B301]" />
                      <span
                        className={`font-bold ml-1 ${
                          isDark ? 'text-white' : 'text-slate-800'
                        }`}
                      >
                        {r.rating}.0
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#075E54] font-semibold truncate">
                    {r.hotel?.name || 'Hotel Stay'}
                  </p>
                  <p
                    className={`text-xs line-clamp-2 leading-relaxed ${
                      isDark ? 'text-gray-300' : 'text-slate-600'
                    }`}
                  >
                    "{r.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
