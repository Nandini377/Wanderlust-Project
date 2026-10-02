import React, { useState, useEffect } from 'react';
import { Search, Filter, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminBookings = () => {
  const { isDark } = useAdminTheme();
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (searchTerm) params.set('q', searchTerm);
      params.set('limit', 50);

      const res = await api.get(`/admin/bookings?${params.toString()}`);
      setBookings(res.data.data);
    } catch (err) {
      console.error('Failed to load admin bookings:', err.message);
      toastError('Failed to load bookings list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchBookings();
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await api.put(`/admin/bookings/${bookingId}/status`, { status: newStatus });
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: newStatus } : b))
      );
      success(`Booking status updated to ${newStatus}`);
    } catch (err) {
      toastError(err.message);
    }
  };

  return (
    <div className="space-y-6 pb-12 transition-colors duration-200">
      <div>
        <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
          Booking Management
        </h2>
        <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
          View, verify, modify status, and audit all customer reservations across properties.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div
        className={`p-4 rounded-card border flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
          isDark
            ? 'bg-[#0D1B20] border-[#1A2C34]'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID (#WL-), guest name..."
            className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
              isDark
                ? 'bg-[#071014] text-white border-[#1A2C34]'
                : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
            }`}
          />
        </form>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`text-xs font-semibold p-2 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors cursor-pointer ${
              isDark
                ? 'bg-[#071014] text-white border-[#1A2C34]'
                : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
            }`}
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div
        className={`rounded-card border overflow-hidden shadow-elevated transition-colors ${
          isDark
            ? 'bg-[#0D1B20] border-[#1A2C34]'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead
              className={`uppercase font-mono border-b ${
                isDark
                  ? 'bg-[#071014] text-gray-400 border-[#1A2C34]'
                  : 'bg-[#F8FAF9] text-[#043F39] border-slate-200'
              }`}
            >
              <tr>
                <th className="p-4 font-semibold">Reference</th>
                <th className="p-4 font-semibold">Guest Details</th>
                <th className="p-4 font-semibold">Hotel Property</th>
                <th className="p-4 font-semibold">Stay Dates</th>
                <th className="p-4 font-semibold">Amount Paid</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Update Status</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isDark
                  ? 'divide-[#1A2C34] text-gray-300'
                  : 'divide-slate-100 text-slate-700'
              }`}
            >
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    Loading customer bookings...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No matching bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr
                    key={booking._id}
                    className={`transition-colors ${
                      isDark ? 'hover:bg-[#071014]/60' : 'hover:bg-[#E8F5F1]/40'
                    }`}
                  >
                    {/* Booking ID */}
                    <td className="p-4">
                      <Link
                        to={`/bookings/${booking._id}`}
                        target="_blank"
                        className={`font-mono font-bold hover:underline flex items-center ${
                          isDark ? 'text-[#A3D9C9]' : 'text-[#075E54]'
                        }`}
                      >
                        <span>#{booking.bookingId}</span>
                        <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                      </Link>
                      <span className="text-[10px] text-gray-400 block">
                        {formatDate(booking.createdAt)}
                      </span>
                    </td>

                    {/* Guest */}
                    <td className="p-4">
                      <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {booking.guestInfo?.fullName || booking.user?.name || 'Guest'}
                      </p>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {booking.guestInfo?.email || booking.user?.email}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {booking.guestInfo?.phone || booking.user?.phone}
                      </p>
                    </td>

                    {/* Hotel */}
                    <td className="p-4">
                      <p className={`font-bold max-w-[160px] truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {booking.hotel?.name || 'Hotel Stay'}
                      </p>
                      <p className="text-[11px] font-semibold text-[#0D806F]">{booking.hotel?.destination}</p>
                    </td>

                    {/* Dates */}
                    <td className="p-4">
                      <p className={`font-medium ${isDark ? 'text-gray-200' : 'text-slate-800'}`}>
                        {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
                      </p>
                      <span className="text-[10px] text-gray-400">
                        {booking.nights} nights • {booking.guests} guests
                      </span>
                    </td>

                    {/* Price */}
                    <td className={`p-4 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {formatCurrency(booking.pricing?.totalPrice || booking.totalPrice)}
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          booking.status === 'confirmed'
                            ? isDark
                              ? 'bg-[#075E54]/25 text-[#A3D9C9] border border-[#075E54]/40'
                              : 'bg-[#E8F5F1] text-[#075E54] border border-[#075E54]/30'
                            : booking.status === 'completed'
                            ? isDark
                              ? 'bg-blue-950/60 text-blue-400 border border-blue-800'
                              : 'bg-blue-50 text-blue-700 border border-blue-200'
                            : isDark
                            ? 'bg-rose-950/60 text-rose-400 border border-rose-800'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    {/* Status Select dropdown */}
                    <td className="p-4 text-right">
                      <select
                        value={booking.status}
                        onChange={(e) => handleStatusUpdate(booking._id, e.target.value)}
                        className={`text-xs p-1.5 rounded-input border focus:border-[#075E54] focus:outline-none cursor-pointer transition-colors ${
                          isDark
                            ? 'bg-[#071014] text-white border-[#1A2C34]'
                            : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                        }`}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
