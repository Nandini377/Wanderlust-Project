import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

const MapSection = ({ location, address, coordinates = { lat: -8.4095, lng: 115.1889 } }) => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address || location
  )}`;

  return (
    <div className="bg-white rounded-card p-6 border border-borderLight shadow-subtle space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-content-primary flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-brand-600" />
            Location & Surroundings
          </h3>
          <p className="text-xs text-content-secondary mt-1">{address || location}</p>
        </div>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs rounded-btn border border-brand-200 transition-all self-start"
        >
          <Navigation className="w-3.5 h-3.5 text-brand-600" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3 ml-0.5" />
        </a>
      </div>

      {/* Styled Interactive Simulated Map Card */}
      <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden bg-slate-100 border border-borderLight shadow-inner group">
        {/* Map Background Pattern / Texture */}
        <div
          className="absolute inset-0 bg-cover bg-center filter contrast-90 brightness-95 opacity-90 transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')`,
          }}
        />

        <div className="absolute inset-0 bg-brand-900/20 backdrop-blur-[0.5px]" />

        {/* Central Pulse Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-brand-600/30 animate-ping absolute inset-0" />
            <div className="w-12 h-12 rounded-full bg-brand-600 text-white shadow-xl flex items-center justify-center relative border-2 border-white">
              <MapPin className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-borderLight text-xs font-extrabold text-content-primary whitespace-nowrap">
            {location}
          </div>
        </div>

        {/* Floating Coordinates Tag */}
        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-md text-[10px] font-mono">
          Lat: {coordinates?.lat || -8.4095}, Lng: {coordinates?.lng || 115.1889}
        </div>
      </div>
    </div>
  );
};

export default MapSection;
