import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  ShieldCheck,
  CreditCard,
  Lock,
  Star,
  MapPin,
  ChevronRight,
  Sparkles,
  Info,
} from 'lucide-react';
import { format, addDays, differenceInCalendarDays } from 'date-fns';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';

const Booking = () => {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { error: toastError } = useToast();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const defaultCheckIn = format(addDays(new Date(), 7), 'yyyy-MM-dd');
  const defaultCheckOut = format(addDays(new Date(), 10), 'yyyy-MM-dd');

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card (Visa / Mastercard)');

  // Load user data into form
  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name);
      if (!email) setEmail(user.email);
      if (user.phone && !phone) setPhone(user.phone);
    }
  }, [user]);

  // Fetch hotel details
  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/hotels/${hotelId}`);
        setHotel(res.data.data);
      } catch (err) {
        console.error('Failed to load hotel:', err.message);
        toastError('Failed to load hotel details for booking');
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [hotelId]);

  // Compute dynamic nights and total prices
  const nights = Math.max(1, differenceInCalendarDays(new Date(checkOut), new Date(checkIn)) || 1);
  const currentRoom =
    hotel?.rooms && hotel.rooms.length > selectedRoomIndex
      ? hotel.rooms[selectedRoomIndex]
      : { name: 'Deluxe Ocean View Room', price: hotel?.price || 8999, type: 'Deluxe' };

  const nightlyRate = currentRoom.price || hotel?.price || 8999;
  const basePrice = nightlyRate * nights * rooms;
  const taxes = Math.round(basePrice * 0.12);
  const serviceFee = 500;
  const totalPrice = basePrice + taxes + serviceFee;

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/booking/${hotelId}` } });
      return;
    }

    if (!fullName || !email || !phone) {
      toastError('Please fill in all guest contact information');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      toastError('Check-out date must be strictly after check-in date');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        hotelId: hotel._id,
        checkIn,
        checkOut,
        guests: Number(guests),
        rooms: Number(rooms),
        selectedRoom: {
          name: currentRoom.name,
          type: currentRoom.type || 'Deluxe',
          price: nightlyRate,
        },
        guestInfo: {
          fullName,
          email,
          phone,
          specialRequests,
        },
        paymentMethod,
      };

      const res = await api.post('/bookings', payload);
      navigate('/booking-success', { state: { booking: res.data.data } });
    } catch (err) {
      toastError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Hotel not available for booking</h2>
        <Link to="/hotels" className="text-brand-600 underline">
          Explore other stays
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs font-semibold text-content-secondary">
        <Link to="/" className="hover:text-brand-600">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/hotels/${hotel._id}`} className="hover:text-brand-600">
          {hotel.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-content-primary">Checkout & Reservation</span>
      </nav>

      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-content-primary">
          Confirm Your Reservation
        </h1>
        <p className="text-xs sm:text-sm text-content-secondary">
          Review your itinerary details and enter traveler information to secure your stay.
        </p>
      </div>

      <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Cols: Guest Info, Dates, Rooms, Payment */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Dates & Guests Configuration */}
          <div className="bg-white rounded-card p-6 border border-borderLight shadow-subtle space-y-4">
            <h3 className="text-base font-extrabold text-content-primary flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-brand-600" />
              1. Stay Dates & Capacity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Check-in Date
                </label>
                <input
                  type="date"
                  value={checkIn}
                  min={format(new Date(), 'yyyy-MM-dd')}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Check-out Date
                </label>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || format(new Date(), 'yyyy-MM-dd')}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Total Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                  <option value={5}>5+ Guests</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Number of Rooms
                </label>
                <select
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                >
                  <option value={1}>1 Room</option>
                  <option value={2}>2 Rooms</option>
                  <option value={3}>3 Rooms</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 2: Room Selection */}
          {hotel.rooms && hotel.rooms.length > 0 && (
            <div className="bg-white rounded-card p-6 border border-borderLight shadow-subtle space-y-4">
              <h3 className="text-base font-extrabold text-content-primary flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-brand-600" />
                2. Select Room Category
              </h3>

              <div className="space-y-3">
                {hotel.rooms.map((room, idx) => (
                  <label
                    key={idx}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedRoomIndex === idx
                        ? 'border-brand-600 bg-brand-50/50 shadow-sm'
                        : 'border-borderLight hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="roomChoice"
                        checked={selectedRoomIndex === idx}
                        onChange={() => setSelectedRoomIndex(idx)}
                        className="w-4 h-4 text-brand-600 focus:ring-brand-500 accent-brand-600"
                      />
                      <div>
                        <p className="text-sm font-bold text-content-primary">{room.name}</p>
                        <p className="text-xs text-content-muted">
                          {room.bedType || '1 King Bed'} • {room.size || '45 sq.m'} • Max {room.capacity || 2} Guests
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-brand-700">
                        {formatCurrency(room.price)}
                      </span>
                      <span className="text-xs text-content-muted block">/ night</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Guest Information */}
          <div className="bg-white rounded-card p-6 border border-borderLight shadow-subtle space-y-4">
            <h3 className="text-base font-extrabold text-content-primary flex items-center">
              <Users className="w-4 h-4 mr-2 text-brand-600" />
              3. Guest Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="e.g. Nandini Sharma"
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="e.g. name@example.com"
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="e.g. +91 98765 43210"
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-content-secondary uppercase block mb-1">
                  Special Requests (Optional)
                </label>
                <input
                  type="text"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Quiet room, high floor, early check-in"
                  className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Step 4: Payment Method */}
          <div className="bg-white rounded-card p-6 border border-borderLight shadow-subtle space-y-4">
            <h3 className="text-base font-extrabold text-content-primary flex items-center">
              <CreditCard className="w-4 h-4 mr-2 text-brand-600" />
              4. Payment Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                'Credit Card (Visa / Mastercard)',
                'UPI / Net Banking',
                'Debit Card',
              ].map((method) => (
                <label
                  key={method}
                  className={`p-3.5 rounded-xl border text-xs font-bold flex items-center space-x-2 cursor-pointer transition-all ${
                    paymentMethod === method
                      ? 'border-brand-600 bg-brand-50/50 text-brand-700 shadow-sm'
                      : 'border-borderLight text-content-secondary hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentOption"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="w-4 h-4 text-brand-600 focus:ring-brand-500 accent-brand-600"
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 flex items-center space-x-2 text-xs text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>256-bit SSL encrypted & guaranteed risk-free reservation.</span>
            </div>
          </div>
        </div>

        {/* Right Col: Price Breakdown & Confirmation */}
        <div className="lg:col-span-1 space-y-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-card p-6 border border-borderLight shadow-elevated space-y-5">
            {/* Hotel Summary Card Header */}
            <div className="flex space-x-3 pb-4 border-b border-borderLight">
              <img
                src={hotel.images?.[0]}
                alt={hotel.name}
                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
              />
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                  {hotel.destination}
                </span>
                <h4 className="text-sm font-bold text-content-primary line-clamp-1">
                  {hotel.name}
                </h4>
                <div className="flex items-center text-xs text-ratingGold">
                  <Star className="w-3.5 h-3.5 fill-ratingGold text-ratingGold mr-1" />
                  <span className="font-extrabold text-content-primary">
                    {Number(hotel.rating).toFixed(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-2.5 text-xs text-content-secondary pb-4 border-b border-borderLight">
              <div className="flex justify-between">
                <span>
                  {formatCurrency(nightlyRate)} × {nights} {nights === 1 ? 'night' : 'nights'} ({rooms} room)
                </span>
                <span className="font-bold text-content-primary">{formatCurrency(basePrice)}</span>
              </div>

              <div className="flex justify-between">
                <span>Taxes & GST (12%)</span>
                <span className="font-bold text-content-primary">{formatCurrency(taxes)}</span>
              </div>

              <div className="flex justify-between">
                <span>Platform Service Fee</span>
                <span className="font-bold text-content-primary">{formatCurrency(serviceFee)}</span>
              </div>
            </div>

            {/* Total Due */}
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-sm font-bold text-content-primary">Total Amount</span>
              <span className="text-2xl font-black text-brand-700">
                {formatCurrency(totalPrice)}
              </span>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-extrabold text-sm rounded-btn shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Lock className="w-4 h-4" />
              <span>{submitting ? 'Confirming Stay...' : 'Confirm & Reserve'}</span>
            </button>

            <div className="text-center space-y-1">
              <p className="text-[11px] text-content-muted">
                Free cancellation up to 48 hours prior to check-in
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Booking;
