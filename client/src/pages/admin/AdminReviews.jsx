import React, { useState, useEffect } from 'react';
import { Star, Trash2, Search, MessageSquare, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/reviews');
      setReviews(res.data.data);
    } catch (err) {
      console.error('Failed to load reviews for moderation:', err.message);
      toastError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review permanently?')) return;
    try {
      await api.delete(`/reviews/${id}`);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      success('Review deleted from platform.');
    } catch (err) {
      toastError(err.message);
    }
  };

  const filteredReviews = reviews.filter(
    (r) =>
      r.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.hotel?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.comment?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white">Review Moderation</h2>
        <p className="text-xs sm:text-sm text-gray-400">
          Moderate traveler feedback, filter inappropriate comments, and monitor hotel ratings.
        </p>
      </div>

      {/* Search Toolbar */}
      <div className="bg-surface-adminCard p-4 rounded-card border border-surface-adminBorder flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by reviewer, hotel or text..."
            className="w-full bg-surface-admin text-xs sm:text-sm text-white pl-10 pr-4 py-2 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
          />
        </div>

        <span className="text-xs font-bold text-gray-400 hidden sm:inline">
          {filteredReviews.length} Reviews Total
        </span>
      </div>

      {/* Reviews List / Table */}
      <div className="bg-surface-adminCard rounded-card border border-surface-adminBorder overflow-hidden shadow-elevated">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-admin text-gray-400 uppercase font-mono border-b border-surface-adminBorder">
              <tr>
                <th className="p-4 font-semibold">User</th>
                <th className="p-4 font-semibold">Hotel Property</th>
                <th className="p-4 font-semibold">Rating</th>
                <th className="p-4 font-semibold">Comment</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold text-right">Moderate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-adminBorder text-gray-300">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400">
                    Loading reviews...
                  </td>
                </tr>
              ) : filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400">
                    No matching reviews.
                  </td>
                </tr>
              ) : (
                filteredReviews.map((r) => (
                  <tr key={r._id} className="hover:bg-surface-admin/40 transition-colors">
                    {/* User */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-surface-adminCard text-brand-gold flex items-center justify-center font-bold text-xs border border-surface-adminBorder flex-shrink-0">
                          {(r.user?.name || 'T').trim().charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-white">{r.user?.name || 'Traveler'}</p>
                          <p className="text-[10px] text-gray-500">{r.user?.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Hotel */}
                    <td className="p-4">
                      <Link
                        to={`/hotels/${r.hotel?._id}`}
                        target="_blank"
                        className="font-bold text-white hover:text-brand-300 flex items-center max-w-[160px] truncate"
                      >
                        <span>{r.hotel?.name || 'Hotel Stay'}</span>
                        <ExternalLink className="w-3 h-3 ml-1 opacity-70 flex-shrink-0" />
                      </Link>
                      <span className="text-[10px] text-gray-400">{r.hotel?.destination}</span>
                    </td>

                    {/* Rating */}
                    <td className="p-4">
                      <div className="flex items-center text-ratingGold">
                        <Star className="w-3.5 h-3.5 fill-ratingGold mr-1" />
                        <span className="font-bold text-white">{r.rating}.0</span>
                      </div>
                    </td>

                    {/* Comment */}
                    <td className="p-4 max-w-xs">
                      {r.title && <p className="font-bold text-white text-[11px]">{r.title}</p>}
                      <p className="text-gray-300 line-clamp-2 text-[11px]">"{r.comment}"</p>
                    </td>

                    {/* Date */}
                    <td className="p-4 text-gray-400">{formatDate(r.createdAt)}</td>

                    {/* Action */}
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(r._id)}
                        className="p-1.5 text-gray-400 hover:text-dangerRed hover:bg-rose-950/40 rounded-lg transition-colors"
                        title="Delete Review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReviews;
