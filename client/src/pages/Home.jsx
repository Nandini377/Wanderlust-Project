import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Clock, ArrowRight, Award, RotateCw } from 'lucide-react';
import api from '../api/axios';
import SearchBar from '../components/SearchBar';
import ExploreIndiaPlaces from '../components/ExploreIndiaPlaces';
import HotelCard from '../components/HotelCard';
import TravelListModal from '../components/TravelListModal';

const Home = () => {
  const [destinations, setDestinations] = useState([]);
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shuffling, setShuffling] = useState(false);

  const fetchFeaturedHotels = async () => {
    try {
      setShuffling(true);
      const res = await api.get('/hotels/featured');
      setFeaturedHotels((res.data.data || []).slice(0, 10));
    } catch (err) {
      console.error('Failed to load featured hotels:', err.message);
    } finally {
      setShuffling(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [destRes, hotelsRes] = await Promise.all([
          api.get('/destinations'),
          api.get('/hotels/featured'),
        ]);
        setDestinations(destRes.data.data || []);
        setFeaturedHotels((hotelsRes.data.data || []).slice(0, 10));
      } catch (err) {
        console.error('Failed to load homepage data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-12 sm:space-y-16 pb-24">
      {/* 1. CINEMATIC MAJESTIC INDIAN FORT HERO SECTION */}
      <section className="relative min-h-[520px] sm:min-h-[580px] flex flex-col justify-center items-center py-16 sm:py-24 px-4 sm:px-6 lg:px-8 shadow-xl">
        {/* Isolated Background & Video Layer with overflow-hidden */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          {/* Majestic Indian Fort Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2560&q=90')`,
            }}
          />

          {/* Optional Local Video Layer */}
          <video
            className="hero-video absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000"
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={(e) => (e.currentTarget.style.opacity = '1')}
          >
            <source src="/videos/fort.mp4" type="video/mp4" />
          </video>

          {/* Ambient Dark & Golden Twilight Overlays */}
          <div className="hero-overlay absolute inset-0 bg-stone-950/40 backdrop-blur-[0.5px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/40" />
        </div>

        {/* Hero Content (Tagline + Search Bar) */}
        <div className="hero-content relative z-[2] max-w-5xl mx-auto w-full text-left mb-6 sm:mb-7 px-1 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-stone-950/70 backdrop-blur-md text-brand-gold text-xs font-bold uppercase tracking-widest border border-white/15 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Curated Heritage Stays & Discovery Across India</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#FDFBF7] tracking-tight leading-tight drop-shadow-[0_3px_18px_rgba(0,0,0,0.95)]">
            Find your stay. Make it <span className="font-serif italic text-brand-gold font-normal">unforgettable</span>.
          </h1>
        </div>

        {/* Centered Floating Search Bar with high z-index */}
        <div className="relative z-30 max-w-5xl mx-auto w-full">
          <SearchBar />
        </div>
      </section>

      {/* Main content wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* 2. EXPLORE POPULAR PLACES IN INDIA */}
        <ExploreIndiaPlaces destinations={destinations} />

        {/* 3. HANDPICKED LUXURY & HERITAGE STAYS */}
        {featuredHotels.length > 0 && (
          <section className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-borderLight">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                  Handpicked Stays
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight mt-0.5">
                  Featured Luxury & Heritage Hotels
                </h2>
                <p className="text-xs sm:text-sm text-content-secondary mt-1">
                  Discover 10 handpicked royal palaces, serene hillside chalets, and private coastal villas across India.
                </p>
              </div>

              <div className="flex items-center space-x-3 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={fetchFeaturedHotels}
                  disabled={shuffling}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold transition-all border border-stone-200 cursor-pointer disabled:opacity-50"
                  title="Shuffle the 10 featured hotels"
                >
                  <RotateCw className={`w-3.5 h-3.5 text-brand-gold ${shuffling ? 'animate-spin' : ''}`} />
                  <span>Shuffle Stays</span>
                </button>

                <Link
                  to="/hotels"
                  className="inline-flex items-center text-xs sm:text-sm font-bold text-stone-900 hover:text-brand-gold transition-colors"
                >
                  <span>Browse all properties</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 text-brand-gold" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {featuredHotels.slice(0, 10).map((hotel) => (
                <HotelCard key={hotel._id} hotel={hotel} />
              ))}
            </div>
          </section>
        )}

        {/* 4. WHY DISCERNING TRAVELERS CHOOSE WANDERLUST */}
        <section className="bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-borderLight shadow-elevated space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              The WanderLust Standard
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
              Designed for Authentic Indian Travel
            </h2>
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
              We focus on quality, transparency, and personal discovery to ensure every stay feels truly memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-content-primary">
                Verified Heritage & Boutique Stays
              </h3>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                From authentic Rajput fort suites to peaceful tea garden chalets, every property is curated for authentic local charm and modern comfort.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-content-primary">
                Honest & Transparent Pricing
              </h3>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                Zero surprise resort charges, hidden markup fees, or payment processing shock. What you see is exactly what you pay for your stay.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-content-primary">
                24/7 Dedicated Indian Concierge
              </h3>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                Direct on-ground assistance and local booking support to help you navigate changes, early check-ins, or regional transportation.
              </p>
            </div>
          </div>
        </section>
      </div>

      <TravelListModal />
    </div>
  );
};

export default Home;
