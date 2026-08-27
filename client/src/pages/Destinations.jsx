import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Compass, MapPin, Sparkles, Home as HomeIcon, ChevronRight } from 'lucide-react';
import api from '../api/axios';
import DestinationCard from '../components/DestinationCard';
import TravelListModal from '../components/TravelListModal';
import EmptyState from '../components/EmptyState';

const Destinations = () => {
  const [searchParams] = useSearchParams();
  const [destinations, setDestinations] = useState([]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        const res = await api.get('/destinations');
        setDestinations(res.data.data || []);
      } catch (err) {
        console.error('Failed to load destinations:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const regions = ['All Regions', 'North India', 'West India', 'South India', 'East & Northeast India'];

  const filteredDestinations = destinations.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.state && d.state.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (d.country && d.country.toLowerCase().includes(searchTerm.toLowerCase())) ||
      d.description?.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedRegion !== 'All Regions') {
      return d.region === selectedRegion;
    }
    return true;
  });

  return (
    <div className="space-y-10 pb-20">
      {/* 1. HERO HEADER WITH HIGH CONTRAST & AUTHENTIC SCENERY */}
      <section className="relative min-h-[360px] sm:min-h-[420px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-stone-950 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4 text-white py-10">
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">Destinations</span>
          </nav>

          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-stone-950/60 backdrop-blur-md text-brand-gold uppercase tracking-wider inline-block border border-white/20">
            Pan-India Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FDFBF7] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            Explore Incredible India
          </h1>
          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto leading-relaxed drop-shadow">
            From the Himalayan peaks of Himachal and Kashmir to the beaches of Goa and royal palaces of Rajasthan.
          </p>

          {/* Search Box */}
          <div className="pt-2 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-content-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Manali, Goa, Jaipur, Kerala, Shimla..."
                className="w-full bg-white text-content-primary pl-11 pr-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold shadow-elevated focus:outline-none focus:ring-2 focus:ring-brand-gold"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. REGION FILTER TABS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedRegion === region
                  ? 'bg-stone-900 text-white shadow-sm font-bold'
                  : 'bg-white text-content-secondary hover:text-content-primary hover:bg-stone-100 border border-stone-200 shadow-2xs'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* 3. DESTINATIONS GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-extrabold text-content-primary">
            {selectedRegion === 'All Regions' ? 'All Indian Destinations' : selectedRegion} ({filteredDestinations.length})
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-surface rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filteredDestinations.length === 0 ? (
          <EmptyState
            icon={Compass}
            title="No destinations found"
            description="Try searching for another destination name or selecting another region."
            actionText="Clear Search"
            onActionClick={() => {
              setSearchTerm('');
              setSelectedRegion('All Regions');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredDestinations.map((dest) => (
              <DestinationCard key={dest._id} destination={dest} />
            ))}
          </div>
        )}
      </div>

      <TravelListModal />
    </div>
  );
};

export default Destinations;
