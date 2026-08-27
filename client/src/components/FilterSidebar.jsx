import React from 'react';
import { X, SlidersHorizontal, RotateCcw, Star, MapPin } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const FilterSidebar = ({
  filters,
  setFilters,
  onApply,
  onClear,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const stateOptions = [
    { label: 'All Regions', value: '' },
    { label: 'Goa', value: 'Goa' },
    { label: 'Himachal Pradesh', value: 'Himachal Pradesh' },
    { label: 'Jammu & Kashmir', value: 'Jammu & Kashmir' },
    { label: 'Kerala', value: 'Kerala' },
    { label: 'Rajasthan', value: 'Rajasthan' },
    { label: 'Ladakh', value: 'Ladakh' },
    { label: 'Punjab', value: 'Punjab' },
    { label: 'Andaman & Nicobar', value: 'Andaman & Nicobar Islands' },
    { label: 'Uttarakhand', value: 'Uttarakhand' },
    { label: 'Tamil Nadu', value: 'Tamil Nadu' },
  ];

  const propertyTypeOptions = ['Hotel', 'Resort', 'Homestay', 'Villa', 'Cottage'];

  const amenityOptions = [
    'Free Wi-Fi',
    'Parking',
    'Swimming Pool',
    'Breakfast Included',
    'Air Conditioning',
    'Spa',
    'Restaurant',
    'Mountain View',
    'Beachfront',
    'Pet Friendly',
  ];

  const starOptions = [5, 4, 3, 2, 1];

  const handleStarToggle = (star) => {
    const current = filters.starRating ? filters.starRating.split(',').map(Number) : [];
    let updated;
    if (current.includes(star)) {
      updated = current.filter((s) => s !== star);
    } else {
      updated = [...current, star];
    }
    setFilters({ ...filters, starRating: updated.join(',') });
  };

  const handleAmenityToggle = (amenity) => {
    const current = filters.amenities ? filters.amenities.split(',').map((a) => a.trim()) : [];
    let updated;
    if (current.includes(amenity)) {
      updated = current.filter((a) => a !== amenity);
    } else {
      updated = [...current, amenity];
    }
    setFilters({ ...filters, amenities: updated.join(',') });
  };

  const handlePropertyTypeToggle = (type) => {
    const current = filters.propertyType ? filters.propertyType.split(',').map((t) => t.trim()) : [];
    let updated;
    if (current.includes(type)) {
      updated = current.filter((t) => t !== type);
    } else {
      updated = [...current, type];
    }
    setFilters({ ...filters, propertyType: updated.join(',') });
  };

  const activeStarList = filters.starRating ? filters.starRating.split(',').map(Number) : [];
  const activeAmenityList = filters.amenities ? filters.amenities.split(',').map((a) => a.trim()) : [];
  const activePropertyTypeList = filters.propertyType ? filters.propertyType.split(',').map((t) => t.trim()) : [];

  const filterContent = (
    <div className="space-y-5">
      {/* Header with Title & Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-borderLight">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-600" />
          <h3 className="text-base font-bold text-content-primary">Filter Stays</h3>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center space-x-1"
        >
          <RotateCcw className="w-3 h-3 mr-1" />
          <span>Reset</span>
        </button>
      </div>

      {/* 1. Location / Region Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-content-secondary uppercase tracking-wider flex items-center">
          <MapPin className="w-3.5 h-3.5 mr-1 text-brand-600" /> Region / State
        </label>
        <div className="grid grid-cols-1 gap-1 max-h-48 overflow-y-auto pr-1">
          {stateOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilters({ ...filters, state: opt.value })}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                (filters.state || '') === opt.value
                  ? 'bg-brand-50 text-brand-700 font-bold border border-brand-200'
                  : 'text-content-primary hover:bg-surface border border-transparent'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Price Range Slider */}
      <div className="space-y-2.5 pt-2 border-t border-borderLight">
        <div className="flex justify-between items-center text-xs font-semibold text-content-secondary">
          <span className="uppercase tracking-wider">Max Price / Night</span>
          <span className="text-sm font-bold text-brand-600">
            {formatCurrency(filters.maxPrice || 25000)}
          </span>
        </div>
        <input
          type="range"
          min="1000"
          max="25000"
          step="500"
          value={filters.maxPrice || 25000}
          onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
        />
        <div className="flex justify-between text-[11px] text-content-muted">
          <span>₹1,000</span>
          <span>₹25,000+</span>
        </div>
      </div>

      {/* 3. Property Type Filter */}
      <div className="space-y-2 pt-2 border-t border-borderLight">
        <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block">
          Property Type
        </label>
        <div className="flex flex-wrap gap-1.5">
          {propertyTypeOptions.map((type) => {
            const isSelected = activePropertyTypeList.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => handlePropertyTypeToggle(type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-brand-600 text-white font-semibold shadow-sm'
                    : 'bg-surface hover:bg-brand-50 text-content-primary border border-borderLight'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Star Rating */}
      <div className="space-y-2 pt-2 border-t border-borderLight">
        <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block">
          Star Rating
        </label>
        <div className="space-y-1">
          {starOptions.map((star) => {
            const isChecked = activeStarList.includes(star);
            return (
              <label
                key={star}
                className="flex items-center justify-between p-1.5 rounded-lg hover:bg-surface cursor-pointer text-xs sm:text-sm"
              >
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleStarToggle(star)}
                    className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 accent-brand-600"
                  />
                  <span className="font-medium text-content-primary">
                    {star} {star === 1 ? 'Star' : 'Stars'}
                  </span>
                </div>
                <div className="flex items-center text-ratingGold">
                  {[...Array(star)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-ratingGold" />
                  ))}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Amenities Checkboxes */}
      <div className="space-y-2 pt-2 border-t border-borderLight">
        <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block">
          Amenities
        </label>
        <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
          {amenityOptions.map((amenity) => {
            const isChecked = activeAmenityList.includes(amenity);
            return (
              <label
                key={amenity}
                className="flex items-center space-x-2.5 p-1.5 rounded-lg hover:bg-surface cursor-pointer text-xs sm:text-sm text-content-primary"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleAmenityToggle(amenity)}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 accent-brand-600"
                />
                <span className="font-medium">{amenity}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Apply Button */}
      <div className="pt-3 border-t border-borderLight">
        <button
          type="button"
          onClick={() => {
            onApply();
            if (setIsMobileOpen) setIsMobileOpen(false);
          }}
          className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-xl shadow-sm transition-all"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block bg-white rounded-2xl p-5 border border-borderLight shadow-subtle sticky top-24">
        {filterContent}
      </div>

      {/* Mobile Drawer Bottom Sheet */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto p-6 shadow-modal">
            <div className="flex justify-between items-center pb-4 mb-2 border-b border-borderLight">
              <h3 className="text-lg font-bold text-content-primary">Filter Stays</h3>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 rounded-full hover:bg-surface text-content-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}
    </>
  );
};

export default FilterSidebar;
