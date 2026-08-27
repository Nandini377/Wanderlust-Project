import React, { useState } from 'react';
import { Star, Send } from 'lucide-react';
import Modal from '../common/Modal';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const WriteReviewModal = ({ isOpen, onClose, hotelId, hotelName, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      showToast('Please provide your review feedback', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/reviews', {
        hotelId,
        rating,
        title: title.trim() || 'Remarkable Stay',
        comment: comment.trim(),
      });
      showToast('Review submitted successfully!', 'success');
      setTitle('');
      setComment('');
      setRating(5);
      onReviewSubmitted(res.data.data);
      onClose();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Review ${hotelName}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Star Selector */}
        <div className="space-y-1.5 text-center py-2 bg-[#F8FAF9] rounded-2xl border border-gray-100">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
            Your Rating
          </label>
          <div className="flex items-center justify-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 text-wander-gold focus:outline-none transition-transform hover:scale-125"
              >
                <Star
                  className={`w-7 h-7 ${
                    star <= (hoverRating || rating)
                      ? 'fill-wander-gold text-wander-gold'
                      : 'text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-emerald-700">
            {rating === 5
              ? 'Exceptional 5.0'
              : rating === 4
              ? 'Very Good 4.0'
              : rating === 3
              ? 'Average 3.0'
              : rating === 2
              ? 'Below Average 2.0'
              : 'Poor 1.0'}
          </span>
        </div>

        {/* Review Title */}
        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
            Headline (Optional)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Unforgettable ocean sunset and amazing staff"
            className="input-luxury"
          />
        </div>

        {/* Review Comment */}
        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B7471]">
            Your Feedback
          </label>
          <textarea
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share details of your stay: room cleanliness, view, breakfast, amenities, and service quality..."
            className="input-luxury resize-none"
            required
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary"
          >
            {submitting ? (
              <span className="flex items-center space-x-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Posting...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1.5">
                <Send className="w-4 h-4 mr-1" />
                <span>Submit Review</span>
              </span>
            )}
          </button>
        </div>

      </form>
    </Modal>
  );
};

export default WriteReviewModal;
