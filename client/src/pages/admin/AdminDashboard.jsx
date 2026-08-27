import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Hotel,
  CalendarCheck,
  Users,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Plus,
  Star,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import api from '../../api/axios';
import { formatCurrency, formatDate } from '../../utils/formatters';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        const res = await api.get('/admin/stats');
        setStats(res.data.data);
      } catch (err) {
        console.error('Failed to load admin stats:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-surface-adminCard rounded-card border border-surface-adminBorder" />
          ))}
        </div>
        <div className="h-80 bg-surface-adminCard rounded-card border border-surface-adminBorder" />
      </div>
    );
  }

  const kpis = stats?.kpis || {};
  const recentBookings = stats?.recentBookings || [];
  const recentReviews = stats?.recentReviews || [];
  const revenueChartData = stats?.revenueChartData || [];

  const maxRevenue = Math.max(...revenueChartData.map((d) => d.revenue), 1);

  const kpiCards = [
    {
      title: 'Total Hotels',
      value: kpis.totalHotels?.value || 20,
      growth: kpis.totalHotels?.growth || '+8% this month',
      icon: Hotel,
      link: '/admin/hotels',
      color: 'text-brand-400 bg-brand-950/60 border-brand-800/60',
    },
    {
      title: 'Total Bookings',
      value: kpis.totalBookings?.value || 38,
      growth: kpis.totalBookings?.growth || '+15% this month',
      icon: CalendarCheck,
      link: '/admin/bookings',
      color: 'text-sky-400 bg-sky-950/60 border-sky-800/60',
    },
    {
      title: 'Active Users',
      value: kpis.totalUsers?.value || 15,
      growth: kpis.totalUsers?.growth || '+24% this month',
      icon: Users,
      link: '/admin/users',
      color: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
    },
    {
      title: 'Total Gross Revenue',
      value: formatCurrency(kpis.totalRevenue?.value || 3845000),
      growth: kpis.totalRevenue?.growth || '+18% this month',
      icon: DollarSign,
      link: '/admin/bookings',
      color: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner with Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Executive Overview</h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Real-time platform metrics, hotel reservations, and guest satisfaction ratings.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/admin/hotels/new"
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all"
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
            className="bg-surface-adminCard p-6 rounded-card border border-surface-adminBorder hover:border-gray-700 transition-all space-y-3 group block"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                {kpi.title}
              </span>
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${kpi.color}`}>
                <kpi.icon className="w-5 h-5" />
              </div>
            </div>

            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">{kpi.value}</p>
            </div>

            <div className="flex items-center text-xs font-semibold text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              <span>{kpi.growth}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Revenue Trend Visualizer */}
      <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white">Monthly Booking Revenue Trend</h3>
            <p className="text-xs text-gray-400">Annual transaction volume in INR</p>
          </div>
          <span className="text-xs font-mono px-3 py-1 bg-brand-950 text-brand-400 border border-brand-800 rounded-full">
            FY 2026 Live
          </span>
        </div>

        {/* Visual Revenue Bars */}
        <div className="grid grid-cols-12 gap-2 sm:gap-3 items-end h-44 sm:h-56 pt-4 border-b border-surface-adminBorder pb-2">
          {revenueChartData.map((item, idx) => {
            const heightPercent = Math.round((item.revenue / maxRevenue) * 100);
            return (
              <div key={idx} className="flex flex-col items-center h-full justify-end group">
                <div className="text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1 font-mono">
                  ₹{Math.round(item.revenue / 1000)}k
                </div>
                <div
                  className="w-full rounded-t-md bg-brand-600 group-hover:bg-brand-400 transition-all duration-300 min-h-[8px]"
                  style={{ height: `${heightPercent}%` }}
                />
                <span className="text-[10px] font-bold text-gray-400 mt-2">{item.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Recent Bookings Table + Recent Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Recent Bookings (2 Cols) */}
        <div className="lg:col-span-2 bg-surface-adminCard rounded-card border border-surface-adminBorder p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-surface-adminBorder">
            <h3 className="text-lg font-bold text-white">Recent Guest Bookings</h3>
            <Link
              to="/admin/bookings"
              className="text-xs font-bold text-brand-400 hover:underline flex items-center"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-gray-400 uppercase font-mono border-b border-surface-adminBorder">
                <tr>
                  <th className="pb-3 font-semibold">Ref ID</th>
                  <th className="pb-3 font-semibold">Guest</th>
                  <th className="pb-3 font-semibold">Hotel</th>
                  <th className="pb-3 font-semibold">Check-in</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-adminBorder text-gray-300">
                {recentBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-surface-admin/50 transition-colors">
                    <td className="py-3.5 font-mono font-bold text-brand-400">#{b.bookingId}</td>
                    <td className="py-3.5 font-semibold text-white">
                      {b.guestInfo?.fullName || b.user?.name || 'Guest'}
                    </td>
                    <td className="py-3.5 text-gray-300 max-w-[140px] truncate">
                      {b.hotel?.name || 'Hotel Stay'}
                    </td>
                    <td className="py-3.5 text-gray-400">{formatDate(b.checkIn)}</td>
                    <td className="py-3.5 font-bold text-white">
                      {formatCurrency(b.pricing?.totalPrice || b.totalPrice)}
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : b.status === 'completed'
                            ? 'bg-blue-950 text-blue-400 border border-blue-800'
                            : 'bg-rose-950 text-rose-400 border border-rose-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Reviews Moderation Feed (1 Col) */}
        <div className="lg:col-span-1 bg-surface-adminCard rounded-card border border-surface-adminBorder p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-surface-adminBorder">
            <h3 className="text-lg font-bold text-white">Recent Reviews</h3>
            <Link
              to="/admin/reviews"
              className="text-xs font-bold text-brand-400 hover:underline flex items-center"
            >
              <span>Moderate</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="space-y-4">
            {recentReviews.map((r) => (
              <div
                key={r._id}
                className="p-3.5 rounded-xl bg-surface-admin border border-surface-adminBorder space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{r.user?.name || 'Traveler'}</span>
                  <div className="flex items-center text-ratingGold">
                    <Star className="w-3.5 h-3.5 fill-ratingGold" />
                    <span className="font-bold ml-1 text-white">{r.rating}.0</span>
                  </div>
                </div>
                <p className="text-[11px] text-brand-300 font-medium truncate">
                  {r.hotel?.name || 'Hotel Stay'}
                </p>
                <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                  "{r.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
