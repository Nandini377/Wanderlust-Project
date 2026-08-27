import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Share2,
  MapPin,
  Star,
  ChevronRight,
  ArrowLeft,
  Wifi,
  Waves,
  Coffee,
  Car,
  Wind,
  UtensilsCrossed,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
  Calendar,
  Mountain,
  Flame,
  Droplets,
  MessageSquarePlus,
} from 'lucide-react';
import api from '../api/axios';
import Gallery from '../components/Gallery';
import MapSection from '../components/MapSection';
import HotelCard from '../components/HotelCard';
import ReviewCard from '../components/ReviewCard';
import ReviewModal from '../components/ReviewModal';
import TravelListModal from '../components/TravelListModal';
import { HotelDetailSkeleton } from '../components/Skeleton';
import { useWishlist } from '../context/WishlistContext';
import { useTravelList } from '../context/TravelListContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openTravelListModal } = useTravelList();
  const { success, info } = useToast();

  const [hotel, setHotel] = useState(null);
  const [reviewsData, setReviewsData] = useState({ data: [], distribution: {}, percentages: {}, total: 0 });
  const [relatedHotels, setRelatedHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [readMore, setReadMore] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  useEffect(() => {
    const fetchHotelData = async () => {
      try {
        setLoading(true);
        window.scrollTo(0, 0);

        const [hotelRes, reviewsRes, relatedRes] = await Promise.all([
          api.get(`/hotels/${id}`),
          api.get(`/reviews/hotel/${id}`),
          api.get(`/hotels/${id}/related`),
        ]);

        setHotel(hotelRes.data.data);
        setReviewsData(reviewsRes.data);
        setRelatedHotels(relatedRes.data.data);
      } catch (err) {
        console.error('Failed to load hotel details:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHotelData();
  }, [id]);

  const isSaved = hotel ? isInWishlist(hotel._id) : false;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      success('Link copied to clipboard!');
    }
  };

  const handleBookNow = () => {
    navigate(`/booking/${hotel._id}`);
  };

  const handleOpenReviewModal = () => {
    if (!isAuthenticated) {
      info('Please sign in to write a review.');
      navigate('/login');
      return;
    }
    setIsReviewModalOpen(true);
  };

  const handleReviewSubmitted = (newReview) => {
    setReviewsData((prev) => ({
      ...prev,
      total: (prev.total || 0) + 1,
      data: [newReview, ...(prev.data || [])],
    }));
  };

  if (loading) {
    return <HotelDetailSkeleton />;
  }

  if (!hotel) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Hotel Not Found</h2>
        <Link to="/hotels" className="text-brand-600 font-semibold underline">
          Back to Hotels
        </Link>
      </div>
    );
  }

  const amenityIcons = {
    'Free Wi-Fi': Wifi,
    'Swimming Pool': Waves,
    'Breakfast Included': Coffee,
    'Parking': Car,
    'Air Conditioning': Wind,
    'Mountain View': Mountain,
    'Bonfire': Flame,
    'Hot Water': Droplets,
    'Spa': Sparkles,
    'Restaurant': UtensilsCrossed,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <nav className="flex items-center space-x-2 text-xs font-medium text-content-secondary">
          <Link to="/hotels" className="text-brand-600 hover:underline flex items-center font-semibold">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Hotels
          </Link>
          <span className="text-content-muted">•</span>
          <Link to="/" className="hover:text-brand-600">Home</Link>
          <ChevronRight className="w-3 h-3 text-content-muted" />
          <Link to={`/hotels?state=${encodeURIComponent(hotel.state || '')}`} className="hover:text-brand-600">
            {hotel.state || 'India'}
          </Link>
          <ChevronRight className="w-3 h-3 text-content-muted" />
          <span className="text-content-primary truncate max-w-[200px] sm:max-w-none">
            {hotel.name}
          </span>
        </nav>

        {/* Action Buttons: Save to Travel List, Wishlist, Share */}
        <div className="flex items-center space-x-2.5 self-end sm:self-auto">
          <button
            onClick={() => openTravelListModal({ ...hotel, type: 'hotel' })}
            className="px-3 py-2 rounded-xl bg-white border border-borderLight hover:bg-brand-50 text-content-primary hover:text-brand-600 text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-sm"
          >
            <Bookmark className="w-4 h-4 text-brand-600" />
            <span>Save to Travel List</span>
          </button>

          <button
            onClick={() => toggleWishlist(hotel)}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors flex items-center space-x-1.5 shadow-sm ${
              isSaved
                ? 'bg-rose-50 border-rose-200 text-dangerRed'
                : 'bg-white border-borderLight hover:bg-surface text-content-primary'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-dangerRed text-dangerRed' : ''}`} />
            <span>{isSaved ? 'Wishlisted' : 'Wishlist'}</span>
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-white border border-borderLight hover:bg-surface text-content-secondary transition-colors shadow-sm"
            title="Share Hotel"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hotel Title & Location Summary */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {hotel.badges?.map((badge, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-700"
            >
              {badge}
            </span>
          ))}
          <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
            {hotel.starRating || 4} Star {hotel.propertyType || 'Hotel'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-content-primary tracking-tight">
          {hotel.name}
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-content-secondary">
          <div className="flex items-center text-content-primary">
            <Star className="w-4 h-4 fill-ratingGold text-ratingGold mr-1" />
            <span className="font-bold mr-1">{Number(hotel.rating).toFixed(1)}</span>
            <span className="text-content-secondary">({hotel.reviewCount || 0} reviews)</span>
          </div>
          <span>•</span>
          <div className="flex items-center text-content-secondary">
            <MapPin className="w-4 h-4 mr-1 text-brand-600" />
            <span>{hotel.address || hotel.location}</span>
          </div>
        </div>
      </div>

      {/* Realistic Photo Gallery */}
      <Gallery images={hotel.images} hotelName={hotel.name} />

      {/* Two Column Layout: Main Details + Sticky Booking Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Details, Amenities, Location, Reviews */}
        <div className="lg:col-span-2 space-y-8">
          {/* About Section */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-borderLight shadow-subtle space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-content-primary">About this stay</h3>
            <p className="text-sm text-content-secondary leading-relaxed whitespace-pre-line">
              {readMore ? hotel.description : `${hotel.description.slice(0, 240)}...`}
            </p>
            {hotel.description.length > 240 && (
              <button
                type="button"
                onClick={() => setReadMore(!readMore)}
                className="text-xs font-semibold text-brand-600 hover:text-brand-700 underline"
              >
                {readMore ? 'Read less' : 'Read more'}
              </button>
            )}
          </div>

          {/* Amenities Grid */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-borderLight shadow-subtle space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-content-primary">Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-1">
              {hotel.amenities?.map((amenity, idx) => {
                const IconComponent = amenityIcons[amenity] || CheckCircle2;
                return (
                  <div key={idx} className="flex items-center space-x-2.5 text-sm text-content-primary">
                    <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-xs sm:text-sm">{amenity}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Location Map Section */}
          <MapSection
            location={hotel.location}
            address={hotel.address}
            coordinates={hotel.coordinates}
          />

          {/* Reviews & Ratings Section */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-borderLight shadow-subtle space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-borderLight">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-content-primary">
                  Guest Reviews ({reviewsData.total || hotel.reviewCount || 0})
                </h3>
                <p className="text-xs text-content-secondary mt-0.5">
                  Verified feedback from guests who completed their stay
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenReviewModal}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all self-start sm:self-auto"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Write a Review</span>
              </button>
            </div>

            {/* Rating Breakdown Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center bg-surface p-6 rounded-2xl border border-borderLight">
              <div className="text-center sm:border-r border-borderLight sm:pr-6 space-y-1">
                <span className="text-4xl sm:text-5xl font-black text-brand-600">
                  {Number(hotel.rating).toFixed(1)}
                </span>
                <p className="text-sm font-bold text-content-primary">
                  {Number(hotel.rating) >= 4.7 ? 'Excellent' : 'Very Good'}
                </p>
                <p className="text-xs text-content-muted">Based on {reviewsData.total || 0} reviews</p>
              </div>

              <div className="sm:col-span-2 space-y-2">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const pct = reviewsData.percentages?.[stars] || (stars === 5 ? 75 : stars === 4 ? 20 : 5);
                  return (
                    <div key={stars} className="flex items-center text-xs space-x-2">
                      <span className="w-12 font-medium text-content-secondary">{stars} Stars</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-ratingGold h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-content-muted font-medium">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4 pt-2">
              {reviewsData.data && reviewsData.data.length > 0 ? (
                reviewsData.data.map((review) => (
                  <ReviewCard key={review._id} review={review} />
                ))
              ) : (
                <p className="text-sm text-content-muted text-center py-6">
                  Be the first to share your experience staying at {hotel.name}!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Booking Reservation Box */}
        <div className="lg:col-span-1 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-borderLight shadow-elevated space-y-5">
            {/* Nightly Price Header */}
            <div className="flex items-baseline justify-between pb-4 border-b border-borderLight">
              <div>
                <span className="text-xs text-content-muted block font-medium">Starting from</span>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-brand-600">
                    {formatCurrency(hotel.price)}
                  </span>
                  <span className="text-xs text-content-secondary font-medium">/ night</span>
                </div>
              </div>
              {hotel.originalPrice && (
                <span className="text-xs text-content-muted line-through font-medium">
                  {formatCurrency(hotel.originalPrice)}
                </span>
              )}
            </div>

            {/* Guarantees list */}
            <div className="space-y-2.5 text-xs text-content-secondary">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Best price guarantee with zero hidden charges</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Free cancellation prior to check-in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Coffee className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Complimentary breakfast included</span>
              </div>
            </div>

            {/* Direct Reserve Button */}
            <button
              type="button"
              onClick={handleBookNow}
              className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-bold text-base rounded-xl shadow-md transition-all"
            >
              Book Now
            </button>

            <p className="text-[11px] text-center text-content-muted">
              Secure reservation with instant booking confirmation
            </p>
          </div>
        </div>
      </div>

      {/* RELATED HOTELS SECTION */}
      {relatedHotels && relatedHotels.length > 0 && (
        <section className="pt-10 border-t border-borderLight space-y-6">
          <div>
            <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
              Explore More
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-content-primary">Recommended Stays Nearby</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedHotels.map((rel) => (
              <HotelCard key={rel._id} hotel={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Review Modal Dialog */}
      <ReviewModal
        hotel={hotel}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onReviewSubmitted={handleReviewSubmitted}
      />

      <TravelListModal />
    </div>
  );
};

export default HotelDetails;
