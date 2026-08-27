import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const TravelListContext = createContext(null);

export const TravelListProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { success, error: toastError, info } = useToast();
  const [travelLists, setTravelLists] = useState([]);
  const [loading, setLoading] = useState(false);

  // Quick modal state for saving item from hotel/destination card
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null);

  const fetchTravelLists = useCallback(async () => {
    if (!isAuthenticated) {
      setTravelLists([]);
      return;
    }

    try {
      setLoading(true);
      const res = await api.get('/travel-lists');
      setTravelLists(res.data.data);
    } catch (err) {
      console.error('[TravelList] Failed to fetch lists:', err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchTravelLists();
  }, [fetchTravelLists]);

  const createTravelList = async ({ name, description, coverPhoto, isPublic }) => {
    if (!isAuthenticated) {
      info('Please sign in to create personal travel lists.');
      return null;
    }

    try {
      const res = await api.post('/travel-lists', { name, description, coverPhoto, isPublic });
      setTravelLists((prev) => [res.data.data, ...prev]);
      success(`Created travel list "${name}"`);
      return res.data.data;
    } catch (err) {
      toastError(err.message);
      return null;
    }
  };

  const updateTravelList = async (id, updateData) => {
    try {
      const res = await api.put(`/travel-lists/${id}`, updateData);
      setTravelLists((prev) =>
        prev.map((list) => (list._id === id ? res.data.data : list))
      );
      success('Travel list updated successfully');
      return res.data.data;
    } catch (err) {
      toastError(err.message);
      return null;
    }
  };

  const deleteTravelList = async (id) => {
    try {
      await api.delete(`/travel-lists/${id}`);
      setTravelLists((prev) => prev.filter((list) => list._id !== id));
      success('Travel list deleted');
      return true;
    } catch (err) {
      toastError(err.message);
      return false;
    }
  };

  const addItemToList = async (listId, itemData) => {
    if (!isAuthenticated) {
      info('Please sign in to save items to your travel list.');
      return false;
    }

    try {
      const res = await api.post(`/travel-lists/${listId}/items`, itemData);
      setTravelLists((prev) =>
        prev.map((list) => (list._id === listId ? res.data.data : list))
      );
      success(`Added "${itemData.title}" to travel list`);
      return true;
    } catch (err) {
      toastError(err.message);
      return false;
    }
  };

  const removeItemFromList = async (listId, itemId) => {
    try {
      const res = await api.delete(`/travel-lists/${listId}/items/${itemId}`);
      setTravelLists((prev) =>
        prev.map((list) => (list._id === listId ? res.data.data : list))
      );
      success('Removed from travel list');
      return true;
    } catch (err) {
      toastError(err.message);
      return false;
    }
  };

  const openTravelListModal = (item) => {
    if (!isAuthenticated) {
      info('Please sign in to save places or stays to your Travel List.');
      return;
    }
    setModalItem(item);
    setIsModalOpen(true);
  };

  const closeTravelListModal = () => {
    setIsModalOpen(false);
    setModalItem(null);
  };

  return (
    <TravelListContext.Provider
      value={{
        travelLists,
        loading,
        fetchTravelLists,
        createTravelList,
        updateTravelList,
        deleteTravelList,
        addItemToList,
        removeItemFromList,
        isModalOpen,
        modalItem,
        openTravelListModal,
        closeTravelListModal,
      }}
    >
      {children}
    </TravelListContext.Provider>
  );
};

export const useTravelList = () => {
  const context = useContext(TravelListContext);
  if (!context) {
    throw new Error('useTravelList must be used within a TravelListProvider');
  }
  return context;
};
