import React, { useState, useEffect } from 'react';
import { Star, Trash2, Search, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminReviews = () => {
  const { isDark } = useAdminTheme();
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
    <div className="space-y-6 pb-12 transition-colors duration-200">
      <div>
        <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
          Review Moderation
        </h2>
        <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
          Moderate traveler feedback, filter inappropriate comments, and monitor hotel ratings.
        </p>
      </div>

      {/* Search Toolbar */}
      <div
        className={`p-4 rounded-card border flex items-center justify-between transition-colors ${
          isDark
            ? 'bg-[#0D1B20] border-[#1A2C34]'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by reviewer, hotel or text..."
            className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
              isDark
                ? 'bg-[#071014] text-white border-[#1A2C34]'
                : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
            }`}
          />
        </div>

        <span
          className={`text-xs font-bold hidden sm:inline ${
            isDark ? 'text-gray-400' : 'text-slate-500'
          }`}
        >
          {filteredReviews.length} Reviews Total
        </span>
      </div>

      {/* Reviews List / Table */}
      <div
        className={`rounded-card border overflow-hidden shadow-elevated transition-colors ${
          isDark
            ? 'bg-[#0D1B20] border-[#1A2C34]'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead
              className={`uppercase font-mono border-b ${
                isDark
                  ? 'bg-[#071014] text-gray-400 border-[#1A2C34]'
                  : 'bg-[#F8FAF9] text-[#043F39] border-slate-200'
              }`}
            >
              <tr>
                <th className="p-4 font-semibold">User</th>
                <th className="p-4 font-semibold">Hotel Property</th>
                <th className="p-4 font-semibold">Rating</th>
                <th className="p-4 font-semibold">Comment</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold text-right">Moderate</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isDark
                  ? 'divide-[#1A2C34] text-gray-300'
                  : 'divide-slate-100 text-slate-700'
              }`}
            >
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
                  <tr
                    key={r._id}
                    className={`transition-colors ${
                      isDark ? 'hover:bg-[#071014]/60' : 'hover:bg-[#E8F5F1]/40'
                    }`}
                  >
                    {/* User */}
                    <td className="p-4">
                      <div className="flex items-center space-x-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border flex-shrink-0 ${
                            isDark
                              ? 'bg-[#043F39] text-[#F5B301] border-[#0D806F]'
                              : 'bg-[#E8F5F1] text-[#075E54] border-[#0D806F]/30'
                          }`}
                        >
                          {(r.user?.name || 'T').trim().charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {r.user?.name || 'Traveler'}
                          </p>
                          <p className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                            {r.user?.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Hotel */}
                    <td className="p-4">
                      <Link
                        to={`/hotels/${r.hotel?._id}`}
                        target="_blank"
                        className={`font-bold hover:text-[#075E54] flex items-center max-w-[160px] truncate ${
                          isDark ? 'text-white hover:text-[#A3D9C9]' : 'text-slate-900'
                        }`}
                      >
                        <span>{r.hotel?.name || 'Hotel Stay'}</span>
                        <ExternalLink className="w-3 h-3 ml-1 opacity-70 flex-shrink-0" />
                      </Link>
                      <span className={`text-[10px] font-medium text-[#0D806F]`}>
                        {r.hotel?.destination}
                      </span>
                    </td>

                    {/* Rating */}
                    <td className="p-4">
                      <div className="flex items-center text-[#F5B301]">
                        <Star className="w-3.5 h-3.5 fill-[#F5B301] text-[#F5B301] mr-1" />
                        <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {r.rating}.0
                        </span>
                      </div>
                    </td>

                    {/* Comment */}
                    <td className="p-4 max-w-xs">
                      {r.title && (
                        <p className={`font-bold text-[11px] ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {r.title}
                        </p>
                      )}
                      <p className={`line-clamp-2 text-[11px] ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                        "{r.comment}"
                      </p>
                    </td>

                    {/* Date */}
                    <td className={`p-4 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      {formatDate(r.createdAt)}
                    </td>

                    {/* Action */}
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(r._id)}
                        className="p-1.5 text-gray-400 hover:text-dangerRed hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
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
