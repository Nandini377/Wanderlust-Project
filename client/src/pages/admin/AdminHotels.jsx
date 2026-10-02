import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  ExternalLink,
  Star,
} from 'lucide-react';
import api from '../../api/axios';
import { formatCurrency } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminHotels = () => {
  const { isDark } = useAdminTheme();
  const [hotels, setHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const res = await api.get('/hotels?limit=50');
      setHotels(res.data.data);
    } catch (err) {
      console.error('Failed to load hotels:', err.message);
      toastError('Failed to load hotel inventory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete hotel "${name}"?`)) return;
    try {
      await api.delete(`/hotels/${id}`);
      setHotels((prev) => prev.filter((h) => h._id !== id));
      success(`Hotel "${name}" deleted successfully.`);
    } catch (err) {
      toastError(err.message);
    }
  };

  const filteredHotels = hotels.filter(
    (h) =>
      h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 transition-colors duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Hotel Inventory
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
            Manage property listings, descriptions, rates, and luxury amenities.
          </p>
        </div>

        <Link
          to="/admin/hotels/new"
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#075E54] hover:bg-[#043F39] text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Hotel</span>
        </Link>
      </div>

      {/* Search Bar & Result Count */}
      <div
        className={`p-4 rounded-card border flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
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
            placeholder="Search hotel, destination or location..."
            className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
              isDark
                ? 'bg-[#071014] text-white border-[#1A2C34]'
                : 'bg-slate-50 text-slate-900 border-slate-300'
            }`}
          />
        </div>

        <span
          className={`text-xs font-bold self-start sm:self-auto ${
            isDark ? 'text-gray-400' : 'text-slate-500'
          }`}
        >
          Showing {filteredHotels.length} of {hotels.length} properties
        </span>
      </div>

      {/* Hotels Table */}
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
                  : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}
            >
              <tr>
                <th className="p-4 font-semibold">Hotel Property</th>
                <th className="p-4 font-semibold">Destination</th>
                <th className="p-4 font-semibold">Price / Night</th>
                <th className="p-4 font-semibold">Rating</th>
                <th className="p-4 font-semibold">Stars</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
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
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    Loading hotel inventory...
                  </td>
                </tr>
              ) : filteredHotels.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No matching hotels found.
                  </td>
                </tr>
              ) : (
                filteredHotels.map((hotel) => (
                  <tr
                    key={hotel._id}
                    className={`transition-colors ${
                      isDark ? 'hover:bg-[#043F39]/20' : 'hover:bg-[#E8F5F1]/50'
                    }`}
                  >
                    {/* Hotel Thumbnail & Name */}
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=120&q=80'}
                          alt={hotel.name}
                          className="w-12 h-10 object-cover rounded-lg flex-shrink-0"
                        />
                        <div>
                          <p className={`font-bold max-w-[200px] truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {hotel.name}
                          </p>
                          <p className={`text-[11px] truncate max-w-[200px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            {hotel.location}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Destination */}
                    <td className="p-4 font-semibold text-[#075E54]">
                      {hotel.destination}
                    </td>

                    {/* Price */}
                    <td className={`p-4 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {formatCurrency(hotel.price)}
                    </td>

                    {/* Rating */}
                    <td className="p-4">
                      <div className="flex items-center space-x-1 text-[#F5B301]">
                        <Star className="w-3.5 h-3.5 fill-[#F5B301]" />
                        <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {Number(hotel.rating || 5).toFixed(1)}
                        </span>
                        <span className="text-gray-400">({hotel.reviewCount || 0})</span>
                      </div>
                    </td>

                    {/* Star Rating */}
                    <td className={`p-4 font-semibold ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                      {hotel.starRating || 5} Stars
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          isDark
                            ? 'bg-[#043F39] text-[#E8F5F1] border border-[#075E54]'
                            : 'bg-[#E8F5F1] text-[#075E54] border border-[#0D806F]/30'
                        }`}
                      >
                        {hotel.status || 'Active'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link
                          to={`/hotels/${hotel._id}`}
                          target="_blank"
                          className={`p-1.5 rounded-lg transition-colors ${
                            isDark
                              ? 'text-gray-400 hover:text-white hover:bg-[#071014]'
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                          }`}
                          title="View on Customer Site"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/admin/hotels/${hotel._id}/edit`}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isDark
                              ? 'text-gray-400 hover:text-[#0D806F] hover:bg-[#071014]'
                              : 'text-slate-500 hover:text-[#075E54] hover:bg-[#E8F5F1]'
                          }`}
                          title="Edit Hotel Details"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(hotel._id, hotel.name)}
                          className="p-1.5 text-gray-400 hover:text-dangerRed hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                          title="Delete Hotel"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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

export default AdminHotels;
