import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, XCircle, Compass, Home as HomeIcon, ChevronRight, Sparkles } from 'lucide-react';
import api from '../api/axios';
import BookingCard from '../components/BookingCard';
import EmptyState from '../components/EmptyState';
import { useToast } from '../context/ToastContext';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [loading, setLoading] = useState(true);
  const [cancellingBooking, setCancellingBooking] = useState(null);
  const [cancellationReason, setCancellationReason] = useState('Change of personal travel plans');
  const [submittingCancel, setSubmittingCancel] = useState(false);
  const { success, error: toastError } = useToast();

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/bookings');
      setBookings(res.data.data);
    } catch (err) {
      console.error('Failed to load bookings:', err.message);
      toastError('Failed to load your bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelSubmit = async (e) => {
    e.preventDefault();
    if (!cancellingBooking) return;

    try {
      setSubmittingCancel(true);
      await api.put(`/bookings/${cancellingBooking._id}/cancel`, {
        reason: cancellationReason,
      });
      success('Booking cancelled successfully.');
      setCancellingBooking(null);
      fetchBookings();
    } catch (err) {
      toastError(err.message);
    } finally {
      setSubmittingCancel(false);
    }
  };

  // Filter bookings according to active tab
  const now = new Date();
  const filteredBookings = bookings.filter((b) => {
    if (activeTab === 'cancelled') {
      return b.status === 'cancelled';
    }
    if (activeTab === 'completed') {
      return b.status === 'completed' || (b.status === 'confirmed' && new Date(b.checkOut) < now);
    }
    // upcoming
    return b.status === 'confirmed' && new Date(b.checkOut) >= now;
  });

  const tabCounts = {
    upcoming: bookings.filter((b) => b.status === 'confirmed' && new Date(b.checkOut) >= now).length,
    completed: bookings.filter((b) => b.status === 'completed' || (b.status === 'confirmed' && new Date(b.checkOut) < now)).length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  return (
    <div className="space-y-10 pb-24">
      {/* 1. CINEMATIC HERO BANNER (Historic Indian Pilgrimage & Heritage Reflection Background) */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-stone-950">
        {/* Thematic Heritage Reflection Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />

        {/* Ambient Dark & Contrast Overlays */}
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4 text-white py-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">Bookings</span>
          </nav>

          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-stone-950/60 backdrop-blur-md text-brand-gold text-xs font-bold uppercase tracking-widest border border-white/15 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Traveler Itineraries</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FDFBF7] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            My Bookings & Stays
          </h1>

          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto leading-relaxed drop-shadow">
            Review confirmed reservations, check-in schedules, and your complete stay history across India.
          </p>
        </div>
      </section>

      {/* 2. MAIN BOOKINGS LISTINGS CONTAINER */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
          {/* Tabs */}
          <div className="flex items-center space-x-2 border-b border-borderLight pb-4 overflow-x-auto scrollbar-none">
            {[
              { id: 'upcoming', label: 'Upcoming Trips', count: tabCounts.upcoming, icon: Calendar },
              { id: 'completed', label: 'Past & Completed', count: tabCounts.completed, icon: Clock },
              { id: 'cancelled', label: 'Cancelled Stays', count: tabCounts.cancelled, icon: XCircle },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-content-secondary hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <tab.icon className="w-4 h-4 text-brand-gold" />
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    activeTab === tab.id ? 'bg-stone-800 text-brand-gold' : 'bg-stone-100 text-content-secondary'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Bookings List */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((n) => (
                <div key={n} className="h-40 rounded-2xl bg-stone-100 animate-pulse" />
              ))}
            </div>
          ) : filteredBookings.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title={`No ${activeTab} bookings`}
              description={
                activeTab === 'upcoming'
                  ? 'You do not have any upcoming stays scheduled. Discover royal heritage palaces and mountain chalets across India!'
                  : activeTab === 'completed'
                  ? 'You have not completed any bookings with WanderLust yet.'
                  : 'No cancelled bookings.'
              }
              actionText="Browse Handpicked Hotels"
              actionLink="/hotels"
            />
          ) : (
            <div className="space-y-5">
              {filteredBookings.map((booking) => (
                <BookingCard
                  key={booking._id}
                  booking={booking}
                  onCancelClick={(b) => setCancellingBooking(b)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cancellation Modal */}
      {cancellingBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-borderLight shadow-modal space-y-5 animate-scaleUp">
            <div>
              <h3 className="text-lg font-bold text-content-primary">Cancel Stay Reservation</h3>
              <p className="text-xs text-content-secondary mt-1">
                Are you sure you want to cancel your stay at{' '}
                <strong className="text-content-primary font-bold">
                  {cancellingBooking.hotel?.name || 'this hotel'}
                </strong>
                ?
              </p>
            </div>

            <form onSubmit={handleCancelSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1">
                  Reason for Cancellation
                </label>
                <select
                  value={cancellationReason}
                  onChange={(e) => setCancellationReason(e.target.value)}
                  className="w-full bg-surface text-content-primary p-3 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                >
                  <option value="Change of personal travel plans">Change of personal travel plans</option>
                  <option value="Found alternative accommodation">Found alternative accommodation</option>
                  <option value="Travel dates changed">Travel dates changed</option>
                  <option value="Weather / Transport issues">Weather / Transport issues</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-content-secondary space-y-1">
                <p className="font-bold text-content-primary">WanderLust Refund Policy</p>
                <p>100% refund processed within 2-3 business days for free cancellation window.</p>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCancellingBooking(null)}
                  disabled={submittingCancel}
                  className="w-1/2 py-2.5 px-4 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold text-content-primary hover:bg-surface transition-all"
                >
                  Keep Booking
                </button>
                <button
                  type="submit"
                  disabled={submittingCancel}
                  className="w-1/2 py-2.5 px-4 rounded-xl bg-dangerRed text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-rose-600 transition-all disabled:opacity-50"
                >
                  {submittingCancel ? 'Cancelling...' : 'Confirm Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;
