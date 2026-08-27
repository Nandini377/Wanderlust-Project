import React, { useState, useEffect } from 'react';
import { Search, Calendar, Filter, CheckCircle2, Clock, XCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const AdminBookings = () => {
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
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white">Booking Management</h2>
        <p className="text-xs sm:text-sm text-gray-400">
          View, verify, modify status, and audit all customer reservations across properties.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-surface-adminCard p-4 rounded-card border border-surface-adminBorder flex flex-col sm:flex-row items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID (#WL-), guest name..."
            className="w-full bg-surface-admin text-xs sm:text-sm text-white pl-10 pr-4 py-2 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
          />
        </form>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-surface-admin text-xs font-semibold text-white p-2 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-surface-adminCard rounded-card border border-surface-adminBorder overflow-hidden shadow-elevated">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-admin text-gray-400 uppercase font-mono border-b border-surface-adminBorder">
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
            <tbody className="divide-y divide-surface-adminBorder text-gray-300">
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
                  <tr key={booking._id} className="hover:bg-surface-admin/40 transition-colors">
                    {/* Booking ID */}
                    <td className="p-4">
                      <Link
                        to={`/bookings/${booking._id}`}
                        target="_blank"
                        className="font-mono font-bold text-brand-400 hover:underline flex items-center"
                      >
                        <span>#{booking.bookingId}</span>
                        <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                      </Link>
                      <span className="text-[10px] text-gray-500 block">
                        {formatDate(booking.createdAt)}
                      </span>
                    </td>

                    {/* Guest */}
                    <td className="p-4">
                      <p className="font-bold text-white">
                        {booking.guestInfo?.fullName || booking.user?.name || 'Guest'}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {booking.guestInfo?.email || booking.user?.email}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {booking.guestInfo?.phone || booking.user?.phone}
                      </p>
                    </td>

                    {/* Hotel */}
                    <td className="p-4">
                      <p className="font-bold text-white max-w-[160px] truncate">
                        {booking.hotel?.name || 'Hotel Stay'}
                      </p>
                      <p className="text-[11px] text-brand-300">{booking.hotel?.destination}</p>
                    </td>

                    {/* Dates */}
                    <td className="p-4">
                      <p className="font-medium text-gray-200">
                        {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
                      </p>
                      <span className="text-[10px] text-gray-500">
                        {booking.nights} nights • {booking.guests} guests
                      </span>
                    </td>

                    {/* Price */}
                    <td className="p-4 font-bold text-white">
                      {formatCurrency(booking.pricing?.totalPrice || booking.totalPrice)}
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          booking.status === 'confirmed'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : booking.status === 'completed'
                            ? 'bg-blue-950 text-blue-400 border border-blue-800'
                            : 'bg-rose-950 text-rose-400 border border-rose-800'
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
                        className="bg-surface-admin text-xs text-white p-1.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none cursor-pointer"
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
