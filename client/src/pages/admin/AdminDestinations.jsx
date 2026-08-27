import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Edit, MapPin, X, Save } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const AdminDestinations = () => {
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
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">Destinations Catalog</h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Create and organize global vacation destinations and country hubs.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm rounded-btn shadow-md transition-all self-start sm:self-auto"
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
            className="bg-surface-adminCard rounded-card overflow-hidden border border-surface-adminBorder flex flex-col justify-between"
          >
            <div className="relative aspect-[16/9] bg-gray-900">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="text-[10px] font-bold uppercase text-brand-300">
                  {dest.country}
                </span>
                <h3 className="text-lg font-bold">{dest.name}</h3>
              </div>
              <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-black/60 text-white border border-white/20">
                {dest.hotelCount || 0} Stays
              </span>
            </div>

            <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                {dest.description}
              </p>

              <div className="pt-2 border-t border-surface-adminBorder flex items-center justify-end space-x-2">
                <button
                  onClick={() => openEditModal(dest)}
                  className="p-1.5 text-gray-400 hover:text-brand-400 hover:bg-surface-admin rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(dest._id, dest.name)}
                  className="p-1.5 text-gray-400 hover:text-dangerRed hover:bg-rose-950/40 rounded-lg transition-colors"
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
          <div className="bg-surface-adminCard rounded-card max-w-lg w-full p-6 border border-surface-adminBorder space-y-4">
            <div className="flex items-center justify-between border-b border-surface-adminBorder pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingId ? 'Edit Destination' : 'Add New Destination'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                    Destination Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="e.g. Bali"
                    className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    required
                    placeholder="e.g. Indonesia"
                    className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                  placeholder="Overview of landscape, culture, and travel appeal..."
                  className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                  Card Thumbnail Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  required
                  className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                  Hero Header Image URL
                </label>
                <input
                  type="url"
                  value={form.heroImage}
                  onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                  className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end space-x-3 border-t border-surface-adminBorder">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-400 hover:bg-surface-admin rounded-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-btn shadow-sm"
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
