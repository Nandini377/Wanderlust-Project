import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Hotel, Sparkles } from 'lucide-react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const EditHotel = () => {
  const { id } = useParams();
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
        setDestinations(destRes.data.data);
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
          badges: Array.isArray(h.badges) ? h.badges.join(', ') : '',
          status: h.status || 'active',
        });
      } catch (err) {
        console.error('Failed to load hotel:', err.message);
        toastError('Failed to load hotel for editing');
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
      <div className="max-w-4xl mx-auto py-20 text-center text-gray-400">
        <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p>Loading hotel information...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16 text-gray-200">
      <div className="flex items-center space-x-3">
        <Link
          to="/admin/hotels"
          className="p-2 rounded-lg bg-surface-adminCard text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-black text-white">Edit Hotel</h2>
          <p className="text-xs text-gray-400">Editing: {formData.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-surface-adminBorder pb-3">
            <Hotel className="w-4 h-4 mr-2 text-brand-400" />
            Property Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Hotel Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Destination
              </label>
              <select
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              >
                {destinations.map((d) => (
                  <option key={d._id} value={d.name}>
                    {d.name} ({d.country})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Location Area
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Star Rating
              </label>
              <select
                value={formData.starRating}
                onChange={(e) => setFormData({ ...formData, starRating: Number(e.target.value) })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              >
                <option value={5}>5 Star Luxury</option>
                <option value={4}>4 Star Premium</option>
                <option value={3}>3 Star Standard</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Full Physical Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Description
              </label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-3 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white border-b border-surface-adminBorder pb-3">
            Rates & Badges
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Nightly Rate (INR ₹)
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Original Price (INR ₹)
              </label>
              <input
                type="number"
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1">
                Badges
              </label>
              <input
                type="text"
                value={formData.badges}
                onChange={(e) => setFormData({ ...formData, badges: e.target.value })}
                className="w-full bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <label className="flex items-center space-x-3 p-3 rounded-xl bg-surface-admin border border-surface-adminBorder cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500 accent-brand-600"
              />
              <span className="text-xs sm:text-sm font-semibold text-white">
                Feature on Homepage Top Rated
              </span>
            </label>

            <label className="flex items-center space-x-3 p-3 rounded-xl bg-surface-admin border border-surface-adminBorder cursor-pointer">
              <input
                type="checkbox"
                checked={formData.topRated}
                onChange={(e) => setFormData({ ...formData, topRated: e.target.checked })}
                className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500 accent-brand-600"
              />
              <span className="text-xs sm:text-sm font-semibold text-white">
                Tag as Top Rated Luxury
              </span>
            </label>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white border-b border-surface-adminBorder pb-3">
            Amenities
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allAmenities.map((amenity) => {
              const isChecked = formData.amenities.includes(amenity);
              return (
                <label
                  key={amenity}
                  className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs font-semibold transition-all ${
                    isChecked
                      ? 'bg-brand-950 border-brand-700 text-brand-300'
                      : 'bg-surface-admin border-surface-adminBorder text-gray-400 hover:text-white'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500 accent-brand-600"
                  />
                  <span>{amenity}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Gallery Images */}
        <div className="bg-surface-adminCard p-6 sm:p-8 rounded-card border border-surface-adminBorder space-y-4">
          <h3 className="text-base font-bold text-white border-b border-surface-adminBorder pb-3">
            Gallery Photos
          </h3>

          <div className="flex space-x-2">
            <input
              type="url"
              value={formData.imageUrlInput}
              onChange={(e) => setFormData({ ...formData, imageUrlInput: e.target.value })}
              placeholder="Add photo URL..."
              className="flex-grow bg-surface-admin text-sm text-white p-2.5 rounded-input border border-surface-adminBorder focus:border-brand-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="px-4 py-2.5 bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold rounded-btn transition-colors"
            >
              Add Photo
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {formData.images.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-video rounded-lg overflow-hidden border border-surface-adminBorder group"
              >
                <img src={img} alt="preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-1 right-1 bg-red-600/90 hover:bg-red-700 text-white p-1 rounded-md text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-4">
          <Link
            to="/admin/hotels"
            className="px-6 py-3 bg-surface-adminCard hover:bg-surface-admin text-gray-300 font-bold text-sm rounded-btn border border-surface-adminBorder transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm rounded-btn shadow-md transition-all disabled:opacity-50 flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Changes...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditHotel;
