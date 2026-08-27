import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Building,
  MapPin,
  IndianRupee,
  Star,
  CheckCircle2,
  Sparkles,
  Home as HomeIcon,
  ChevronRight,
  Trash2,
  Image as ImageIcon,
  Eye,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import api from '../api/axios';
import HotelCard from '../components/HotelCard';
import EmptyState from '../components/EmptyState';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

// Curated Indian travel photo presets for instant 1-click selection
const PHOTO_PRESETS = [
  {
    name: 'Rajasthan Haveli',
    url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Himalayan Cedar Chalet',
    url: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Goa Coastal Villa',
    url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Kerala Backwater Estate',
    url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Kashmir Alpine Lodge',
    url: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Rishikesh River Retreat',
    url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
  },
];

const POPULAR_DESTINATIONS = [
  { name: 'Amritsar', state: 'Punjab' },
  { name: 'Manali', state: 'Himachal Pradesh' },
  { name: 'Shimla', state: 'Himachal Pradesh' },
  { name: 'Jaipur', state: 'Rajasthan' },
  { name: 'Udaipur', state: 'Rajasthan' },
  { name: 'Goa', state: 'Goa' },
  { name: 'Kerala', state: 'Kerala' },
  { name: 'Srinagar', state: 'Jammu & Kashmir' },
  { name: 'Leh', state: 'Ladakh' },
  { name: 'Rishikesh', state: 'Uttarakhand' },
];

const AMENITY_OPTIONS = [
  'Free Wi-Fi',
  'Breakfast Included',
  'Swimming Pool',
  'Mountain View',
  'Palace Courtyard',
  'Air Conditioning',
  'Spa & Wellness',
  'Bonfire Nights',
  'Pet Friendly',
  'Riverfront',
];

