import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, MapPin, Home as HomeIcon, ChevronRight, Sparkles, Award, ShieldCheck, Heart } from 'lucide-react';

const About = () => {
  const travelImages = [
    {
      title: 'Himalayan Retreats',
      location: 'Manali, Himachal Pradesh',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Royal Heritage Palaces',
      location: 'Udaipur, Rajasthan',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Coastal Beach Villas',
      location: 'Goa Coastline',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Cedar Forest Stays',
      location: 'Shimla, Himachal Pradesh',
      image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  return (
    <div className="space-y-10 pb-24">
      {/* 1. CINEMATIC ABOUT US HERO BANNER (Rajasthan Rajput Heritage Architecture Background) */}
      <section className="relative min-h-[360px] sm:min-h-[420px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-stone-950">
        {/* Authentic Rajput Palace Archways & Courtyards Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />

        {/* Ambient Contrast Overlays */}
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4 text-white py-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">About Us</span>
          </nav>

          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-stone-950/60 backdrop-blur-md text-brand-gold text-xs font-bold uppercase tracking-widest border border-white/15 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Curated Indian Hospitality</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FDFBF7] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            About WanderLust
          </h1>

          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto leading-relaxed drop-shadow">
            Connecting travelers to verified heritage palaces, peaceful mountain chalets, and authentic cultural hospitality across India.
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTENT WRAPPER */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Core Story Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-borderLight shadow-elevated text-center max-w-4xl mx-auto space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-brand-gold-light text-brand-gold flex items-center justify-center mx-auto shadow-sm">
            <Compass className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold block">
              Our Vision
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-content-primary tracking-tight">
              Discover India's Most Inspiring Stays
            </h2>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-content-secondary leading-relaxed max-w-2xl mx-auto font-normal">
            WanderLust is an India-first vacation and hotel booking platform created to make discovering and booking stays effortless, authentic, and transparent. From misty Himalayan valleys and royal heritage palaces to sunlit coastal retreats, we curate quality accommodations with verified amenities and honest pricing—helping travelers experience the true beauty of India with complete peace of mind.
          </p>
        </div>

        {/* 3. Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-subtle text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center mx-auto">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-content-primary">Curated Heritage</h3>
            <p className="text-xs text-content-secondary leading-relaxed">
              Every palace, fort stay, and mountain cottage is personally verified for cultural authenticity and quality.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-subtle text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center mx-auto">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-content-primary">Transparent Pricing</h3>
            <p className="text-xs text-content-secondary leading-relaxed">
              Zero hidden fees, zero checkout markups. Clear nightly tariffs with honest taxes and fees.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-borderLight shadow-subtle text-center space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center mx-auto">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-content-primary">Authentic Indian Touch</h3>
            <p className="text-xs text-content-secondary leading-relaxed">
              Dedicated on-ground support and local travel tips to ensure every stay creates lasting memories.
            </p>
          </div>
        </div>

        {/* 4. Curated Travel & Hotel Photography Showcase */}
        <div className="space-y-4">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-content-muted">
              Destination & Hotel Showcase
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {travelImages.map((item, idx) => (
              <div
                key={idx}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-subtle hover:shadow-cardHover border border-borderLight transition-all duration-300 bg-surface"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* Caption Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-4 text-white space-y-0.5">
                  <h3 className="text-sm font-bold drop-shadow">
                    {item.title}
                  </h3>
                  <div className="flex items-center text-[11px] text-gray-200 drop-shadow">
                    <MapPin className="w-3 h-3 mr-1 text-brand-gold" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
