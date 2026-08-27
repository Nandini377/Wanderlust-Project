import React, { useState } from 'react';
import { useTravelList } from '../context/TravelListContext';
import { Bookmark, Plus, X, Check, Lock, Globe } from 'lucide-react';

const TravelListModal = () => {
  const { isModalOpen, modalItem, closeTravelListModal, travelLists, createTravelList, addItemToList } = useTravelList();
  const [selectedListId, setSelectedListId] = useState('');
  const [category, setCategory] = useState('Favourite Places');
  const [note, setNote] = useState('');
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [newListDesc, setNewListDesc] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (!isModalOpen || !modalItem) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    let targetListId = selectedListId;

    if (isCreatingNew) {
      if (!newListName.trim()) {
        setSubmitting(false);
        return;
      }
      const newList = await createTravelList({
        name: newListName.trim(),
        description: newListDesc.trim(),
        coverPhoto: modalItem.image || modalItem.images?.[0] || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
        isPublic,
      });
      if (newList) {
        targetListId = newList._id;
      } else {
        setSubmitting(false);
        return;
      }
    }

    if (!targetListId && travelLists.length > 0) {
      targetListId = travelLists[0]._id;
    }

    if (!targetListId) {
      setSubmitting(false);
      return;
    }

    const itemData = {
      itemType: modalItem.type || (modalItem.price ? 'hotel' : 'destination'),
      title: modalItem.name || modalItem.title,
      location: modalItem.location || `${modalItem.state || ''}, ${modalItem.country || 'India'}`.replace(/^,\s*/, ''),
      image: modalItem.images?.[0] || modalItem.image,
      hotelId: modalItem.price ? modalItem._id : undefined,
      destinationId: !modalItem.price ? modalItem._id : undefined,
      category: modalItem.price ? 'Favourite Hotels' : category,
      note: note.trim(),
    };

    const success = await addItemToList(targetListId, itemData);
    setSubmitting(false);
    if (success) {
      closeTravelListModal();
      setIsCreatingNew(false);
      setNewListName('');
      setNote('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-content-primary/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-borderLight relative">
        <button
          onClick={closeTravelListModal}
          className="absolute top-4 right-4 p-2 text-content-muted hover:text-content-primary rounded-full hover:bg-surface transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-content-primary">Save to Personal Travel List</h3>
            <p className="text-xs text-content-secondary">Collect places, stays, and memories for trips</p>
          </div>
        </div>

        {/* Item preview */}
        <div className="flex items-center space-x-3 p-3 bg-surface rounded-xl border border-borderLight mb-5">
          <img
            src={modalItem.images?.[0] || modalItem.image || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=400&q=80'}
            alt={modalItem.name || modalItem.title}
            className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-content-primary text-sm truncate">{modalItem.name || modalItem.title}</h4>
            <p className="text-xs text-content-secondary truncate">{modalItem.location || modalItem.state || 'India'}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          {!isCreatingNew ? (
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-content-primary">Select Travel List</label>
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(true)}
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New List</span>
                </button>
              </div>

              {travelLists.length === 0 ? (
                <div className="text-center py-4 bg-surface rounded-xl border border-borderLight">
                  <p className="text-xs text-content-secondary mb-2">No personal travel lists yet.</p>
                  <button
                    type="button"
                    onClick={() => setIsCreatingNew(true)}
                    className="text-xs font-semibold px-3 py-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors"
                  >
                    Create Your First List
                  </button>
                </div>
              ) : (
                <select
                  value={selectedListId || (travelLists[0]?._id ?? '')}
                  onChange={(e) => setSelectedListId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-borderLight rounded-xl text-sm text-content-primary focus:outline-none focus:border-brand-600"
                >
                  {travelLists.map((list) => (
                    <option key={list._id} value={list._id}>
                      {list.name} ({list.items?.length || 0} saved)
                    </option>
                  ))}
                </select>
              )}
            </div>
          ) : (
            <div className="p-4 bg-brand-50/60 rounded-xl border border-brand-200 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">Create New List</span>
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(false)}
                  className="text-xs text-content-secondary hover:text-content-primary underline"
                >
                  Choose Existing
                </button>
              </div>
              <input
                type="text"
                placeholder="e.g. Himachal Trip 2026, Punjab Weekend"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-borderLight rounded-lg text-sm text-content-primary focus:outline-none focus:border-brand-600"
              />
              <input
                type="text"
                placeholder="Short description (optional)"
                value={newListDesc}
                onChange={(e) => setNewListDesc(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-borderLight rounded-lg text-sm text-content-primary focus:outline-none focus:border-brand-600"
              />
              <div className="flex items-center space-x-4 text-xs">
                <label className="flex items-center space-x-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="privacy"
                    checked={isPublic}
                    onChange={() => setIsPublic(true)}
                    className="text-brand-600"
                  />
                  <Globe className="w-3.5 h-3.5 text-content-secondary" />
                  <span className="text-content-primary">Public</span>
                </label>
                <label className="flex items-center space-x-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="privacy"
                    checked={!isPublic}
                    onChange={() => setIsPublic(false)}
                    className="text-brand-600"
                  />
                  <Lock className="w-3.5 h-3.5 text-content-secondary" />
                  <span className="text-content-primary">Private</span>
                </label>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-content-primary mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-borderLight rounded-xl text-sm text-content-primary focus:outline-none focus:border-brand-600"
            >
              <option value="Favourite Places">Favourite Places</option>
              <option value="Favourite Hotels">Favourite Hotels</option>
              <option value="Travel Photos">Travel Photos</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-content-primary mb-1">Personal Note (Optional)</label>
            <textarea
              rows="2"
              placeholder="e.g. Visit early morning, try the hot apple cider"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-borderLight rounded-xl text-sm text-content-primary focus:outline-none focus:border-brand-600 resize-none"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={closeTravelListModal}
              className="px-4 py-2 text-sm text-content-secondary hover:text-content-primary rounded-xl font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || (!isCreatingNew && travelLists.length === 0)}
              className="px-5 py-2 text-sm bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-colors shadow-sm disabled:opacity-50"
            >
              {submitting ? 'Saving...' : 'Save to List'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TravelListModal;
