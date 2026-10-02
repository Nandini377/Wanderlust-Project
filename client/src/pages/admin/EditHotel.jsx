import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Hotel, Sparkles, MapPin, Check, Plus, Trash2 } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAdminTheme } from '../../context/AdminThemeContext';

const EditHotel = () => {
  const { id } = useParams();
  const { isDark } = useAdminTheme();
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    destination: '',
    location: '',
    address: '',
    description: '',
    price: 0,
    originalPrice: 0,
    starRating: 5,
    amenities: [],
    images: [],
    imageUrlInput: '',
    featured: false,
    topRated: false,
    badges: '',
    status: 'active',
  });

  const allAmenities = [
    'Free Wi-Fi',
    'Swimming Pool',
    'Breakfast Included',
    'Parking',
    'Air Conditioning',
    'Beachfront',
    'Spa',
    'Restaurant',
    'Gym',
    'Room Service',
    'Airport Shuttle',
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [hotelRes, destRes] = await Promise.all([
          api.get(`/hotels/${id}`),
          api.get('/destinations'),
        ]);

        const h = hotelRes.data.data;
        setDestinations(destRes.data.data || []);
        setFormData({
          name: h.name || '',
          destination: h.destination || '',
          location: h.location || '',
          address: h.address || '',
          description: h.description || '',
          price: h.price || 0,
          originalPrice: h.originalPrice || 0,
          starRating: h.starRating || 5,
          amenities: h.amenities || [],
          images: h.images || [],
          imageUrlInput: '',
          featured: Boolean(h.featured),
          topRated: Boolean(h.topRated),
          badges: Array.isArray(h.badges) ? h.badges.join(', ') : h.badges || '',
          status: h.status || 'active',
        });
      } catch (err) {
        console.error('Failed to load hotel details:', err.message);
        toastError('Failed to load hotel details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAmenityToggle = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const handleAddImageUrl = () => {
    if (!formData.imageUrlInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, prev.imageUrlInput.trim()],
      imageUrlInput: '',
    }));
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.destination || !formData.price) {
      toastError('Please fill in hotel name, destination, and rate');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        name: formData.name,
        destination: formData.destination,
        location: formData.location,
        address: formData.address,
        description: formData.description,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice),
        starRating: Number(formData.starRating),
        amenities: formData.amenities,
        images: formData.images,
        featured: formData.featured,
        topRated: formData.topRated,
        badges: formData.badges.split(',').map((b) => b.trim()).filter(Boolean),
        status: formData.status,
      };

      await api.put(`/hotels/${id}`, payload);
      success('Hotel information updated successfully!');
      navigate('/admin/hotels');
    } catch (err) {
      toastError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <div className="w-10 h-10 border-4 border-[#075E54] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className={isDark ? 'text-gray-400' : 'text-slate-500'}>Loading hotel information...</p>
      </div>
    );
  }

  return (
    <div
      className={`max-w-4xl mx-auto space-y-6 pb-16 transition-colors duration-200 ${
        isDark ? 'text-gray-200' : 'text-slate-800'
      }`}
    >
      <div className="flex items-center space-x-3">
        <Link
          to="/admin/hotels"
          className={`p-2 rounded-lg border transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34] text-gray-400 hover:text-white'
              : 'bg-white border-slate-200 text-slate-500 hover:text-[#075E54] shadow-sm'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#043F39]'}`}>
            Edit Hotel
          </h2>
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
            Editing: {formData.name}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <Hotel className="w-4 h-4 mr-2 text-[#075E54]" />
            Property Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Hotel Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                Destination *
              </label>
              <select
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              >
                {destinations.map((d) => (
                  <option key={d._id} value={d.name}>
                    {d.name} ({d.country})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Location Area
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Star Rating
              </label>
              <select
                value={formData.starRating}
                onChange={(e) => setFormData({ ...formData, starRating: Number(e.target.value) })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              >
                <option value={5}>5 Star Luxury</option>
                <option value={4}>4 Star Premium</option>
                <option value={3}>3 Star Standard</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Full Physical Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Description
              </label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none resize-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Pricing & Visibility */}
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 mr-2 text-[#075E54]" />
            Rates & Status
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Nightly Rate (INR ₹)
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Original Rate (INR ₹)
              </label>
              <input
                type="number"
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Listing Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className={`text-xs font-bold uppercase block mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Badges (Comma-separated)
              </label>
              <input
                type="text"
                value={formData.badges}
                onChange={(e) => setFormData({ ...formData, badges: e.target.value })}
                className={`w-full text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
            </div>

            <div className="flex items-center space-x-6 pt-2 sm:col-span-2">
              <label className="flex items-center space-x-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 text-[#075E54] rounded focus:ring-[#075E54] accent-[#075E54]"
                />
                <span>Featured on Homepage</span>
              </label>

              <label className="flex items-center space-x-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.topRated}
                  onChange={(e) => setFormData({ ...formData, topRated: e.target.checked })}
                  className="w-4 h-4 text-[#075E54] rounded focus:ring-[#075E54] accent-[#075E54]"
                />
                <span>Top Rated Badge</span>
              </label>
            </div>
          </div>
        </div>

        {/* Amenities Selection */}
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <Check className="w-4 h-4 mr-2 text-[#075E54]" />
            Hotel Amenities
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {allAmenities.map((amenity) => {
              const selected = formData.amenities.includes(amenity);
              return (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => handleAmenityToggle(amenity)}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#075E54] border-[#075E54] text-white shadow-sm'
                      : isDark
                      ? 'bg-[#071014] border-[#1A2C34] text-gray-400 hover:text-white hover:border-[#0D806F]'
                      : 'bg-[#F8FAF9] border-slate-200 text-slate-600 hover:text-[#075E54] hover:border-[#0D806F]/40'
                  }`}
                >
                  <span>{amenity}</span>
                  {selected && <Check className="w-3.5 h-3.5 flex-shrink-0 text-[#F5B301]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Image URLs */}
        <div
          className={`p-6 sm:p-8 rounded-card border space-y-4 transition-colors ${
            isDark
              ? 'bg-[#0D1B20] border-[#1A2C34]'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3
            className={`text-base font-bold flex items-center border-b pb-3 ${
              isDark ? 'text-white border-[#1A2C34]' : 'text-[#043F39] border-slate-200'
            }`}
          >
            <MapPin className="w-4 h-4 mr-2 text-[#075E54]" />
            Gallery Images
          </h3>

          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="url"
                value={formData.imageUrlInput}
                onChange={(e) => setFormData({ ...formData, imageUrlInput: e.target.value })}
                placeholder="Add image URL..."
                className={`flex-1 text-sm p-2.5 rounded-input border focus:border-[#075E54] focus:outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071014] text-white border-[#1A2C34]'
                    : 'bg-[#F8FAF9] text-slate-900 border-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-4 py-2 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-xs rounded-btn transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add URL</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {formData.images.map((url, idx) => (
                <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-[#1A2C34] group">
                  <img src={url} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1.5 right-1.5 p-1 bg-rose-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    title="Remove Photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end space-x-4 pt-2">
          <Link
            to="/admin/hotels"
            className={`px-5 py-2.5 font-bold text-xs rounded-btn transition-colors ${
              isDark ? 'text-gray-400 hover:bg-[#0D1B20]' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-[#075E54] hover:bg-[#0D806F] text-white font-bold text-sm rounded-btn shadow-md transition-all disabled:opacity-50 active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Updating Hotel...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditHotel;
