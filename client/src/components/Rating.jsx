import React from 'react';
import { Star } from 'lucide-react';

const Rating = ({ rating = 0, reviewCount, size = 'sm', showNumber = true }) => {
  const numRating = Number(rating) || 0;
  const starSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <div className="flex items-center space-x-1.5">
      <div className="flex items-center text-ratingGold">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSizes[size] || 'w-4 h-4'} ${
              star <= Math.round(numRating)
                ? 'fill-ratingGold text-ratingGold'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-sm font-semibold text-content-primary">
          {numRating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-content-secondary">
          ({reviewCount} reviews)
        </span>
      )}
    </div>
  );
};

export default Rating;
