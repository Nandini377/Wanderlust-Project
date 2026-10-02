import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Edit, X } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const AdminDestinations = () => {
  const { isDark } = useAdminTheme();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { success, error: toastError } = useToast();

  const [form, setForm] = useState({
    name: '',
    country: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1920&q=80',
    popular: true,
  });

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      const res = await api.get('/destinations');
      setDestinations(res.data.data);
    } catch (err) {
      console.error('Failed to load destinations:', err.message);
      toastError('Failed to load destinations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      name: '',
      country: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      heroImage: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1920&q=80',
      popular: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (dest) => {
    setEditingId(dest._id);
    setForm({
      name: dest.name,
      country: dest.country,
      description: dest.description,
      image: dest.image,
      heroImage: dest.heroImage || dest.image,
      popular: Boolean(dest.popular),
    });
    setModalOpen(true);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete destination "${name}"?`)) return;
    try {
      await api.delete(`/destinations/${id}`);
      setDestinations((prev) => prev.filter((d) => d._id !== id));
      success(`Destination "${name}" deleted.`);
    } catch (err) {
      toastError(err.message);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/destinations/${editingId}`, form);
        success(`Destination "${form.name}" updated!`);
      } else {
        await api.post('/destinations', form);
        success(`Destination "${form.name}" created!`);
      }
      setModalOpen(false);
      fetchDestinations();
    } catch (err) {
      toastError(err.message);
    }
  };

  return (
    <div className="space-y-6 pb-12 transition-colors duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
            Destinations Catalog
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
            Create and organize global vacation destinations and country hubs.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Destination</span>
        </button>
      </div>

      {/* Grid of Destinations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((dest) => (
          <div
            key={dest._id}
            className={`rounded-card overflow-hidden border flex flex-col justify-between transition-colors ${
              isDark
                ? 'bg-[#0D1B20] border-[#1A2C34]'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="relative aspect-[16/9] bg-gray-900">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="text-[10px] font-bold uppercase text-[#F5B301]">
                  {dest.country}
                </span>
                <h3 className="text-lg font-bold">{dest.name}</h3>
              </div>
              <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#043F39]/90 text-[#E8F5F1] border border-[#0D806F]/50">
                {dest.hotelCount || 0} Stays
              </span>
            </div>

            <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
              <p className={`text-xs line-clamp-2 leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                {dest.description}
              </p>

              <div
                className={`pt-2 border-t flex items-center justify-end space-x-2 ${
                  isDark ? 'border-[#1A2C34]' : 'border-slate-100'
                }`}
              >
                <button
                  onClick={() => openEditModal(dest)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isDark
                      ? 'text-gray-400 hover:text-[#A3D9C9] hover:bg-[#071014]'
                      : 'text-slate-500 hover:text-[#075E54] hover:bg-[#E8F5F1]'
                  }`}
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(dest._id, dest.name)}
                  className="p-1.5 text-gray-400 hover:text-dangerRed hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Destination Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div
            className={`rounded-card max-w-lg w-full p-6 border space-y-4 shadow-xl transition-colors ${
              isDark
                ? 'bg-[#0D1B20] border-[#1A2C34] text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div
              className={`flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-[#1A2C34]' : 'border-slate-200'
              }`}
            >
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
                {editingId ? 'Edit Destination' : 'Add New Destination'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className={`p-1 ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-800'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Destination Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="e.g. Bali"
                    className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#071014] text-white border-[#1A2C34]'
                        : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Country
                  </label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    required
                    placeholder="e.g. Indonesia"
                    className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#071014] text-white border-[#1A2C34]'
                        : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                  placeholder="Overview of landscape, culture, and travel appeal..."
                  className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none resize-none transition-colors ${
                    isDark
                      ? 'bg-[#071014] text-white border-[#1A2C34]'
                      : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              <div>
                <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Card Thumbnail Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  required
                  className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                    isDark
                      ? 'bg-[#071014] text-white border-[#1A2C34]'
                      : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              <div>
                <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Hero Header Image URL
                </label>
                <input
                  type="url"
                  value={form.heroImage}
                  onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                  className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                    isDark
                      ? 'bg-[#071014] text-white border-[#1A2C34]'
                      : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                  }`}
                />
              </div>

              <div
                className={`pt-2 flex items-center justify-end space-x-3 border-t ${
                  isDark ? 'border-[#1A2C34]' : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`px-4 py-2 text-xs font-bold rounded-btn transition-colors ${
                    isDark ? 'text-gray-400 hover:bg-[#071014]' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-xs rounded-btn shadow-sm cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Create Destination'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDestinations;
