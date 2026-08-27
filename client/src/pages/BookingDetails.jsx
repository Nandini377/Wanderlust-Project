import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Printer,
  ChevronRight,
  MapPin,
  Calendar,
  Users,
  CreditCard,
  Building,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Compass,
} from 'lucide-react';
import api from '../api/axios';
import { formatCurrency, formatDate } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/bookings/${id}`);
        setBooking(res.data.data);
      } catch (err) {
        console.error('Failed to load booking receipt:', err.message);
        toastError('Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const handleCancelBooking = async () => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await api.put(`/bookings/${booking._id}/cancel`, {
        reason: 'Customer requested cancellation from receipt page',
      });
      setBooking(res.data.data);
      success('Booking cancelled successfully.');
    } catch (err) {
      toastError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Booking Not Found</h2>
        <Link to="/bookings" className="text-brand-600 underline">
          Back to My Bookings
        </Link>
      </div>
    );
  }

  const hotel = booking.hotel || {};

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <Link
          to="/bookings"
          className="inline-flex items-center text-xs font-bold text-content-secondary hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          <span>Back to My Bookings</span>
        </Link>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white hover:bg-gray-50 text-content-primary text-xs sm:text-sm font-bold rounded-btn border border-borderLight shadow-sm transition-all"
          >
            <Printer className="w-4 h-4 text-brand-600" />
            <span>Print Receipt</span>
          </button>

          {booking.status === 'confirmed' && (
            <button
              onClick={handleCancelBooking}
              className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-dangerRed text-xs sm:text-sm font-bold rounded-btn border border-rose-200 transition-colors"
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>

      {/* Printable Receipt Card */}
      <div className="bg-white rounded-container p-6 sm:p-10 border border-borderLight shadow-elevated space-y-8 print:shadow-none print:border-none">
        {/* Receipt Brand Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-borderLight gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center text-white">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-brand-700">
                Wander<span className="text-brand-500">Lust</span>
              </span>
              <p className="text-[10px] uppercase tracking-widest text-content-muted font-bold">
                Official Booking Invoice & Voucher
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs font-bold text-content-muted uppercase block">
              Reference Code
            </span>
            <p className="text-xl font-mono font-black text-brand-700">#{booking.bookingId}</p>
            <span className="text-[11px] text-content-muted">
              Issued on {formatDate(booking.createdAt, 'dd MMMM yyyy')}
            </span>
          </div>
        </div>

        {/* Status Alert Banner */}
        <div
          className={`p-4 rounded-xl flex items-center justify-between text-xs sm:text-sm font-bold ${
            booking.status === 'confirmed'
              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
              : booking.status === 'completed'
              ? 'bg-blue-50 text-blue-900 border border-blue-200'
              : 'bg-rose-50 text-rose-900 border border-rose-200'
          }`}
        >
          <div className="flex items-center space-x-2">
            {booking.status === 'confirmed' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            ) : booking.status === 'completed' ? (
              <Clock className="w-5 h-5 text-blue-600" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-600" />
            )}
            <span className="capitalize">Booking Status: {booking.status}</span>
          </div>
          <span className="text-xs font-mono uppercase">Payment: {booking.paymentStatus}</span>
        </div>

        {/* Hotel & Guest Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hotel Details */}
          <div className="p-5 rounded-xl bg-surface border border-borderLight space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-600">
              Accommodation
            </span>
            <h3 className="text-lg font-black text-content-primary">{hotel.name}</h3>
            <p className="text-xs text-content-secondary flex items-start">
              <MapPin className="w-4 h-4 mr-1.5 text-brand-600 flex-shrink-0 mt-0.5" />
              <span>{hotel.address || hotel.location}</span>
            </p>
            <div className="pt-2 text-xs text-content-secondary space-y-1">
              <p>
                <strong className="text-content-primary">Room Category:</strong>{' '}
                {booking.selectedRoom?.name || 'Deluxe Ocean View'}
              </p>
              <p>
                <strong className="text-content-primary">Guests & Rooms:</strong> {booking.guests}{' '}
                Guests, {booking.rooms} Room
              </p>
            </div>
          </div>

          {/* Guest Details */}
          <div className="p-5 rounded-xl bg-surface border border-borderLight space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-600">
              Primary Guest
            </span>
            <h3 className="text-lg font-black text-content-primary">
              {booking.guestInfo?.fullName || 'Traveler'}
            </h3>
            <div className="text-xs text-content-secondary space-y-1 pt-1">
              <p>
                <strong className="text-content-primary">Email:</strong> {booking.guestInfo?.email}
              </p>
              <p>
                <strong className="text-content-primary">Phone:</strong> {booking.guestInfo?.phone}
              </p>
              <p>
                <strong className="text-content-primary">Payment Method:</strong>{' '}
                {booking.paymentMethod}
              </p>
              {booking.guestInfo?.specialRequests && (
                <p>
                  <strong className="text-content-primary">Special Requests:</strong>{' '}
                  {booking.guestInfo.specialRequests}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Dates Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-brand-50/60 border border-brand-100 text-xs">
          <div>
            <span className="text-content-muted font-semibold block uppercase text-[10px]">
              Check-in Date
            </span>
            <span className="font-extrabold text-content-primary mt-1 block text-sm">
              {formatDate(booking.checkIn, 'EEE, dd MMM yyyy')}
            </span>
          </div>

          <div>
            <span className="text-content-muted font-semibold block uppercase text-[10px]">
              Check-out Date
            </span>
            <span className="font-extrabold text-content-primary mt-1 block text-sm">
              {formatDate(booking.checkOut, 'EEE, dd MMM yyyy')}
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <span className="text-content-muted font-semibold block uppercase text-[10px]">
              Total Stay
            </span>
            <span className="font-extrabold text-brand-700 mt-1 block text-sm">
              {booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'}
            </span>
          </div>
        </div>

        {/* Financial Breakdown Table */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-content-secondary">
            Payment Breakdown
          </h4>
          <div className="border border-borderLight rounded-xl overflow-hidden divide-y divide-borderLight text-xs">
            <div className="p-3.5 flex justify-between">
              <span>
                Room Tariff ({formatCurrency(booking.pricing?.nightlyPrice || hotel.price)} ×{' '}
                {booking.nights} nights × {booking.rooms} room)
              </span>
              <span className="font-bold text-content-primary">
                {formatCurrency(booking.pricing?.basePrice)}
              </span>
            </div>

            <div className="p-3.5 flex justify-between">
              <span>Government Hospitality Tax & GST (12%)</span>
              <span className="font-bold text-content-primary">
                {formatCurrency(booking.pricing?.taxes)}
              </span>
            </div>

            <div className="p-3.5 flex justify-between">
              <span>Platform Facilitation & Service Fee</span>
              <span className="font-bold text-content-primary">
                {formatCurrency(booking.pricing?.serviceFee)}
              </span>
            </div>

            <div className="p-4 flex justify-between bg-surface text-sm font-black">
              <span>Grand Total Amount Paid</span>
              <span className="text-brand-700 text-lg">
                {formatCurrency(booking.pricing?.totalPrice || booking.totalPrice)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Support Info */}
        <div className="pt-4 border-t border-borderLight text-center text-xs text-content-muted space-y-1">
          <p>Need support with your reservation? Contact 24/7 concierge at support@wanderlust.com</p>
          <p className="text-[10px]">WanderLust Technologies Inc. • Explore. Dream. Discover.</p>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
