import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Plus,
  Compass,
  Hotel,
  Image as ImageIcon,
  Lock,
  Globe,
  Trash2,
  ArrowRight,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { useTravelList } from '../context/TravelListContext';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/EmptyState';
import { formatDate } from '../utils/formatters';

const TravelList = () => {
  const { travelLists, loading, createTravelList, deleteTravelList } = useTravelList();
  const { user } = useAuth();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [coverPhoto, setCoverPhoto] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    const created = await createTravelList({
      name: name.trim(),
      description: description.trim(),
      coverPhoto: coverPhoto.trim() || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
      isPublic,
    });
    setSubmitting(false);
    if (created) {
      setName('');
      setDescription('');
      setCoverPhoto('');
      setIsCreateModalOpen(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-borderLight">
        <div>
          <div className="flex items-center space-x-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Bookmark className="w-4 h-4" />
            <span>Personal Travel Lists</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-content-primary">
            My Travel List
          </h1>
          <p className="text-xs sm:text-sm text-content-secondary mt-1">
            Save places, stays and memories for your next adventure.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New List</span>
        </button>
      </div>

      {/* Feature Explainer Banner */}
      <div className="bg-brand-50/70 p-5 rounded-2xl border border-brand-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-content-secondary">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center flex-shrink-0 font-bold">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-content-primary block">Favourite Places</span>
            <span>Destinations you want to visit</span>
          </div>
        </div>
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center flex-shrink-0 font-bold">
            <Hotel className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-content-primary block">Favourite Hotels</span>
            <span>Stays personally saved</span>
          </div>
        </div>
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center flex-shrink-0 font-bold">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-content-primary block">Travel Photos</span>
            <span>Moments & inspirations collected</span>
          </div>
        </div>
      </div>

      {/* Lists Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-surface rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : travelLists.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Start your travel list"
          description="Save places, hotels, and photos for your upcoming vacations across Punjab and Himachal Pradesh."
          actionText="Explore Destinations"
          onActionClick={() => window.location.assign('/destinations')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {travelLists.map((list) => {
            const placesCount = list.items?.filter((i) => i.category === 'Favourite Places' || i.itemType === 'destination' || i.itemType === 'place').length || 0;
            const hotelsCount = list.items?.filter((i) => i.category === 'Favourite Hotels' || i.itemType === 'hotel').length || 0;
            const photosCount = list.items?.filter((i) => i.category === 'Travel Photos' || i.itemType === 'photo').length || 0;

            return (
              <div
                key={list._id}
                className="group bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Cover Photo */}
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={list.coverPhoto || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'}
                    alt={list.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/40 backdrop-blur-md text-white flex items-center space-x-1">
                      {list.isPublic ? <Globe className="w-3 h-3 text-emerald-400" /> : <Lock className="w-3 h-3 text-amber-400" />}
                      <span>{list.isPublic ? 'Public' : 'Private'}</span>
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm(`Delete travel list "${list.name}"?`)) {
                        deleteTravelList(list._id);
                      }
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/35 hover:bg-white text-white hover:text-dangerRed backdrop-blur-md transition-colors"
                    title="Delete List"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-lg font-bold truncate drop-shadow">{list.name}</h3>
                    <p className="text-xs text-gray-200 line-clamp-1 opacity-90">{list.description || 'Custom Travel Collection'}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div className="grid grid-cols-3 gap-2 text-center text-xs py-2 bg-surface rounded-xl border border-borderLight">
                    <div>
                      <span className="font-bold text-content-primary block">{placesCount}</span>
                      <span className="text-[10px] text-content-secondary">Places</span>
                    </div>
                    <div className="border-x border-borderLight">
                      <span className="font-bold text-content-primary block">{hotelsCount}</span>
                      <span className="text-[10px] text-content-secondary">Hotels</span>
                    </div>
                    <div>
                      <span className="font-bold text-content-primary block">{photosCount}</span>
                      <span className="text-[10px] text-content-secondary">Photos</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-[11px] text-content-muted flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(list.createdAt)}
                    </span>
                    <Link
                      to={`/travel-list/${list._id}`}
                      className="inline-flex items-center space-x-1 font-semibold text-brand-600 hover:text-brand-700"
                    >
                      <span>View List</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create New List Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-borderLight space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-borderLight">
              <h3 className="text-lg font-bold text-content-primary">Create Travel List</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-xs text-content-muted hover:text-content-primary font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">List Name</label>
                <input
                  type="text"
                  placeholder="e.g. Himachal Trip, Punjab Weekend, Places to Visit 2027"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Description (Optional)</label>
                <textarea
                  rows="2"
                  placeholder="What is this trip plan about?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Cover Photo URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={coverPhoto}
                  onChange={(e) => setCoverPhoto(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1.5">Privacy</label>
                <div className="flex items-center space-x-4 text-xs">
                  <label className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="list-privacy"
                      checked={isPublic}
                      onChange={() => setIsPublic(true)}
                      className="text-brand-600"
                    />
                    <Globe className="w-3.5 h-3.5 text-content-secondary" />
                    <span>Public</span>
                  </label>
                  <label className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="list-privacy"
                      checked={!isPublic}
                      onChange={() => setIsPublic(false)}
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
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-content-secondary hover:text-content-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-semibold bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors shadow-sm disabled:opacity-50"
                >
                  {submitting ? 'Creating...' : 'Create List'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelList;
