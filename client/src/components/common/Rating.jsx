import React from 'react';
import { Star } from 'lucide-react';

const Rating = ({ rating = 5, reviewCount, size = 'sm', showCount = true, className = '' }) => {
  const numRating = Number(rating) || 5;
  const starSizeClass = size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const textSizeClass = size === 'lg' ? 'text-base' : size === 'md' ? 'text-sm' : 'text-xs';

  return (
    <div className={`inline-flex items-center space-x-1.5 ${className}`}>
      <div className="flex items-center text-wander-gold">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSizeClass} ${
              star <= Math.round(numRating)
                ? 'fill-wander-gold text-wander-gold'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      <span className={`font-bold text-[#17201E] ${textSizeClass}`}>
        {numRating.toFixed(1)}
      </span>
      {showCount && reviewCount !== undefined && (
        <span className={`text-[#6B7471] ${textSizeClass}`}>
          ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  );
};

export default Rating;
