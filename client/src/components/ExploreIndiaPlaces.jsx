import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ExploreIndiaPlaces = ({ destinations = [] }) => {
  const [selectedRegion, setSelectedRegion] = useState('All Regions');

  const regions = [
    'All Regions',
    'North India',
    'West India',
    'South India',
    'East & Northeast India',
  ];

  const filteredPlaces = destinations.filter((dest) => {
    if (selectedRegion === 'All Regions') return true;
    return dest.region === selectedRegion;
  });

  return (
    <section id="explore-india-places" className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            Pan-India Discovery
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
            Explore Popular Places in India
          </h2>
          <p className="text-xs sm:text-sm text-content-secondary max-w-2xl leading-relaxed">
            Click on any destination to open its dedicated page and view all available hotels, hostels, and stays.
          </p>
        </div>
      </div>

      {/* Region Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {regions.map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => setSelectedRegion(region)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedRegion === region
                ? 'bg-stone-900 text-white shadow-sm'
                : 'bg-white text-content-secondary hover:text-content-primary hover:bg-surface border border-borderLight shadow-2xs'
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Grid: Destination Cards navigate to the dedicated new page for that place */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {filteredPlaces.map((place) => (
          <Link
            key={place._id}
            to={`/destinations/${place._id}`}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 bg-surface shadow-subtle hover:shadow-cardHover hover:-translate-y-1 border border-borderLight block"
            title={`View hotels and stays in ${place.name}`}
          >
            {/* Destination Image */}
            <img
              src={place.image}
              alt={place.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Clean Destination Name Overlay at Bottom */}
            <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 z-10">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight drop-shadow-md group-hover:text-brand-gold transition-colors">
                {place.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ExploreIndiaPlaces;
