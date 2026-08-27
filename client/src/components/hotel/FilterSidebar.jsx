import React from 'react';
import { SlidersHorizontal, RotateCcw, Star, Check } from 'lucide-react';

const AMENITIES_LIST = [
  'Free Wi-Fi',
  'Swimming Pool',
  'Breakfast Included',
  'Air Conditioning',
  'Beachfront',
  'Spa',
  'Restaurant',
  'Gym',
  'Bar',
  'Room Service',
  'Parking',
];

const FilterSidebar = ({
  filters,
  onFilterChange,
  onClearFilters,
  destinations = [],
  totalFound = 0,
  onCloseMobile,
}) => {
  const handlePriceChange = (e) => {
    onFilterChange({ ...filters, maxPrice: Number(e.target.value) });
  };

  const handleStarToggle = (star) => {
    const currentStars = filters.starRating || [];
    const updated = currentStars.includes(star)
      ? currentStars.filter((s) => s !== star)
      : [...currentStars, star];
    onFilterChange({ ...filters, starRating: updated });
  };

  const handleAmenityToggle = (amenity) => {
    const currentAmenities = filters.amenities || [];
    const updated = currentAmenities.includes(amenity)
      ? currentAmenities.filter((a) => a !== amenity)
      : [...currentAmenities, amenity];
    onFilterChange({ ...filters, amenities: updated });
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E9E7] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          <h3 className="font-bold text-base text-[#17201E]">Filters</h3>
        </div>
        <button
          onClick={onClearFilters}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Destination Selector */}
      {destinations.length > 0 && (
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
            Destination
          </label>
          <select
            value={filters.destination || ''}
            onChange={(e) => onFilterChange({ ...filters, destination: e.target.value })}
            className="w-full px-3 py-2 bg-[#F8FAF9] border border-[#E5E9E7] rounded-xl text-xs font-semibold text-[#17201E] focus:outline-none focus:border-emerald-600 cursor-pointer"
          >
            <option value="">All Destinations</option>
            {destinations.map((dest) => (
              <option key={dest._id || dest.name} value={dest.name}>
                {dest.name} ({dest.country})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Price Range Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
            Max Price / Night
          </label>
          <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            ₹{(filters.maxPrice || 30000).toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={3000}
          max={30000}
          step={500}
          value={filters.maxPrice || 30000}
          onChange={handlePriceChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
        />
        <div className="flex justify-between text-[11px] text-[#6B7471] font-medium">
          <span>₹3,000</span>
          <span>₹15,000</span>
          <span>₹30,000+</span>
        </div>
      </div>

      {/* Star Rating */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
          Hotel Star Rating
        </label>
        <div className="space-y-1.5">
          {[5, 4, 3].map((star) => {
            const isChecked = filters.starRating?.includes(star);
            return (
              <label
                key={star}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={isChecked || false}
                    onChange={() => handleStarToggle(star)}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300 accent-emerald-600"
                  />
                  <div className="flex items-center text-wander-gold">
                    {Array.from({ length: star }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-wander-gold" />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-[#6B7471]">{star} Stars</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Guest Rating Score */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
          Guest Review Rating
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: '4.8+', val: 4.8 },
            { label: '4.5+', val: 4.5 },
            { label: 'Any', val: '' },
          ].map((item) => {
            const isSelected = filters.rating === item.val || (!filters.rating && item.val === '');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onFilterChange({ ...filters, rating: item.val })}
                className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-[#17201E] border-gray-200 hover:border-emerald-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Amenities Checkboxes */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
          Popular Amenities
        </label>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {AMENITIES_LIST.map((amenity) => {
            const isChecked = filters.amenities?.includes(amenity);
            return (
              <label
                key={amenity}
                className="flex items-center space-x-2.5 p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors text-xs font-medium text-[#17201E]"
              >
                <input
                  type="checkbox"
                  checked={isChecked || false}
                  onChange={() => handleAmenityToggle(amenity)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300 accent-emerald-600"
                />
                <span className="truncate">{amenity}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Mobile Close / Apply Button */}
      {onCloseMobile && (
        <div className="pt-2 md:hidden">
          <button
            type="button"
            onClick={onCloseMobile}
            className="w-full btn-primary"
          >
            Show {totalFound} Results
          </button>
        </div>
      )}

    </div>
  );
};

export default FilterSidebar;
