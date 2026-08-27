import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-4 sm:p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-container p-8 sm:p-12 border border-borderLight shadow-elevated space-y-6">
        <div className="w-20 h-20 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto shadow-sm">
          <Compass className="w-10 h-10 animate-spin" style={{ animationDuration: '15s' }} />
        </div>

        <div className="space-y-2">
          <span className="text-4xl sm:text-5xl font-black text-brand-700">404</span>
          <h1 className="text-xl sm:text-2xl font-black text-content-primary">
            Oops! This Journey Doesn't Exist
          </h1>
          <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
            The page or destination you are searching for might have moved, or the coordinates are slightly off track.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-btn shadow-sm transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/hotels"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-surface hover:bg-gray-100 text-content-primary text-xs sm:text-sm font-bold rounded-btn border border-borderLight transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Explore Stays</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
