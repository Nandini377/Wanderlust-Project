import React, { useState } from 'react';
import { X, Star, Sparkles } from 'lucide-react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const ReviewModal = ({ hotel, isOpen, onClose, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { success, error: toastError } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toastError('Please provide review details');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/reviews', {
        hotelId: hotel._id,
        rating,
        title: title.trim() || 'Exceptional Vacation Experience',
        comment: comment.trim(),
      });

      success('Your review has been submitted successfully!');
      if (onReviewSubmitted) onReviewSubmitted(res.data.data);
      onClose();
    } catch (err) {
      toastError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-card shadow-modal max-w-lg w-full p-6 relative border border-borderLight">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-content-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-5">
          <div className="flex items-center space-x-2 text-brand-600 mb-1">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Leave Feedback</span>
          </div>
          <h3 className="text-xl font-black text-content-primary">Write a Review</h3>
          <p className="text-xs text-content-secondary mt-0.5">
            Share your experience staying at <span className="font-bold">{hotel.name}</span>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Interactive Star Rating */}
          <div>
            <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
              Your Overall Rating
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-7 h-7 transition-colors ${
                      star <= (hoverRating || rating)
                        ? 'fill-ratingGold text-ratingGold'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-sm font-extrabold text-content-primary ml-2">
                {rating} / 5 Stars
              </span>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1">
              Headline / Summary
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Wonderful beach views and attentive service"
              className="w-full bg-surface text-sm font-semibold p-2.5 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none"
            />
          </div>

          {/* Comment */}
          <div>
            <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1">
              Detailed Review
            </label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              placeholder="Describe your room, cleanliness, staff hospitality, dining, and highlights..."
              className="w-full bg-surface text-sm p-3 rounded-input border border-borderLight focus:border-brand-500 focus:outline-none resize-none leading-relaxed"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-borderLight flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-bold text-content-secondary hover:bg-gray-100 rounded-btn transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-btn shadow-sm transition-all disabled:opacity-50"
            >
              {submitting ? 'Publishing...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
