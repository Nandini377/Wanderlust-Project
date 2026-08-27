import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

const DestinationCard = ({ destination }) => {
  if (!destination) return null;

  return (
    <Link
      to={`/destinations/${destination._id || destination.name.toLowerCase()}`}
      className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-end p-5"
    >
      {/* Background Image */}
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80';
        }}
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity group-hover:opacity-90" />

      {/* Content */}
      <div className="relative z-10 text-white space-y-1">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600/80 backdrop-blur-md text-[11px] font-bold tracking-wide uppercase">
          {destination.hotelCount || 20}+ Stays
        </span>

        <h3 className="text-xl font-extrabold tracking-tight text-white group-hover:text-emerald-300 transition-colors flex items-center justify-between">
          <span>{destination.name}</span>
          <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-400" />
        </h3>

        <p className="text-xs text-gray-300 font-medium flex items-center">
          <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-400" />
          {destination.country}
        </p>
      </div>
    </Link>
  );
};

export default DestinationCard;
