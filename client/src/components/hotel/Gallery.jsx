import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Grid, Maximize2 } from 'lucide-react';

const Gallery = ({ images = [], hotelName = 'Hotel' }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultImages = [
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
  ];

  const galleryImages = images.length > 0 ? images : defaultImages;
  const mainImage = galleryImages[0];
  const sideImages = galleryImages.slice(1, 5);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="relative mb-8">
      {/* Desktop/Tablet Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 rounded-2xl md:rounded-3xl overflow-hidden h-[340px] sm:h-[420px] md:h-[480px]">
        
        {/* Main Large Image */}
        <div
          onClick={() => openLightbox(0)}
          className="md:col-span-2 relative h-full group cursor-pointer overflow-hidden bg-gray-100"
        >
          <img
            src={mainImage}
            alt={`${hotelName} - Main`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        </div>

        {/* 4 Smaller Images Grid */}
        <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-3 h-full">
          {sideImages.map((img, idx) => {
            const actualIndex = idx + 1;
            const isLast = idx === 3;
            const extraCount = galleryImages.length - 5;

            return (
              <div
                key={actualIndex}
                onClick={() => openLightbox(actualIndex)}
                className="relative h-full group cursor-pointer overflow-hidden bg-gray-100"
              >
                <img
                  src={img}
                  alt={`${hotelName} - ${actualIndex}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />

                {/* +X Photos Overlay on the 5th image */}
                {isLast && extraCount > 0 && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center text-white font-bold transition-all group-hover:bg-black/70">
                    <Grid className="w-6 h-6 mb-1" />
                    <span className="text-lg">+{extraCount} Photos</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* "View all photos" button */}
      <button
        onClick={() => openLightbox(0)}
        className="absolute bottom-4 right-4 px-4 py-2 bg-white/90 hover:bg-white text-[#17201E] text-xs font-bold rounded-xl shadow-lg backdrop-blur-md flex items-center space-x-2 transition-all"
      >
        <Maximize2 className="w-3.5 h-3.5" />
        <span>View all {galleryImages.length} photos</span>
      </button>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-between p-4 sm:p-8 animate-fade-in">
          
          {/* Lightbox Header */}
          <div className="w-full max-w-6xl flex items-center justify-between text-white pb-4 border-b border-gray-800">
            <div>
              <h4 className="font-bold text-lg">{hotelName}</h4>
              <p className="text-xs text-gray-400">
                Photo {currentIndex + 1} of {galleryImages.length}
              </p>
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Main Image & Navigation Arrows */}
          <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4 overflow-hidden">
            <button
              onClick={prevImage}
              className="absolute left-2 p-3 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={galleryImages[currentIndex]}
              alt={`Gallery preview ${currentIndex + 1}`}
              className="max-h-[70vh] max-w-full object-contain rounded-xl shadow-2xl transition-all duration-300"
            />

            <button
              onClick={nextImage}
              className="absolute right-2 p-3 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="w-full max-w-4xl flex items-center justify-center space-x-2 overflow-x-auto py-2">
            {galleryImages.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                  currentIndex === idx
                    ? 'ring-2 ring-emerald-500 scale-105 opacity-100'
                    : 'opacity-50 hover:opacity-80'
                }`}
              >
                <img src={thumb} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>
      )}
    </div>
  );
};

export default Gallery;
