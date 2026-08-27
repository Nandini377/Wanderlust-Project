import React from 'react';
import { ThumbsUp, Star, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/formatters';

const ReviewCard = ({ review, onDelete, canDelete = false }) => {
  const user = review.user || {};

  return (
    <div className="p-5 rounded-card bg-surface border border-borderLight/80 space-y-3">
      {/* Reviewer Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-stone-900 text-brand-gold flex items-center justify-center font-bold text-sm flex-shrink-0">
            {(user.name || 'T').trim().charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="text-sm font-bold text-content-primary">
              {user.name || 'Verified Traveler'}
            </h4>
            <span className="text-xs text-content-muted">
              {formatDate(review.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Star Rating Badge */}
          <div className="flex items-center space-x-1 px-2.5 py-1 bg-white rounded-md border border-borderLight text-xs font-bold text-content-primary">
            <Star className="w-3.5 h-3.5 fill-ratingGold text-ratingGold" />
            <span>{review.rating}.0</span>
          </div>

          {canDelete && onDelete && (
            <button
              onClick={() => onDelete(review._id)}
              className="p-1.5 text-content-muted hover:text-dangerRed hover:bg-rose-50 rounded-md transition-colors"
              title="Delete review"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Review Title & Body */}
      {review.title && (
        <h5 className="text-sm font-extrabold text-content-primary">{review.title}</h5>
      )}
      <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
        {review.comment}
      </p>

      {/* Helpful indicator */}
      <div className="pt-2 flex items-center text-xs text-content-muted">
        <ThumbsUp className="w-3.5 h-3.5 mr-1.5 text-content-muted" />
        <span>{review.helpfulCount || 12} people found this helpful</span>
      </div>
    </div>
  );
};

export default ReviewCard;
