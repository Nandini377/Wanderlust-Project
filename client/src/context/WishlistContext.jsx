import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const { success, error: toastError, info } = useToast();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      return;
    }

    try {
      setLoading(true);
      const res = await api.get('/wishlist');
      setWishlist(res.data.data);
    } catch (err) {
      console.error('[Wishlist] Failed to fetch wishlist:', err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isInWishlist = useCallback(
    (hotelId) => {
      if (!hotelId) return false;
      return wishlist.some((item) => {
        const id = item.hotel?._id || item.hotel || item._id;
        return id.toString() === hotelId.toString();
      });
    },
    [wishlist]
  );

  const toggleWishlist = async (hotel) => {
    if (!isAuthenticated) {
      info('Please sign in to save stays to your wishlist.');
      return false;
    }

    const hotelId = hotel._id || hotel;
    const isSaved = isInWishlist(hotelId);

    try {
      if (isSaved) {
        await api.delete(`/wishlist/${hotelId}`);
        setWishlist((prev) =>
          prev.filter((item) => {
            const id = item.hotel?._id || item.hotel || item._id;
            return id.toString() !== hotelId.toString();
          })
        );
        success('Removed from wishlist');
      } else {
        const res = await api.post(`/wishlist/${hotelId}`);
        setWishlist((prev) => [res.data.data, ...prev]);
        success('Saved to your wishlist!');
      }
      return true;
    } catch (err) {
      toastError(err.message);
      return false;
    }
  };

  const clearAllWishlist = async () => {
    try {
      await api.delete('/wishlist');
      setWishlist([]);
      success('Wishlist cleared');
    } catch (err) {
      toastError(err.message);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        loading,
        isInWishlist,
        toggleWishlist,
        clearAllWishlist,
        refreshWishlist: fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
