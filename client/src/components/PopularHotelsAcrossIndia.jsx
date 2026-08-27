import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, ArrowRight, Bookmark } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useTravelList } from '../context/TravelListContext';
import { formatCurrency } from '../utils/formatters';

const PopularHotelsAcrossIndia = ({ hotels = [] }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openTravelListModal } = useTravelList();
  const [selectedType, setSelectedType] = useState('All Types');

  const types = [
    'All Types',
    'Luxury & Palaces',
    'Mountain Stays',
    'Beach & Backwaters',
    'Heritage & Boutique',
    'Budget Friendly',
  ];

  const filteredHotels = hotels.filter((hotel) => {
    if (selectedType === 'All Types') return true;
    return hotel.propertyType === selectedType;
  });

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Handpicked Stays
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
            Popular Hotels Across India
          </h2>
          <p className="text-xs sm:text-sm text-content-secondary mt-1">
            From regal heritage palaces and misty Himalayan retreats to tranquil backwater villas and smart city hotels.
          </p>
        </div>

        <Link
          to="/hotels"
          className="text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center self-start md:self-auto"
        >
          <span>View All Stays</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>

      {/* Property Category Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {types.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedType === type
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-content-secondary hover:text-content-primary hover:bg-surface border border-borderLight'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Grid of Hotel Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredHotels.map((hotel) => {
          const isSaved = isInWishlist(hotel._id);
          const mainImage =
            hotel.images && hotel.images.length > 0
              ? hotel.images[0]
              : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';

          return (
            <div
              key={hotel._id}
              className="group bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full"
            >
              {/* Hotel Image with Wishlist Toggle & Badges */}
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <img
                  src={mainImage}
                  alt={hotel.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Badges on Top Left */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                  {hotel.badges && hotel.badges.length > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-sm text-white">
                      {hotel.badges[0]}
                    </span>
                  )}
                </div>

                {/* Action Buttons Top Right (Wishlist + Save to List) */}
                <div className="absolute top-3 right-3 flex items-center space-x-1.5 z-20">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      openTravelListModal({ ...hotel, type: 'hotel' });
                    }}
                    title="Save to Travel List"
                    className="p-2 rounded-full bg-black/35 hover:bg-white text-white hover:text-brand-600 backdrop-blur-md transition-all duration-200"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWishlist(hotel);
                    }}
                    title="Wishlist"
                    className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
                      isSaved
                        ? 'bg-white text-dangerRed shadow-md scale-105'
                        : 'bg-black/35 hover:bg-white text-white hover:text-dangerRed'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-all duration-200 ${
                        isSaved ? 'fill-dangerRed stroke-dangerRed' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Rating Badge on Bottom Right */}
                <div className="absolute bottom-3 right-3 z-10">
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-600 text-white flex items-center shadow-sm backdrop-blur-sm">
                    <Star className="w-3 h-3 fill-white text-white mr-1" />
                    <span>{hotel.rating ? Number(hotel.rating).toFixed(1) : '4.8'}</span>
                  </span>
                </div>
              </div>

              {/* Hotel Details Content */}
              <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3">
                <div className="space-y-1.5">
                  {/* City + State Location */}
                  <div className="flex items-center space-x-1 text-xs text-content-secondary">
                    <MapPin className="w-3.5 h-3.5 text-brand-600 flex-shrink-0" />
                    <span className="truncate font-medium">
                      {hotel.city ? `${hotel.city}, ${hotel.state}` : hotel.location}
                    </span>
                  </div>

                  {/* Hotel Name */}
                  <Link to={`/hotels/${hotel._id}`}>
                    <h3 className="text-base font-bold text-content-primary group-hover:text-brand-600 transition-colors line-clamp-1">
                      {hotel.name}
                    </h3>
                  </Link>

                  {/* Short Description */}
                  <p className="text-xs text-content-secondary line-clamp-2 leading-relaxed">
                    {hotel.description}
                  </p>

                  {/* Star Rating Stars */}
                  <div className="flex items-center space-x-1 pt-1">
                    <div className="flex items-center text-ratingGold">
                      {[...Array(hotel.starRating || 4)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-ratingGold" />
                      ))}
                    </div>
                    <span className="text-[11px] text-content-muted">
                      ({hotel.reviewCount || 100} reviews)
                    </span>
                  </div>
                </div>

                {/* Bottom Row: Price & View Details */}
                <div className="pt-3 border-t border-borderLight flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-content-muted block leading-none">
                      Price / Night
                    </span>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-base sm:text-lg font-extrabold text-brand-600">
                        {formatCurrency(hotel.price)}
                      </span>
                      <span className="text-[11px] text-content-secondary font-normal">/ night</span>
                    </div>
                  </div>

                  <Link
                    to={`/hotels/${hotel._id}`}
                    className="px-3.5 py-1.5 text-xs font-semibold text-brand-600 hover:text-white bg-brand-50 hover:bg-brand-600 rounded-xl transition-all duration-200 shadow-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PopularHotelsAcrossIndia;
