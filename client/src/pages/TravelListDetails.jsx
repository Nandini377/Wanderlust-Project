import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  ArrowLeft,
  Share2,
  Trash2,
  Edit,
  Plus,
  Compass,
  Hotel,
  Image as ImageIcon,
  MapPin,
  Calendar,
  Lock,
  Globe,
  ExternalLink,
} from 'lucide-react';
import api from '../api/axios';
import { useTravelList } from '../context/TravelListContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/formatters';

const TravelListDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { removeItemFromList, deleteTravelList, addItemToList, updateTravelList } = useTravelList();
  const { success, error: toastError } = useToast();

  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // New Item State
  const [itemTitle, setItemTitle] = useState('');
  const [itemLocation, setItemLocation] = useState('');
  const [itemImage, setItemImage] = useState('');
  const [itemCategory, setItemCategory] = useState('Favourite Places');
  const [itemNote, setItemNote] = useState('');

  // Edit List State
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editCover, setEditCover] = useState('');
  const [editPublic, setEditPublic] = useState(true);

  const fetchListDetails = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/travel-lists/${id}`);
      setList(res.data.data);
      setEditName(res.data.data.name);
      setEditDesc(res.data.data.description || '');
      setEditCover(res.data.data.coverPhoto || '');
      setEditPublic(res.data.data.isPublic);
    } catch (err) {
      console.error('Failed to load travel list:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListDetails();
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      success('Travel list link copied to clipboard!');
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${list?.name}"?`)) {
      const ok = await deleteTravelList(id);
      if (ok) navigate('/travel-list');
    }
  };

  const handleRemoveItem = async (itemId) => {
    await removeItemFromList(id, itemId);
    setList((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i._id !== itemId),
    }));
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!itemTitle.trim()) return;

    const itemData = {
      itemType: itemCategory === 'Favourite Hotels' ? 'hotel' : itemCategory === 'Travel Photos' ? 'photo' : 'place',
      title: itemTitle.trim(),
      location: itemLocation.trim(),
      image: itemImage.trim() || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80',
      category: itemCategory,
      note: itemNote.trim(),
    };

    await addItemToList(id, itemData);
    setIsAddItemOpen(false);
    setItemTitle('');
    setItemLocation('');
    setItemImage('');
    setItemNote('');
    fetchListDetails();
  };

  const handleUpdateList = async (e) => {
    e.preventDefault();
    if (!editName.trim()) return;

    await updateTravelList(id, {
      name: editName.trim(),
      description: editDesc.trim(),
      coverPhoto: editCover.trim(),
      isPublic: editPublic,
    });
    setIsEditOpen(false);
    fetchListDetails();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-6 animate-pulse">
        <div className="h-72 bg-surface rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="h-48 bg-surface rounded-2xl" />
          <div className="h-48 bg-surface rounded-2xl" />
          <div className="h-48 bg-surface rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!list) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Travel List Not Found</h2>
        <Link to="/travel-list" className="text-brand-600 font-semibold underline">
          Back to Travel Lists
        </Link>
      </div>
    );
  }

  const places = list.items?.filter((i) => i.category === 'Favourite Places' || i.itemType === 'place' || i.itemType === 'destination') || [];
  const hotels = list.items?.filter((i) => i.category === 'Favourite Hotels' || i.itemType === 'hotel') || [];
  const photos = list.items?.filter((i) => i.category === 'Travel Photos' || i.itemType === 'photo') || [];

  const filteredItems =
    activeCategory === 'All'
      ? list.items || []
      : (list.items || []).filter((i) => i.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      {/* Top Header & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <Link
          to="/travel-list"
          className="text-xs font-semibold text-brand-600 hover:underline flex items-center"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to My Travel Lists
        </Link>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditOpen(true)}
            className="p-2 rounded-xl bg-white border border-borderLight hover:bg-surface text-content-secondary text-xs font-semibold flex items-center space-x-1"
            title="Edit List"
          >
            <Edit className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-white border border-borderLight hover:bg-surface text-content-secondary text-xs font-semibold flex items-center space-x-1"
            title="Share List"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button
            onClick={handleDelete}
            className="p-2 rounded-xl bg-white border border-borderLight hover:bg-rose-50 text-dangerRed text-xs font-semibold flex items-center space-x-1"
            title="Delete List"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>

      {/* Hero Cover Card */}
      <div className="relative rounded-2xl overflow-hidden shadow-elevated bg-[#18162B] text-white p-6 sm:p-10 flex flex-col justify-between min-h-[260px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 filter blur-[0.5px]"
          style={{
            backgroundImage: `url('${list.coverPhoto || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80'}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18162B] via-[#18162B]/50 to-transparent" />

        <div className="relative z-10 space-y-2">
          <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-white/20 backdrop-blur-md text-white uppercase tracking-wider inline-flex items-center space-x-1">
            {list.isPublic ? <Globe className="w-3 h-3 text-emerald-400" /> : <Lock className="w-3 h-3 text-amber-400" />}
            <span>{list.isPublic ? 'Public Travel List' : 'Private Travel List'}</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{list.name}</h1>
          <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
            {list.description || 'Personal trip collection and inspirations for your journey.'}
          </p>
        </div>

        {/* Quick Stats Bar */}
        <div className="relative z-10 pt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-300">
          <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md">
            {places.length} Favourite Places
          </span>
          <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md">
            {hotels.length} Favourite Hotels
          </span>
          <span className="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md">
            {photos.length} Travel Photos
          </span>
          <button
            onClick={() => setIsAddItemOpen(true)}
            className="ml-auto px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-borderLight pb-3">
        {['All', 'Favourite Places', 'Favourite Hotels', 'Travel Photos'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-content-secondary hover:text-content-primary hover:bg-surface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-borderLight p-6 space-y-3">
          <p className="text-sm font-bold text-content-primary">No items saved in this category yet</p>
          <p className="text-xs text-content-secondary max-w-sm mx-auto">
            Browse hotels or destinations to save them to this list, or click Add Item above.
          </p>
          <button
            type="button"
            onClick={() => setIsAddItemOpen(true)}
            className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold hover:bg-brand-700 transition-colors shadow-sm"
          >
            Add Custom Place or Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-cardHover transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80'}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/50 backdrop-blur-md text-white">
                    {item.category || item.itemType}
                  </span>
                </div>
                <button
                  onClick={() => handleRemoveItem(item._id)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 hover:bg-white text-white hover:text-dangerRed backdrop-blur-md transition-colors"
                  title="Remove Item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-bold text-content-primary line-clamp-1">{item.title}</h3>
                  {item.location && (
                    <div className="flex items-center text-xs text-content-secondary mt-0.5">
                      <MapPin className="w-3 h-3 mr-1 text-brand-600" />
                      <span>{item.location}</span>
                    </div>
                  )}

                  {item.note && (
                    <div className="mt-2.5 p-2.5 bg-brand-50/60 rounded-xl border border-brand-100 text-xs text-content-primary">
                      <span className="font-semibold text-brand-700 block text-[10px] uppercase">My Note</span>
                      <p className="italic text-content-secondary mt-0.5 leading-relaxed">{item.note}</p>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-borderLight flex items-center justify-between text-[11px] text-content-muted">
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Added {formatDate(item.dateAdded)}
                  </span>

                  {item.hotelId && (
                    <Link
                      to={`/hotels/${item.hotelId._id || item.hotelId}`}
                      className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center space-x-0.5"
                    >
                      <span>View Hotel</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                  {item.destinationId && (
                    <Link
                      to={`/destinations/${item.destinationId._id || item.destinationId}`}
                      className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center space-x-0.5"
                    >
                      <span>View Destination</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Custom Item Modal */}
      {isAddItemOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-borderLight space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-borderLight">
              <h3 className="text-lg font-bold text-content-primary">Add Item to Travel List</h3>
              <button
                onClick={() => setIsAddItemOpen(false)}
                className="text-xs text-content-muted hover:text-content-primary font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Jogini Waterfall, Rohtang Pass, Snow Valley Resort"
                  value={itemTitle}
                  onChange={(e) => setItemTitle(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Location</label>
                <input
                  type="text"
                  placeholder="e.g. Manali, Himachal Pradesh"
                  value={itemLocation}
                  onChange={(e) => setItemLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Category</label>
                <select
                  value={itemCategory}
                  onChange={(e) => setItemCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                >
                  <option value="Favourite Places">Favourite Places</option>
                  <option value="Favourite Hotels">Favourite Hotels</option>
                  <option value="Travel Photos">Travel Photos</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Photo Image URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={itemImage}
                  onChange={(e) => setItemImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Personal Note</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Recommended by friend, visit at sunrise"
                  value={itemNote}
                  onChange={(e) => setItemNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600 resize-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddItemOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-content-secondary hover:text-content-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors shadow-sm"
                >
                  Add Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit List Details Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-borderLight space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-borderLight">
              <h3 className="text-lg font-bold text-content-primary">Edit Travel List</h3>
              <button
                onClick={() => setIsEditOpen(false)}
                className="text-xs text-content-muted hover:text-content-primary font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleUpdateList} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">List Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Description</label>
                <textarea
                  rows="2"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Cover Photo URL</label>
                <input
                  type="url"
                  value={editCover}
                  onChange={(e) => setEditCover(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1.5">Privacy</label>
                <div className="flex items-center space-x-4 text-xs">
                  <label className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="edit-privacy"
                      checked={editPublic}
                      onChange={() => setEditPublic(true)}
                      className="text-brand-600"
                    />
                    <Globe className="w-3.5 h-3.5 text-content-secondary" />
                    <span>Public</span>
                  </label>
                  <label className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="edit-privacy"
                      checked={!editPublic}
                      onChange={() => setEditPublic(false)}
                      className="text-brand-600"
                    />
                    <Lock className="w-3.5 h-3.5 text-content-secondary" />
                    <span>Private</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-content-secondary hover:text-content-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelListDetails;
