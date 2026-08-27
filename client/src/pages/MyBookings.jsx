import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  Eye,
  Trash2,
} from 'lucide-react';
import Breadcrumb from '../components/common/Breadcrumb';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import { useToast } from '../context/ToastContext';
import api from '../api/axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming' | 'completed' | 'cancelled' | 'all'
  const [loading, setLoading] = useState(true);
  const [cancelModalBooking, setCancelModalBooking] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const { showToast } = useToast();

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get('/bookings/my-bookings');
      setBookings(res.data.data || []);
    } catch (err) {
      console.error('Failed to load bookings:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleCancelBooking = async () => {
    if (!cancelModalBooking) return;
    try {
      setCancelling(true);
      await api.put(`/bookings/${cancelModalBooking._id}/cancel`);
      showToast('Booking successfully cancelled. Refund processed.', 'success');
      setCancelModalBooking(null);
      fetchBookings();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setCancelling(false);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const checkInDate = new Date(b.checkIn);
    const now = new Date();

    if (activeTab === 'cancelled') {
      return b.status === 'cancelled';
    }
    if (activeTab === 'completed') {
      return b.status === 'completed' || (b.status === 'confirmed' && checkInDate < now);
    }
    if (activeTab === 'upcoming') {
      return b.status === 'confirmed' && checkInDate >= now;
    }
    return true; // 'all'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <Breadcrumb items={[{ label: 'My Bookings' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17201E]">
            My Trip Bookings
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7471] mt-0.5">
            Manage your upcoming stays, download confirmation invoices, or modify reservations.
          </p>
        </div>

        <Link to="/hotels" className="btn-primary self-start sm:self-auto">
          Explore New Stays
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-[#E5E9E7] pb-2 overflow-x-auto">
        {[
          { id: 'upcoming', label: 'Upcoming Trips' },
          { id: 'completed', label: 'Completed Stays' },
          { id: 'cancelled', label: 'Cancelled' },
          { id: 'all', label: 'All Bookings' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                : 'text-[#6B7471] hover:text-[#17201E] hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-44 bg-gray-200 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : filteredBookings.length === 0 ? (
        <EmptyState
          title={`No ${activeTab} trips found`}
          description="Ready for your next adventure? Find and book high-end resorts, private villas, and luxury chalets worldwide."
          actionText="Browse Luxury Stays"
          actionLink="/hotels"
        />
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => {
            const hotel = b.hotel || {};
            const isCancellable =
              b.status === 'confirmed' && new Date(b.checkIn) > new Date();

            return (
              <div
                key={b._id}
                className="bg-white rounded-3xl border border-[#E5E9E7] p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6"
              >
                {/* Left Hotel & Booking Info */}
                <div className="flex space-x-4 items-center">
                  <img
                    src={
                      hotel.images?.[0] ||
                      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80'
                    }
                    alt={hotel.name || 'Hotel'}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-1 ring-gray-200 flex-shrink-0"
                  />

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        #{b.bookingId}
                      </span>

                      <span
                        className={`badge-status ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#17201E] truncate">
                      {hotel.name}
                    </h3>

                    <p className="text-xs text-[#6B7471] flex items-center">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 mr-1 flex-shrink-0" />
                      <span className="truncate">{hotel.location}</span>
                    </p>

                    <p className="text-xs text-[#465350] font-semibold">
                      {new Date(b.checkIn).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      –{' '}
                      {new Date(b.checkOut).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}{' '}
                      • {b.guests} Guests ({b.nights} {b.nights === 1 ? 'Night' : 'Nights'})
                    </p>
                  </div>
                </div>

                {/* Right Price & Actions */}
                <div className="flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 pt-4 md:pt-0 border-gray-100 gap-3">
                  <div className="text-left md:text-right">
                    <span className="text-[11px] text-[#6B7471] block">Total Amount</span>
                    <span className="text-lg sm:text-xl font-extrabold text-[#17201E]">
                      ₹{b.totalPrice?.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Link
                      to={`/bookings/${b.bookingId || b._id}`}
                      className="btn-secondary px-3 py-1.5 text-xs flex items-center space-x-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Voucher</span>
                    </Link>

                    {isCancellable && (
                      <button
                        onClick={() => setCancelModalBooking(b)}
                        className="btn-danger px-3 py-1.5 text-xs flex items-center space-x-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Cancel Booking Confirmation Modal */}
      <Modal
        isOpen={!!cancelModalBooking}
        onClose={() => setCancelModalBooking(null)}
        title="Cancel Reservation?"
      >
        <div className="space-y-4">
          <p className="text-sm text-[#465350] leading-relaxed">
            Are you sure you want to cancel your stay at{' '}
            <strong>{cancelModalBooking?.hotel?.name}</strong> (Booking #{cancelModalBooking?.bookingId})?
          </p>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
            <p className="font-bold">Cancellation Policy</p>
            <p>
              Your full payment of ₹{cancelModalBooking?.totalPrice?.toLocaleString('en-IN')} will be refunded to your original payment method within 3–5 business days.
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-3 border-t border-gray-100">
            <button
              onClick={() => setCancelModalBooking(null)}
              className="btn-secondary text-xs font-bold"
              disabled={cancelling}
            >
              Keep Reservation
            </button>
            <button
              onClick={handleCancelBooking}
              disabled={cancelling}
              className="btn-danger text-xs font-bold"
            >
              {cancelling ? 'Cancelling...' : 'Confirm Cancellation'}
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default MyBookings;
