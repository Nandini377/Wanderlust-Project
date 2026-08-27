import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  ExternalLink,
  Star,
  MapPin,
  Sparkles,
} from 'lucide-react';
import api from '../../api/axios';
import { formatCurrency } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

const AdminHotels = () => {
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
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">Hotel Inventory</h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Manage property listings, descriptions, rates, and luxury amenities.
          </p>
        </div>

        <Link
          to="/admin/hotels/new"
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Hotel</span>
        </Link>
      </div>

      {/* Search Bar & Result Count */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-adminCard p-4 rounded-card border border-surface-adminBorder">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search hotel, destination or country..."
            className="w-full bg-surface-admin text-xs sm:text-sm text-white pl-10 pr-4 py-2 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
          />
        </div>

        <span className="text-xs font-bold text-gray-400 self-start sm:self-auto">
          Showing {filteredHotels.length} of {hotels.length} properties
        </span>
      </div>

      {/* Hotels Table */}
      <div className="bg-surface-adminCard rounded-card border border-surface-adminBorder overflow-hidden shadow-elevated">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-admin text-gray-400 uppercase font-mono border-b border-surface-adminBorder">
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
            <tbody className="divide-y divide-surface-adminBorder text-gray-300">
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
                  <tr key={hotel._id} className="hover:bg-surface-admin/40 transition-colors">
                    {/* Hotel Thumbnail & Name */}
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={hotel.images?.[0] || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=120&q=80'}
                          alt={hotel.name}
                          className="w-12 h-10 object-cover rounded-lg flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-white max-w-[200px] truncate">{hotel.name}</p>
                          <p className="text-[11px] text-gray-400 truncate max-w-[200px]">{hotel.location}</p>
                        </div>
                      </div>
                    </td>

                    {/* Destination */}
                    <td className="p-4 font-semibold text-brand-300">
                      {hotel.destination}
                    </td>

                    {/* Price */}
                    <td className="p-4 font-bold text-white">
                      {formatCurrency(hotel.price)}
                    </td>

                    {/* Rating */}
                    <td className="p-4">
                      <div className="flex items-center space-x-1 text-ratingGold">
                        <Star className="w-3.5 h-3.5 fill-ratingGold" />
                        <span className="font-bold text-white">{Number(hotel.rating).toFixed(1)}</span>
                        <span className="text-gray-500">({hotel.reviewCount})</span>
                      </div>
                    </td>

                    {/* Star Rating */}
                    <td className="p-4 font-semibold text-gray-300">
                      {hotel.starRating || 5} Stars
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold capitalize bg-emerald-950 text-emerald-400 border border-emerald-800">
                        {hotel.status || 'Active'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link
                          to={`/hotels/${hotel._id}`}
                          target="_blank"
                          className="p-1.5 text-gray-400 hover:text-white hover:bg-surface-admin rounded-lg transition-colors"
                          title="View on Customer Site"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/admin/hotels/${hotel._id}/edit`}
                          className="p-1.5 text-gray-400 hover:text-brand-400 hover:bg-surface-admin rounded-lg transition-colors"
                          title="Edit Hotel Details"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(hotel._id, hotel.name)}
                          className="p-1.5 text-gray-400 hover:text-dangerRed hover:bg-rose-950/40 rounded-lg transition-colors"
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
