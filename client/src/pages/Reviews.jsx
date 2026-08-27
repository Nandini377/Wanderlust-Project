import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, MessageSquare, Trash2, MapPin } from 'lucide-react';
import api from '../api/axios';
import EmptyState from '../components/EmptyState';
import { formatDate } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const fetchMyReviews = async () => {
    try {
      setLoading(true);
      const res = await api.get('/reviews/my');
      setReviews(res.data.data);
    } catch (err) {
      console.error('Failed to load my reviews:', err.message);
      toastError('Failed to load your reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyReviews();
  }, []);

  const handleDeleteReview = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await api.delete(`/reviews/${id}`);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      success('Review deleted');
    } catch (err) {
      toastError(err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-content-primary">My Reviews</h1>
        <p className="text-xs sm:text-sm text-content-secondary mt-1">
          Feedback and ratings you've shared with the WanderLust travel community.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-card animate-pulse" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="You haven't reviewed any stays yet"
          description="Complete a stay and write your first honest review to help fellow travelers make informed choices."
          actionText="Explore Stays"
          actionLink="/hotels"
        />
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => {
            const hotel = review.hotel || {};
            return (
              <div
                key={review._id}
                className="bg-white rounded-card p-6 border border-borderLight shadow-subtle flex flex-col sm:flex-row justify-between gap-4"
              >
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center text-ratingGold">
                      {[...Array(review.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-ratingGold" />
                      ))}
                    </div>
                    <span className="text-xs text-content-muted">
                      Reviewed on {formatDate(review.createdAt)}
                    </span>
                  </div>

                  <Link to={`/hotels/${hotel._id}`}>
                    <h3 className="text-base font-bold text-content-primary hover:text-brand-600 transition-colors">
                      {hotel.name || 'Hotel Stay'}
                    </h3>
                  </Link>

                  {hotel.location && (
                    <p className="text-xs text-content-secondary flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-brand-600" />
                      {hotel.location}
                    </p>
                  )}

                  {review.title && (
                    <h4 className="text-sm font-extrabold text-content-primary pt-1">
                      {review.title}
                    </h4>
                  )}

                  <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>

                <div className="self-end sm:self-start flex-shrink-0">
                  <button
                    onClick={() => handleDeleteReview(review._id)}
                    className="p-2 text-content-muted hover:text-dangerRed hover:bg-rose-50 rounded-btn transition-colors"
                    title="Delete Review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Reviews;
