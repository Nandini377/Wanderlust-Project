import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, Bookmark, Sparkles } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useTravelList } from '../context/TravelListContext';
import { formatCurrency } from '../utils/formatters';

const HotelCard = ({ hotel }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openTravelListModal } = useTravelList();
  const isSaved = isInWishlist(hotel._id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(hotel);
  };

  const handleTravelListClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openTravelListModal({
      ...hotel,
      type: 'hotel',
    });
  };

  const mainImage =
    hotel.images && hotel.images.length > 0
      ? hotel.images[0]
      : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Image & Top Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={mainImage}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

        {/* Top Left: Wishlist Heart & Save to Travel List */}
        <div className="absolute top-3 left-3 flex items-center space-x-1.5 z-20">
          <button
            onClick={handleWishlistClick}
            aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
            title="Wishlist"
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
              isSaved
                ? 'bg-white text-dangerRed shadow-md scale-105'
                : 'bg-black/35 hover:bg-white text-white hover:text-dangerRed'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-all duration-200 ${
                isSaved ? 'fill-dangerRed stroke-dangerRed' : ''
              }`}
            />
          </button>

          <button
            onClick={handleTravelListClick}
            aria-label="Save to Travel List"
            title="Save to Travel List"
            className="p-2 rounded-full bg-black/35 hover:bg-white text-white hover:text-brand-600 backdrop-blur-md transition-all duration-200"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        {/* Top Right: Green Rating Pill matching screenshot */}
        <div className="absolute top-3 right-3 z-20">
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600/95 text-white flex items-center shadow-md backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 fill-white text-white mr-1" />
            <span>{hotel.rating ? Number(hotel.rating).toFixed(1) : '4.8'}</span>
          </span>
        </div>

        {/* Bottom Left: Location Tag */}
        <div className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center drop-shadow">
          <MapPin className="w-3.5 h-3.5 mr-1 text-brand-200" />
          <span>{hotel.destination || hotel.state}</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3">
        <div>
          {/* Property Type and Review Count */}
          <div className="flex items-center justify-between text-xs text-content-secondary mb-1">
            <span className="font-semibold uppercase tracking-wider text-[10px] text-brand-gold">
              {hotel.propertyType || 'Luxury Stay'}
            </span>
            <span className="text-[11px] text-content-muted">
              {hotel.reviewCount || 98} reviews
            </span>
          </div>

          {/* Hotel Name */}
          <Link to={`/hotels/${hotel._id}`}>
            <h3 className="text-base font-bold text-content-primary group-hover:text-brand-gold transition-colors line-clamp-1">
              {hotel.name}
            </h3>
          </Link>

          {/* Location */}
          <p className="text-xs text-content-secondary line-clamp-1 mt-0.5">
            {hotel.location}
          </p>

          {/* Amenities Pills */}
          {hotel.amenities && hotel.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-stone-100 text-stone-700 border border-stone-200"
                >
                  {amenity}
                </span>
              ))}
              {hotel.amenities.length > 3 && (
                <span className="text-[10px] font-medium text-content-muted self-center">
                  +{hotel.amenities.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Pricing & View Details Button */}
        <div className="pt-3 border-t border-borderLight flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-baseline space-x-1">
              <span className="text-lg sm:text-xl font-bold text-content-primary">
                {formatCurrency(hotel.price)}
              </span>
              <span className="text-xs text-content-secondary font-normal">/ night</span>
            </div>
            {hotel.originalPrice && hotel.originalPrice > hotel.price && (
              <span className="text-[11px] text-content-muted line-through">
                {formatCurrency(hotel.originalPrice)}
              </span>
            )}
          </div>

          <Link
            to={`/hotels/${hotel._id}`}
            className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-stone-900 hover:text-white bg-stone-100 hover:bg-stone-900 rounded-xl transition-all duration-200 border border-stone-200 shadow-2xs"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