const AddPersonalListing = () => {
  const { user } = useAuth();
  const { success, error: toastError } = useToast();
  const [activeTab, setActiveTab] = useState('add'); // 'add' | 'my-listings'
  const [personalListings, setPersonalListings] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    destination: 'Jaipur',
    city: '',
    state: 'Rajasthan',
    location: '',
    propertyType: 'Heritage Palaces',
    price: '',
    originalPrice: '',
    starRating: 4,
    rating: 4.8,
    image: PHOTO_PRESETS[0].url,
    amenities: ['Free Wi-Fi', 'Breakfast Included'],
    description: '',
    hostName: user?.name || '',
    hostPhone: user?.phone || '',
  });

  // Load personal listings from localStorage
  const loadPersonalListings = () => {
    try {
      const stored = localStorage.getItem('wanderlust_personal_listings');
      const list = stored ? JSON.parse(stored) : [];
      setPersonalListings(list);
    } catch (e) {
      setPersonalListings([]);
    }
  };

  useEffect(() => {
    loadPersonalListings();
  }, []);

  const handleDestinationChange = (destName) => {
    const found = POPULAR_DESTINATIONS.find((d) => d.name === destName);
    setFormData((prev) => ({
      ...prev,
      destination: destName,
      state: found ? found.state : prev.state,
    }));
  };

  const handleAmenityToggle = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);
      const updated = exists
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toastError('Please enter a property name.');
      return;
    }
    if (!formData.price || Number(formData.price) <= 0) {
      toastError('Please enter a valid nightly price in ₹ INR.');
      return;
    }
    if (!formData.description.trim()) {
      toastError('Please provide a brief description of the property.');
      return;
    }

    try {
      setIsSubmitting(true);
      const newListingId = `personal-${Date.now()}`;
      const priceNum = Number(formData.price);
      const origPriceNum = formData.originalPrice ? Number(formData.originalPrice) : Math.round(priceNum * 1.25);

      const newListing = {
        _id: newListingId,
        id: newListingId,
        name: formData.name.trim(),
        destination: formData.destination,
        city: formData.city.trim() || formData.destination,
        state: formData.state,
        region: 'North India',
        location: formData.location.trim() || `${formData.destination}, ${formData.state}`,
        description: formData.description.trim(),
        price: priceNum,
        originalPrice: origPriceNum,
        rating: Number(formData.rating) || 4.8,
        reviewCount: 1,
        starRating: Number(formData.starRating) || 4,
        propertyType: formData.propertyType,
        amenities: formData.amenities,
        image: formData.image,
        images: [formData.image, PHOTO_PRESETS[1].url],
        badges: ['Personal Listing', 'Verified Host'],
        isPersonal: true,
        createdBy: user?.email || 'traveler@wanderlust.com',
        createdAt: new Date().toISOString(),
      };

      // 1. Save to wanderlust_personal_listings
      const existingPersonal = JSON.parse(localStorage.getItem('wanderlust_personal_listings') || '[]');
      const updatedPersonal = [newListing, ...existingPersonal];
      localStorage.setItem('wanderlust_personal_listings', JSON.stringify(updatedPersonal));

      // 2. Also prepend to wanderlust_hotels so it appears in the hotels catalog immediately!
      const existingHotels = JSON.parse(localStorage.getItem('wanderlust_hotels') || '[]');
      const updatedHotels = [newListing, ...existingHotels];
      localStorage.setItem('wanderlust_hotels', JSON.stringify(updatedHotels));

      setPersonalListings(updatedPersonal);
      success(`"${newListing.name}" has been listed successfully!`);

      // Reset form
      setFormData({
        name: '',
        destination: 'Jaipur',
        city: '',
        state: 'Rajasthan',
        location: '',
        propertyType: 'Heritage Palaces',
        price: '',
        originalPrice: '',
        starRating: 4,
        rating: 4.8,
        image: PHOTO_PRESETS[0].url,
        amenities: ['Free Wi-Fi', 'Breakfast Included'],
        description: '',
        hostName: user?.name || '',
        hostPhone: user?.phone || '',
      });

      // Switch to My Listings tab to view the newly created listing
      setActiveTab('my-listings');
    } catch (err) {
      toastError('Failed to save listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteListing = (listingId, listingName) => {
    if (!window.confirm(`Are you sure you want to remove "${listingName}" from your personal listings?`)) {
      return;
    }

    try {
      // Remove from personal listings
      const updatedPersonal = personalListings.filter((h) => h._id !== listingId);
      localStorage.setItem('wanderlust_personal_listings', JSON.stringify(updatedPersonal));
      setPersonalListings(updatedPersonal);

      // Remove from hotels store
      const existingHotels = JSON.parse(localStorage.getItem('wanderlust_hotels') || '[]');
      const updatedHotels = existingHotels.filter((h) => h._id !== listingId);
      localStorage.setItem('wanderlust_hotels', JSON.stringify(updatedHotels));

      success(`Listing "${listingName}" was removed.`);
    } catch (err) {
      toastError('Failed to remove listing.');
    }
  };

  return (
    <div className="space-y-10 pb-24">
      {/* 1. CINEMATIC HERO BANNER (Indian Heritage Hospitality Background) */}
      <section className="relative min-h-[360px] sm:min-h-[420px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-stone-950">
        {/* Heritage Courtyard Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />

        {/* Ambient Dark & Soft Contrast Overlays */}
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4 text-white py-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">Host on WanderLust</span>
          </nav>

          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-stone-950/60 backdrop-blur-md text-brand-gold text-xs font-bold uppercase tracking-widest border border-white/15 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Host & List Your Stay</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#FDFBF7] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            Add Your Personal Listing
          </h1>

          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto leading-relaxed drop-shadow">
            List your royal heritage haveli, mountain chalet, or coastal boutique villa. Your property will be instantly discoverable across India.
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTAINER & TABS */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-center space-x-3 border-b border-borderLight pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('add')}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'add'
                ? 'bg-stone-900 text-white shadow-sm'
                : 'text-content-secondary hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <PlusCircle className="w-4 h-4 text-brand-gold" />
            <span>Create New Listing</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('my-listings')}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'my-listings'
                ? 'bg-stone-900 text-white shadow-sm'
                : 'text-content-secondary hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <Building className="w-4 h-4 text-brand-gold" />
            <span>My Listings</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                activeTab === 'my-listings'
                  ? 'bg-stone-800 text-brand-gold'
                  : 'bg-stone-100 text-content-secondary'
              }`}
            >
              {personalListings.length}
            </span>
          </button>
        </div>

        {/* TAB 1: ADD NEW LISTING FORM */}
        {activeTab === 'add' && (
          <div className="bg-white/95 rounded-3xl p-6 sm:p-10 border border-borderLight shadow-elevated space-y-8">
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                Property Onboarding Form
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight mt-0.5">
                Property Details
              </h2>
              <p className="text-xs sm:text-sm text-content-secondary mt-1">
                Fill in the details below. Once submitted, your listing will be immediately active on WanderLust.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Property Name */}
              <div>
                <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                  Property Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Royal Haveli Heritage Resort & Spa"
                  className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>

              {/* Destination, City & State Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    Destination *
                  </label>
                  <select
                    value={formData.destination}
                    onChange={(e) => handleDestinationChange(e.target.value)}
                    className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold cursor-pointer"
                  >
                    {POPULAR_DESTINATIONS.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name} ({d.state})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    City / Local Area
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Old City, Amer Road"
                    className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    State
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="e.g. Rajasthan"
                    className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>
              </div>

              {/* Specific Street Address / Landmark */}
              <div>
                <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                  Complete Address or Landmark
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Near Hawa Mahal, Amer Road, Jaipur, Rajasthan"
                  className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>

              {/* Property Type & Tariffs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    Property Category *
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold cursor-pointer"
                  >
                    <option value="Heritage Palaces">Heritage Palaces & Havelis</option>
                    <option value="Luxury & Palaces">5-Star Luxury Resorts</option>
                    <option value="Mountain Stays">Himalayan Mountain Chalets</option>
                    <option value="Boutique Stays">Boutique Villas & Estates</option>
                    <option value="Budget Friendly">Hostels & Homestays</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    Nightly Price (₹ INR) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-content-muted font-bold">
                      ₹
                    </span>
                    <input
                      type="number"
                      required
                      min="500"
                      max="100000"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="e.g. 4999"
                      className="w-full bg-surface text-content-primary pl-8 p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    Original Price (₹ INR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-content-muted font-bold">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="500"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      placeholder="e.g. 6499"
                      className="w-full bg-surface text-content-primary pl-8 p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>
                </div>
              </div>

              {/* Photo Selector with Presets + Custom URL */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block">
                  Property Primary Photo *
                </label>

                {/* Preset Chips */}
                <div>
                  <span className="text-[11px] text-content-muted block mb-2">
                    Select a curated theme photo or paste a custom image URL:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                    {PHOTO_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => setFormData({ ...formData, image: preset.url })}
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all group text-left ${
                          formData.image === preset.url
                            ? 'border-brand-gold ring-2 ring-brand-gold/30 scale-102'
                            : 'border-borderLight hover:border-brand-gold/60 opacity-85 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                          <span className="text-[10px] font-bold text-white leading-tight">
                            {preset.name}
                          </span>
                        </div>
                        {formData.image === preset.url && (
                          <div className="absolute top-1 right-1 w-4 h-4 bg-brand-gold rounded-full flex items-center justify-center text-white">
                            ✓
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Photo URL Input */}
                <div className="flex items-center space-x-3 pt-1">
                  <div className="relative flex-1">
                    <ImageIcon className="w-4 h-4 text-content-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-surface text-content-primary pl-10 p-3 rounded-xl border border-borderLight text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>
                </div>

                {/* Live Preview Box */}
                {formData.image && (
                  <div className="flex items-center space-x-4 p-3 bg-stone-50 rounded-2xl border border-stone-200">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-20 h-16 rounded-xl object-cover border border-stone-300"
                    />
                    <div>
                      <p className="text-xs font-bold text-content-primary">Photo Preview</p>
                      <p className="text-[11px] text-content-secondary">This image will appear on your listing card.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Amenities Checkboxes */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block">
                  Select Amenities & Features
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {AMENITY_OPTIONS.map((amenity) => {
                    const isSelected = formData.amenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => handleAmenityToggle(amenity)}
                        className={`flex items-center space-x-2 p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                          isSelected
                            ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                            : 'bg-surface text-content-secondary border-borderLight hover:border-brand-gold/50'
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[10px] ${
                          isSelected ? 'bg-brand-gold text-stone-950 font-black' : 'border border-stone-300'
                        }`}>
                          {isSelected ? '✓' : ''}
                        </span>
                        <span>{amenity}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                  Property Description & Experience *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your property, historical significance, local views, courtyard dining, and nearby attractions..."
                  className="w-full bg-surface text-content-primary p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>

              {/* Host Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    Host / Contact Name
                  </label>
                  <input
                    type="text"
                    value={formData.hostName}
                    onChange={(e) => setFormData({ ...formData, hostName: e.target.value })}
                    placeholder="e.g. Vikramaditya Singh"
                    className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-content-secondary uppercase tracking-wider block mb-1.5">
                    Contact Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.hostPhone}
                    onChange={(e) => setFormData({ ...formData, hostPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-surface text-content-primary p-3 sm:p-3.5 rounded-xl border border-borderLight text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-borderLight">
                <div className="flex items-center space-x-2 text-xs text-content-secondary">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>100% Free to list. Verified instant booking integration.</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-xl bg-brand-gold hover:bg-brand-gold-hover text-stone-950 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{isSubmitting ? 'Publishing Stay...' : 'Publish Property Listing'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: MY PERSONAL LISTINGS */}
        {activeTab === 'my-listings' && (
          <div className="bg-white/95 rounded-3xl p-6 sm:p-10 border border-borderLight shadow-elevated space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-borderLight">
              <div>
                <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                  Host Dashboard
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight mt-0.5">
                  My Active Listings ({personalListings.length})
                </h2>
                <p className="text-xs sm:text-sm text-content-secondary mt-1">
                  Properties you have published to WanderLust. They appear live in search and hotel listings.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('add')}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-stone-900 text-white font-bold text-xs shadow-sm hover:bg-stone-800 transition-all self-start sm:self-auto"
              >
                <PlusCircle className="w-4 h-4 text-brand-gold" />
                <span>Add Another Stay</span>
              </button>
            </div>

            {personalListings.length === 0 ? (
              <EmptyState
                icon={Building}
                title="You haven't added any listings yet."
                description="List your personal heritage haveli, vacation home, or mountain retreat to start welcoming travelers from across India."
                actionText="Create Your First Listing"
                actionLink="#add"
                onActionClick={() => setActiveTab('add')}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {personalListings.map((hotel) => (
                  <div key={hotel._id} className="relative group flex flex-col">
                    <HotelCard hotel={hotel} />

                    {/* Personal Listing Action Bar */}
                    <div className="mt-2.5 flex items-center justify-between px-2 text-xs">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 text-[11px]">
                        ● Live on WanderLust
                      </span>

                      <button
                        type="button"
                        onClick={() => handleDeleteListing(hotel._id, hotel.name)}
                        className="inline-flex items-center space-x-1 text-dangerRed hover:text-rose-700 font-bold p-1 rounded transition-colors cursor-pointer"
                        title="Remove listing"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddPersonalListing;
