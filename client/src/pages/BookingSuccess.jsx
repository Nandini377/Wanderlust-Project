import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Calendar, MapPin, Users, Receipt, ArrowRight, Home as HomeIcon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCurrency, formatDate } from '../utils/formatters';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  useEffect(() => {
    // Fire celebration confetti animation on render
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#075E54', '#0D806F', '#F5B301', '#15966B'],
      });
    } catch (e) {
      // ignore
    }
  }, []);

  if (!booking) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">No recent booking found</h2>
        <Link to="/bookings" className="text-brand-600 underline">
          View your bookings
        </Link>
      </div>
    );
  }

  const hotel = booking.hotel || {};

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn">
      {/* Celebration Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
          Reservation Confirmed
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-content-primary tracking-tight">
          Pack Your Bags, You're Going!
        </h1>
        <p className="text-sm text-content-secondary max-w-md mx-auto">
          Your reservation has been locked in. A confirmation email with receipt details has been sent to{' '}
          <span className="font-bold text-content-primary">{booking.guestInfo?.email}</span>.
        </p>
      </div>

      {/* Booking Summary Card */}
      <div className="bg-white rounded-container p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-borderLight gap-3">
          <div>
            <span className="text-xs font-bold text-content-secondary uppercase">Booking Reference</span>
            <p className="text-xl font-black text-brand-700">#{booking.bookingId}</p>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 self-start sm:self-auto">
            Status: Confirmed & Paid
          </span>
        </div>

        {/* Hotel & Stay Information */}
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <img
            src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80'}
            alt={hotel.name}
            className="w-full sm:w-36 h-28 object-cover rounded-xl shadow-sm flex-shrink-0"
          />

          <div className="space-y-1.5 flex-grow">
            <h3 className="text-lg font-bold text-content-primary">{hotel.name}</h3>
            <p className="text-xs text-content-secondary flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1 text-brand-600" />
              {hotel.address || hotel.location}
            </p>
            <p className="text-xs font-semibold text-brand-700 pt-1">
              Room: {booking.selectedRoom?.name || 'Deluxe Ocean Suite'}
            </p>
          </div>
        </div>

        {/* Key Dates & Pricing Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-surface border border-borderLight text-xs">
          <div>
            <span className="text-content-muted font-medium block">Check-in</span>
            <span className="font-bold text-content-primary mt-0.5 block">
              {formatDate(booking.checkIn)}
            </span>
          </div>

          <div>
            <span className="text-content-muted font-medium block">Check-out</span>
            <span className="font-bold text-content-primary mt-0.5 block">
              {formatDate(booking.checkOut)}
            </span>
          </div>

          <div>
            <span className="text-content-muted font-medium block">Duration</span>
            <span className="font-bold text-content-primary mt-0.5 block">
              {booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'} ({booking.guests} Guests)
            </span>
          </div>

          <div>
            <span className="text-content-muted font-medium block">Total Paid</span>
            <span className="font-bold text-brand-700 mt-0.5 block text-sm">
              {formatCurrency(booking.pricing?.totalPrice || booking.totalPrice)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 bg-surface hover:bg-gray-100 text-content-primary font-bold text-xs sm:text-sm rounded-btn border border-borderLight transition-all flex items-center justify-center space-x-2"
          >
            <HomeIcon className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            to={`/bookings/${booking._id}`}
            className="w-full sm:w-auto px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm rounded-btn shadow-sm transition-all flex items-center justify-center space-x-2"
          >
            <Receipt className="w-4 h-4" />
            <span>View Printable Receipt</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
