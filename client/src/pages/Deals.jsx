import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Copy, Check, ArrowRight, Sparkles, Clock, ShieldCheck } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Deals = () => {
  const [copiedCode, setCopiedCode] = useState(null);
  const { success } = useToast();

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      success(`Promo code "${code}" copied to clipboard!`);
      setTimeout(() => setCopiedCode(null), 2500);
    }
  };

  const deals = [
    {
      id: 1,
      title: 'Himachal Weekend Escape',
      discount: '15% OFF Stays',
      code: 'HIMACHAL15',
      validity: 'Valid until 30 April 2026',
      description: 'Enjoy crisp mountain mornings in Manali and Shimla. Valid on minimum 2-night bookings with free breakfast.',
      image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80',
      badge: 'Himachal Special',
      state: 'Himachal Pradesh',
    },
    {
      id: 2,
      title: 'Punjab Heritage Stay',
      discount: '10% OFF Stays',
      code: 'PUNJAB10',
      validity: 'Valid until 15 May 2026',
      description: 'Experience royal Punjabi hospitality and heritage stays in Amritsar and Patiala near iconic landmarks.',
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
      badge: 'Punjab Culture',
      state: 'Punjab',
    },
    {
      id: 3,
      title: 'Mountain Retreat Deal',
      discount: '20% OFF Stays',
      code: 'ESCAPE20',
      validity: 'Valid until 31 May 2026',
      description: 'Peaceful river retreats and pine forests across Dharamshala, Kasol, and Dalhousie.',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      badge: 'Mountain Serenity',
      state: 'Himachal Pradesh',
    },
    {
      id: 4,
      title: 'Early Bird Summer Special',
      discount: '25% OFF Stays',
      code: 'EARLYBIRD',
      validity: 'Valid for bookings 30+ days in advance',
      description: 'Plan ahead for your Himalayan summer vacation and lock in the best seasonal tariffs across India.',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
      badge: 'Advance Booking',
      state: 'Himachal Pradesh',
    },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Header Banner */}
      <section className="relative bg-[#18162B] text-white py-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-[1px]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#18162B]/85 via-[#18162B]/60 to-[#18162B]/90" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-brand-gold text-xs font-semibold uppercase tracking-wider border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Seasonal Travel Discounts</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Exclusive Travel Deals
          </h1>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-xl mx-auto">
            Save more on your next journey with limited-time offers on handpicked stays across Punjab & Himachal Pradesh.
          </p>
        </div>
      </section>

      {/* Offers Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-cardHover transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] bg-surface overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-600 text-white shadow-sm">
                    {deal.discount}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-300">
                    {deal.badge}
                  </span>
                  <h3 className="text-xl font-bold">{deal.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                    {deal.description}
                  </p>
                  <div className="flex items-center text-xs text-content-muted">
                    <Clock className="w-3.5 h-3.5 mr-1 text-brand-600" />
                    <span>{deal.validity}</span>
                  </div>
                </div>

                {/* Promo Code Box & CTA */}
                <div className="pt-3 border-t border-borderLight flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-2">
                    <div className="px-3 py-2 bg-brand-50 border border-brand-200 rounded-xl flex items-center space-x-2 text-xs font-mono font-bold text-brand-700">
                      <Tag className="w-3.5 h-3.5 text-brand-600" />
                      <span>{deal.code}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(deal.code)}
                      className="p-2 text-content-secondary hover:text-brand-600 hover:bg-surface rounded-xl transition-colors"
                      title="Copy promo code"
                    >
                      {copiedCode === deal.code ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <Link
                    to={`/hotels?state=${encodeURIComponent(deal.state)}`}
                    className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm transition-all"
                  >
                    <span>Browse Eligible Hotels</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Deals;
