import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, Receipt, XCircle, CheckCircle2, Clock } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';

const BookingCard = ({ booking, onCancel }) => {
  const hotel = booking.hotel || {};
  const isUpcoming = booking.status === 'confirmed' && new Date(booking.checkIn) > new Date();
  const canCancel = booking.status === 'confirmed';

  const statusColors = {
    confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200',
    cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  const statusIcons = {
    confirmed: <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />,
    completed: <Clock className="w-3.5 h-3.5 mr-1 text-blue-600" />,
    cancelled: <XCircle className="w-3.5 h-3.5 mr-1 text-rose-600" />,
  };

  const hotelImage =
    hotel.images && hotel.images.length > 0
      ? hotel.images[0]
      : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80';

  return (
    <div className="bg-white rounded-card border border-borderLight shadow-subtle hover:shadow-cardHover transition-all overflow-hidden flex flex-col md:flex-row">
      {/* Hotel Thumbnail */}
      <div className="relative w-full md:w-64 h-48 md:h-auto flex-shrink-0 bg-gray-100">
        <img
          src={hotelImage}
          alt={hotel.name || 'Hotel Stay'}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 md:hidden">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold capitalize border ${
              statusColors[booking.status] || 'bg-gray-100 text-gray-700'
            }`}
          >
            {statusIcons[booking.status]}
            {booking.status}
          </span>
        </div>
      </div>

      {/* Booking Details */}
      <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md border border-brand-100">
                #{booking.bookingId}
              </span>
              <span className="text-xs text-content-muted">
                Booked on {formatDate(booking.createdAt)}
              </span>
            </div>

            <span
              className={`hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-bold capitalize border ${
                statusColors[booking.status] || 'bg-gray-100 text-gray-700'
              }`}
            >
              {statusIcons[booking.status]}
              {booking.status}
            </span>
          </div>

          <Link to={`/hotels/${hotel._id}`}>
            <h3 className="text-lg sm:text-xl font-extrabold text-content-primary hover:text-brand-600 transition-colors mt-2">
              {hotel.name}
            </h3>
          </Link>

          <p className="text-xs text-content-secondary flex items-center mt-1">
            <MapPin className="w-3.5 h-3.5 mr-1 text-brand-600 flex-shrink-0" />
            {hotel.location || hotel.address}
          </p>
        </div>

        {/* Date and Guests summary banner */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-surface p-3.5 rounded-lg border border-borderLight text-xs">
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

          <div className="col-span-2 sm:col-span-1">
            <span className="text-content-muted font-medium block">Stay Details</span>
            <span className="font-bold text-content-primary mt-0.5 block">
              {booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'} • {booking.guests} Guests
            </span>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="pt-2 border-t border-borderLight flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs text-content-muted">Total Paid Amount:</span>
            <p className="text-lg sm:text-xl font-black text-brand-700">
              {formatCurrency(booking.pricing?.totalPrice || booking.totalPrice)}
            </p>
          </div>

          <div className="flex items-center space-x-2.5">
            {canCancel && onCancel && (
              <button
                type="button"
                onClick={() => onCancel(booking)}
                className="px-3.5 py-2 text-xs font-bold text-dangerRed hover:bg-rose-50 border border-rose-200 rounded-btn transition-colors"
              >
                Cancel Booking
              </button>
            )}

            <Link
              to={`/bookings/${booking._id}`}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-btn shadow-sm transition-all flex items-center space-x-1.5"
            >
              <Receipt className="w-4 h-4" />
              <span>View Receipt</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
