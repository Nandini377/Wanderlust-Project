import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, ChevronRight, Home as HomeIcon, Search, MapPin, Building, RotateCw } from 'lucide-react';
import api from '../api/axios';
import HotelCard from '../components/HotelCard';
import FilterSidebar from '../components/FilterSidebar';
import TravelListModal from '../components/TravelListModal';
import { HotelCardSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

const Hotels = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [destinationsList, setDestinationsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter state synchronized with search params
  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    destination: searchParams.get('destination') || '',
    state: searchParams.get('state') || '',
    propertyType: searchParams.get('propertyType') || '',
    maxPrice: searchParams.get('maxPrice') || 25000,
    starRating: searchParams.get('starRating') || '',
    amenities: searchParams.get('amenities') || '',
    sort: searchParams.get('sort') || 'recommended',
    page: searchParams.get('page') || 1,
  });

  // Load list of destinations for dropdown filter
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await api.get('/destinations');
        setDestinationsList(res.data.data || []);
      } catch (err) {
        console.error('Failed to load destinations:', err.message);
      }
    };
    fetchDestinations();
  }, []);

  // Fetch hotels when filters change
  const fetchHotels = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (filters.q) params.set('q', filters.q);
      if (filters.destination) params.set('destination', filters.destination);
      if (filters.state) params.set('state', filters.state);
      if (filters.propertyType) params.set('propertyType', filters.propertyType);
      if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
      if (filters.starRating) params.set('starRating', filters.starRating);
      if (filters.amenities) params.set('amenities', filters.amenities);
      if (filters.sort) params.set('sort', filters.sort);
      params.set('page', filters.page || 1);
      params.set('limit', 24);

      const res = await api.get(`/hotels?${params.toString()}`);
      setHotels(res.data.data || []);
      setTotal(res.data.total || 0);
      setCurrentPage(res.data.currentPage || 1);
      setTotalPages(res.data.totalPages || 1);

      // Update URL
      setSearchParams(params, { replace: true });
    } catch (err) {
      console.error('Failed to load hotels:', err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, setSearchParams]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const handleClearFilters = () => {
    const defaultFilters = {
      q: '',
      destination: '',
      state: '',
      propertyType: '',
      maxPrice: 25000,
      starRating: '',
      amenities: '',
      sort: 'recommended',
      page: 1,
    };
    setFilters(defaultFilters);
  };

  const handleSortChange = (newSort) => {
    setFilters((prev) => ({ ...prev, sort: newSort, page: 1 }));
  };

  return (
    <div className="min-h-screen space-y-8 pb-20">
      {/* 1. DISTINCT HOTELS HERO BANNER WITH AUTHENTIC INDIAN LUXURY RESORT PHOTOGRAPHY */}
      <section className="relative min-h-[360px] sm:min-h-[420px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-stone-950">
        {/* High-Resolution Authentic Indian Luxury Resort & Lake Palace Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />

        {/* Elegant Dark & Soft Ambient Contrast Vignette */}
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4 text-white py-10">
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">Hotels & Stays</span>
            {filters.destination && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                <span className="text-[#FDFBF7] font-bold">{filters.destination}</span>
              </>
            )}
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FDFBF7] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            Find Your Perfect Indian Stay
          </h1>
          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto leading-relaxed drop-shadow">
            Discover handpicked luxury palaces, serene mountain resorts, beach villas, and cozy boutique stays across India.
          </p>

          {/* Quick Search Input Bar in Hero */}
          <div className="pt-2 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-content-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.q}
                onChange={(e) => setFilters({ ...filters, q: e.target.value, page: 1 })}
                placeholder="Search by hotel name, city, or state..."
                className="w-full bg-white text-content-primary pl-11 pr-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold shadow-elevated focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN HOTEL EXPLORER CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/95 rounded-3xl p-5 sm:p-8 border border-borderLight shadow-elevated space-y-6">
          {/* Two Column Layout: Sidebar + Hotel Results */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            {/* Left Filter Sidebar */}
            <div className="lg:col-span-1">
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                onApply={fetchHotels}
                onClear={handleClearFilters}
                isMobileOpen={isMobileFilterOpen}
                setIsMobileOpen={setIsMobileFilterOpen}
                destinationsList={destinationsList}
              />
            </div>

            {/* Right Content Area */}
            <div className="lg:col-span-3 space-y-6">
              {/* Top Results & Sorting Toolbar */}
              <div className="bg-surface p-4 rounded-2xl border border-borderLight shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  {/* Mobile Filter Trigger Button */}
                  <button
                    type="button"
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden inline-flex items-center space-x-2 px-3.5 py-2 bg-stone-100 text-stone-900 text-xs font-bold rounded-xl border border-stone-200"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
                    <span>Filters</span>
                  </button>

                  <span className="text-sm font-extrabold text-content-primary">
                    {loading ? 'Searching stays...' : `${total} Stays Available`}
                  </span>

                  <button
                    type="button"
                    onClick={() => fetchHotels()}
                    disabled={loading}
                    className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold transition-all border border-stone-200 cursor-pointer disabled:opacity-50"
                    title="Shuffle stays to view a different selection"
                  >
                    <RotateCw className={`w-3.5 h-3.5 text-brand-gold ${loading ? 'animate-spin' : ''}`} />
                    <span className="hidden sm:inline">Shuffle</span>
                  </button>
                </div>

                {/* Sorting Dropdown */}
                <div className="flex items-center space-x-2 self-end sm:self-auto">
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider whitespace-nowrap">
                    Sort by:
                  </label>
                  <select
                    value={filters.sort}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="bg-white text-xs sm:text-sm font-bold text-content-primary p-2 px-3 rounded-xl border border-borderLight focus:border-brand-gold focus:outline-none cursor-pointer shadow-2xs"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Highest Rated</option>
                    <option value="reviews-desc">Most Reviewed</option>
                  </select>
                </div>
              </div>

              {/* Hotels Grid */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <HotelCardSkeleton key={i} />
                  ))}
                </div>
              ) : hotels.length === 0 ? (
                <EmptyState
                  title="No hotels match your filters"
                  description="Try adjusting your price range, selected region, or clearing filters to see more available stays."
                  actionText="Clear All Filters"
                  onActionClick={handleClearFilters}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotels.map((hotel) => (
                    <HotelCard key={hotel._id} hotel={hotel} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pt-6 flex items-center justify-center space-x-2">
                  {[...Array(totalPages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setFilters((prev) => ({ ...prev, page: pageNum }))}
                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                          currentPage === pageNum
                            ? 'bg-brand-600 text-white shadow-sm'
                            : 'bg-white text-content-primary hover:bg-surface border border-borderLight'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <TravelListModal />
    </div>
  );
};

export default Hotels;
