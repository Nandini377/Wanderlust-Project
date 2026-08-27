import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Users, MapPin, Building, Sparkles, Compass } from 'lucide-react';

const SearchBar = ({ initialDestination = '', initialCheckIn = '', initialCheckOut = '', initialGuests = 2, className = '' }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('hotels'); // 'hotels' | 'destinations' | 'experiences'
  const [destination, setDestination] = useState(initialDestination);
  
  // Compute default dates (tomorrow and 4 days later)
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(initialCheckIn || tomorrow);
  const [checkOut, setCheckOut] = useState(initialCheckOut || nextWeek);
  const [guests, setGuests] = useState(initialGuests);

  const handleSearch = (e) => {
    e.preventDefault();
    if (activeTab === 'destinations') {
      navigate(`/destinations${destination ? `?search=${encodeURIComponent(destination)}` : ''}`);
    } else {
      const params = new URLSearchParams();
      if (destination.trim()) params.append('search', destination.trim());
      if (checkIn) params.append('checkIn', checkIn);
      if (checkOut) params.append('checkOut', checkOut);
      if (guests) params.append('guests', guests);
      
      navigate(`/hotels?${params.toString()}`);
    }
  };

  const popularSuggestions = ['Bali', 'Santorini', 'Swiss Alps', 'Maldives', 'Paris', 'Dubai'];

  return (
    <div className={`w-full max-w-5xl mx-auto bg-white rounded-2xl md:rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-[#E5E9E7] p-3 sm:p-5 transition-all ${className}`}>
      
      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-gray-100 pb-3 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('hotels')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'hotels'
              ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
              : 'text-[#6B7471] hover:text-[#17201E] hover:bg-gray-100'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Hotels & Stays</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('destinations')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'destinations'
              ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
              : 'text-[#6B7471] hover:text-[#17201E] hover:bg-gray-100'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Destinations</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('experiences')}
          className={`hidden sm:flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'experiences'
              ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
              : 'text-[#6B7471] hover:text-[#17201E] hover:bg-gray-100'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Experiences</span>
        </button>
      </div>

      {/* Search Input Fields */}
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
        
        {/* Where to */}
        <div className="md:col-span-4 flex items-center bg-[#F8FAF9] hover:bg-emerald-50/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/20 focus-within:border-emerald-600 border border-[#E5E9E7] rounded-xl px-3.5 py-2.5 transition-all">
          <MapPin className="w-5 h-5 text-emerald-600 mr-2.5 flex-shrink-0" />
          <div className="flex-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6B7471]">
              Where to?
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Enter destination or hotel name"
              className="w-full bg-transparent text-sm font-semibold text-[#17201E] placeholder:text-gray-400 placeholder:font-normal focus:outline-none"
            />
          </div>
        </div>

        {/* Check-in */}
        <div className="md:col-span-2.5 flex items-center bg-[#F8FAF9] hover:bg-emerald-50/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/20 focus-within:border-emerald-600 border border-[#E5E9E7] rounded-xl px-3.5 py-2.5 transition-all">
          <Calendar className="w-4 h-4 text-emerald-600 mr-2.5 flex-shrink-0" />
          <div className="flex-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6B7471]">
              Check-in
            </label>
            <input
              type="date"
              value={checkIn}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#17201E] focus:outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Check-out */}
        <div className="md:col-span-2.5 flex items-center bg-[#F8FAF9] hover:bg-emerald-50/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/20 focus-within:border-emerald-600 border border-[#E5E9E7] rounded-xl px-3.5 py-2.5 transition-all">
          <Calendar className="w-4 h-4 text-emerald-600 mr-2.5 flex-shrink-0" />
          <div className="flex-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6B7471]">
              Check-out
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn || new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#17201E] focus:outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="md:col-span-3 flex items-center bg-[#F8FAF9] hover:bg-emerald-50/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/20 focus-within:border-emerald-600 border border-[#E5E9E7] rounded-xl px-3.5 py-2.5 transition-all">
          <Users className="w-4 h-4 text-emerald-600 mr-2.5 flex-shrink-0" />
          <div className="flex-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6B7471]">
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#17201E] focus:outline-none cursor-pointer"
            >
              <option value={1}>1 Guest, 1 Room</option>
              <option value={2}>2 Guests, 1 Room</option>
              <option value={3}>3 Guests, 1 Room</option>
              <option value={4}>4 Guests, 2 Rooms</option>
              <option value={5}>5+ Guests, Family Suite</option>
            </select>
          </div>
        </div>

        {/* Search Submit Button */}
        <div className="md:col-span-12 flex flex-col sm:flex-row items-center justify-between pt-2 gap-3">
          {/* Quick Suggestions tags */}
          <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#6B7471]">
            <span className="font-medium">Popular:</span>
            {popularSuggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDestination(item)}
                className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-emerald-100 hover:text-emerald-800 text-gray-700 text-xs font-medium transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold rounded-xl shadow-md shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Search Stays</span>
          </button>
        </div>

      </form>
    </div>
  );
};

export default SearchBar;
