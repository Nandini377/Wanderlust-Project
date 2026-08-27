import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Grid, Maximize2 } from 'lucide-react';

const Gallery = ({ images = [], hotelName = 'Hotel' }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-80 bg-gray-200 rounded-container flex items-center justify-center text-content-muted">
        No photos available
      </div>
    );
  }

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const mainImage = images[0];
  const sideImages = images.slice(1, 5);
  const totalCount = images.length;
  const remainingCount = totalCount > 5 ? totalCount - 5 : 0;

  return (
    <div className="relative">
      {/* 5-Photo Luxury Collage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 rounded-container overflow-hidden max-h-[480px]">
        {/* Main Large Image */}
        <div
          onClick={() => openLightbox(0)}
          className="md:col-span-2 relative aspect-[4/3] md:aspect-auto md:h-[460px] cursor-pointer overflow-hidden group bg-gray-900"
        >
          <img
            src={mainImage}
            alt={`${hotelName} - 1`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
        </div>

        {/* 4 Smaller Side Images Grid */}
        <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2.5 h-[460px]">
          {sideImages.map((img, idx) => {
            const actualIndex = idx + 1;
            const isLast = idx === 3;
            return (
              <div
                key={actualIndex}
                onClick={() => openLightbox(actualIndex)}
                className="relative h-[225px] cursor-pointer overflow-hidden group bg-gray-900 rounded-lg"
              >
                <img
                  src={img}
                  alt={`${hotelName} - ${actualIndex + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors" />

                {/* Overlaid "+X Photos" on 5th photo */}
                {isLast && (
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white backdrop-blur-[2px] hover:bg-black/70 transition-all">
                    <Grid className="w-6 h-6 mb-1" />
                    <span className="text-sm font-extrabold tracking-wide">
                      +{remainingCount > 0 ? remainingCount + 12 : 12} Photos
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* View All Photos Floating Button */}
      <button
        onClick={() => openLightbox(0)}
        className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-content-primary px-4 py-2 rounded-btn shadow-elevated border border-borderLight text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all hover:scale-105 backdrop-blur-md"
      >
        <Grid className="w-4 h-4 text-brand-600" />
        <span>Show all {totalCount + 12} photos</span>
      </button>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between animate-fadeIn p-4 sm:p-6 backdrop-blur-md">
          {/* Lightbox Header */}
          <div className="flex items-center justify-between text-white pb-3 border-b border-gray-800">
            <div>
              <h4 className="text-base sm:text-lg font-bold">{hotelName}</h4>
              <p className="text-xs text-gray-400">
                Photo {currentIndex + 1} of {images.length}
              </p>
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Central Viewer */}
          <div className="relative flex-grow flex items-center justify-center py-4 max-h-[75vh]">
            <img
              src={images[currentIndex]}
              alt={`${hotelName} preview`}
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
            />

            {/* Prev / Next navigation buttons */}
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-6 p-3 rounded-full bg-black/60 hover:bg-white text-white hover:text-black transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-6 p-3 rounded-full bg-black/60 hover:bg-white text-white hover:text-black transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnail Bar */}
          <div className="flex justify-center space-x-2 overflow-x-auto py-2 border-t border-gray-800">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-16 h-12 rounded-md overflow-hidden flex-shrink-0 border-2 transition-all ${
                  idx === currentIndex ? 'border-brand-500 scale-105' : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
