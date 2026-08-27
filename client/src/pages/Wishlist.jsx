import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight, Home as HomeIcon, ChevronRight, Sparkles } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import HotelCard from '../components/HotelCard';
import TravelListModal from '../components/TravelListModal';
import EmptyState from '../components/EmptyState';

const Wishlist = () => {
  const { wishlist, wishlistCount, clearAllWishlist } = useWishlist();

  return (
    <div className="space-y-10 pb-24">
      {/* 1. CINEMATIC HERO BANNER (Misty Cedar Mountain Retreat Background) */}
      <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-stone-950">
        {/* Thematic Mountain Hideaway Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />

        {/* Ambient Dark & Contrast Overlays */}
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4 text-white py-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">Wishlist</span>
          </nav>

          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-stone-950/60 backdrop-blur-md text-brand-gold text-xs font-bold uppercase tracking-widest border border-white/15 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Saved Properties</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FDFBF7] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            My Travel Wishlist
          </h1>

          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto leading-relaxed drop-shadow">
            Your handpicked collection of royal heritage suites, mountain chalets, and private coastal villas across India.
          </p>
        </div>
      </section>

      {/* 2. WISHLIST LISTINGS CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-borderLight">
            <div className="flex items-center space-x-2.5">
              <Heart className="w-5 h-5 text-brand-gold fill-brand-gold" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-content-primary">
                Saved Stays ({wishlistCount})
              </h2>
            </div>

            {wishlistCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Remove all saved properties from your wishlist?')) {
                    clearAllWishlist();
                  }
                }}
                className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold text-dangerRed hover:bg-rose-50 border border-rose-200 rounded-xl transition-colors self-start sm:self-auto cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {/* Stays Grid */}
          {wishlistCount === 0 ? (
            <EmptyState
              icon={Heart}
              title="Your wishlist is empty."
              description="Save authentic hotels and heritage resorts you love by clicking the heart icon on any stay card to easily book them whenever you're ready."
              actionText="Browse Handpicked Stays"
              actionLink="/hotels"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlist.map((item) => {
                const hotel = item.hotel || item;
                if (!hotel || !hotel._id) return null;
                return <HotelCard key={hotel._id} hotel={hotel} />;
              })}
            </div>
          )}
        </div>
      </div>

      <TravelListModal />
    </div>
  );
};

export default Wishlist;
