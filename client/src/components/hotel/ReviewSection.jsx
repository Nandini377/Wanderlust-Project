import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, MessageSquarePlus, CheckCircle2 } from 'lucide-react';
import WriteReviewModal from './WriteReviewModal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../api/axios';

const ReviewSection = ({ hotelId, hotelName, hotelRating = 4.8, reviewCount = 0 }) => {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [helpfulClicked, setHelpfulClicked] = useState({});

  useEffect(() => {
    const fetchReviews = async () => {
      if (!hotelId) return;
      try {
        setLoading(true);
        const res = await api.get(`/reviews/hotel/${hotelId}`);
        setReviews(res.data.data || []);
        setStats(res.data.stats || null);
      } catch (err) {
        console.error('Failed to load reviews:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [hotelId]);

  const handleOpenWriteReview = () => {
    if (!isAuthenticated) {
      showToast('Please log in to submit a review for this hotel', 'info');
      return;
    }
    setIsModalOpen(true);
  };

  const handleReviewSubmitted = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleHelpful = (reviewId) => {
    if (helpfulClicked[reviewId]) return;
    setHelpfulClicked((prev) => ({ ...prev, [reviewId]: true }));
    setReviews((prev) =>
      prev.map((r) =>
        r._id === reviewId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
      )
    );
    showToast('Marked review as helpful', 'success');
  };

  const breakdown = stats?.breakdown || { 5: 78, 4: 16, 3: 4, 2: 2, 1: 0 };
  const totalCount = reviews.length || reviewCount;

  return (
    <section className="py-8 border-t border-[#E5E9E7] space-y-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#17201E]">Guest Reviews</h2>
          <p className="text-sm text-[#6B7471] mt-0.5">
            Verified feedback from guests who stayed at {hotelName}
          </p>
        </div>

        <button
          onClick={handleOpenWriteReview}
          className="btn-primary flex items-center space-x-2 self-start sm:self-auto"
        >
          <MessageSquarePlus className="w-4 h-4 mr-1.5" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Review Rating Summary Card */}
      <div className="bg-[#F8FAF9] rounded-2xl border border-[#E5E9E7] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Left: Overall Score */}
        <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-6 space-y-2">
          <div className="flex items-center justify-center md:justify-start space-x-3">
            <span className="text-5xl font-black text-emerald-800">
              {Number(hotelRating).toFixed(1)}
            </span>
            <div className="text-left">
              <span className="block font-bold text-base text-[#17201E]">
                {hotelRating >= 4.7 ? 'Exceptional' : hotelRating >= 4.0 ? 'Wonderful' : 'Good'}
              </span>
              <span className="text-xs text-[#6B7471]">
                Based on {totalCount} verified reviews
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start text-wander-gold pt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(hotelRating)
                    ? 'fill-wander-gold text-wander-gold'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: Star Breakdown Progress Bars */}
        <div className="md:col-span-8 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const percentage = breakdown[star] || 0;
            return (
              <div key={star} className="flex items-center space-x-3 text-xs">
                <span className="w-12 font-semibold text-[#17201E] flex items-center">
                  {star} <Star className="w-3 h-3 fill-wander-gold text-wander-gold ml-1 inline" />
                </span>
                <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-10 text-right font-semibold text-[#6B7471]">
                  {percentage}%
                </span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#6B7471] mt-2">Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-[#E5E9E7] p-6">
            <p className="text-sm text-[#6B7471] mb-3">No reviews yet for this hotel.</p>
            <button onClick={handleOpenWriteReview} className="btn-outline">
              Be the first to write a review
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="bg-white rounded-2xl border border-[#E5E9E7] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3 flex flex-col justify-between"
              >
                <div>
                  {/* User & Rating Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={
                          review.user?.avatar ||
                          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
                        }
                        alt={review.user?.name || 'Traveler'}
                        className="w-10 h-10 rounded-full object-cover ring-1 ring-emerald-600/30"
                      />
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h4 className="text-sm font-bold text-[#17201E]">
                            {review.user?.name || 'Verified Traveler'}
                          </h4>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" title="Verified stay" />
                        </div>
                        <span className="text-[11px] text-[#6B7471]">
                          {review.createdAt
                            ? new Date(review.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })
                            : 'Recent stay'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 px-2 py-1 bg-emerald-50 rounded-lg text-emerald-800 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-wander-gold text-wander-gold" />
                      <span>{Number(review.rating).toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Review Headline & Body */}
                  {review.title && (
                    <h5 className="text-sm font-bold text-[#17201E] mt-3">
                      "{review.title}"
                    </h5>
                  )}
                  <p className="text-xs sm:text-sm text-[#465350] mt-1.5 leading-relaxed">
                    {review.comment}
                  </p>
                </div>

                {/* Helpful Upvote Button */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#6B7471]">
                  <span>Stayed in Deluxe Ocean Suite</span>
                  <button
                    onClick={() => handleHelpful(review._id)}
                    className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                      helpfulClicked[review._id]
                        ? 'bg-emerald-50 text-emerald-700 font-semibold'
                        : 'hover:bg-gray-100 text-gray-500'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Helpful ({review.helpfulCount || 0})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <WriteReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        hotelId={hotelId}
        hotelName={hotelName}
        onReviewSubmitted={handleReviewSubmitted}
      />
    </section>
  );
};

export default ReviewSection;
