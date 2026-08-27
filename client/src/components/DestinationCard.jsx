import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const DestinationCard = ({ destination }) => {
  return (
    <Link
      to={`/destinations/${destination._id}`}
      className="group relative rounded-2xl overflow-hidden shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 block aspect-[4/3] bg-surface"
    >
      {/* Background Image */}
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Subtle Bottom Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

      {/* Content on Bottom */}
      <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 z-10 flex flex-col justify-end text-white">
        <h3 className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-brand-gold transition-colors drop-shadow">
          {destination.name}{destination.state ? `, ${destination.state}` : destination.country ? `, ${destination.country}` : ''}
        </h3>

        <div className="flex items-center justify-between mt-1 text-xs">
          <span className="font-semibold text-white/90">
            From {formatCurrency(destination.startingPrice || 2999)}
          </span>

          <span className="flex items-center text-emerald-400 font-bold">
            <Star className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400 mr-1" />
            <span>{destination.rating ? Number(destination.rating).toFixed(1) : '4.8'}</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;
