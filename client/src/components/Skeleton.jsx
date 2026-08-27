import React from 'react';

export const HotelCardSkeleton = () => {
  return (
    <div className="bg-white rounded-card overflow-hidden border border-borderLight shadow-subtle animate-pulse flex flex-col h-full">
      <div className="aspect-[16/10] bg-gray-200" />
      <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-1/3" />
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
        <div className="pt-3 border-t border-borderLight flex items-center justify-between">
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="h-8 bg-gray-200 rounded w-1/3" />
        </div>
      </div>
    </div>
  );
};

export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="w-full bg-white rounded-card border border-borderLight overflow-hidden animate-pulse">
      <div className="h-12 bg-gray-100 border-b border-borderLight" />
      <div className="divide-y divide-borderLight">
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="p-4 flex items-center justify-between space-x-4">
            <div className="h-4 bg-gray-200 rounded w-1/6" />
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-4 bg-gray-200 rounded w-1/6" />
            <div className="h-4 bg-gray-200 rounded w-1/6" />
            <div className="h-6 bg-gray-200 rounded w-1/12" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const HotelDetailSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-1/4" />
      <div className="h-10 bg-gray-200 rounded w-1/2" />
      <div className="h-96 bg-gray-200 rounded-container" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="h-40 bg-gray-200 rounded-card" />
          <div className="h-60 bg-gray-200 rounded-card" />
        </div>
        <div className="h-80 bg-gray-200 rounded-card" />
      </div>
    </div>
  );
};
