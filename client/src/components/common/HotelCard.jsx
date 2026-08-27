import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, Wifi, Waves, Coffee } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

const HotelCard = ({ hotel }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!hotel) return null;

  const isSaved = isInWishlist(hotel._id);
  const primaryImage =
    hotel.images && hotel.images.length > 0
      ? hotel.images[0]
      : 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80';

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(hotel);
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-[#E5E9E7] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_35px_rgba(7,94,84,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      
      {/* Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
        <img
          src={primaryImage}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-md ${
            isSaved
              ? 'bg-white text-red-500 scale-105'
              : 'bg-black/30 hover:bg-white text-white hover:text-red-500'
          }`}
          title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-label="Wishlist toggle"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500' : ''}`} />
        </button>

        {/* Destination / Star Pill */}
        <div className="absolute bottom-3 left-3 flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-full bg-dark-900/80 backdrop-blur-md text-white text-xs font-semibold flex items-center shadow-sm">
            <Star className="w-3.5 h-3.5 fill-wander-gold text-wander-gold mr-1" />
            {Number(hotel.rating || 4.8).toFixed(1)}
          </span>
          {hotel.starRating && (
            <span className="px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#17201E] text-[11px] font-bold">
              {hotel.starRating}★ Hotel
            </span>
          )}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Location */}
          <div className="flex items-center text-xs font-medium text-[#6B7471] mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 mr-1 flex-shrink-0" />
            <span className="truncate">{hotel.location || hotel.destination}</span>
          </div>

          {/* Hotel Name */}
          <h3 className="text-base font-bold text-[#17201E] group-hover:text-emerald-700 transition-colors line-clamp-1 mb-2">
            <Link to={`/hotels/${hotel._id}`}>
              {hotel.name}
            </Link>
          </h3>

          {/* Amenities Mini Tags */}
          <div className="flex items-center space-x-2 text-xs text-[#6B7471] mb-4">
            {hotel.amenities?.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="px-2 py-0.5 rounded-md bg-[#F1F5F3] text-[11px] font-medium text-[#465350] truncate"
              >
                {amenity}
              </span>
            ))}
            {hotel.amenities?.length > 3 && (
              <span className="text-[11px] text-gray-400 font-medium">
                +{hotel.amenities.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-xs text-[#6B7471] block">Starting from</span>
            <div className="flex items-baseline space-x-1">
              <span className="text-lg font-extrabold text-[#17201E]">
                ₹{hotel.price?.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#6B7471]">/ night</span>
            </div>
          </div>

          <Link
            to={`/hotels/${hotel._id}`}
            className="px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white text-xs font-bold transition-all duration-200"
          >
            View Details
          </Link>
        </div>

      </div>

    </div>
  );
};

export default HotelCard;
