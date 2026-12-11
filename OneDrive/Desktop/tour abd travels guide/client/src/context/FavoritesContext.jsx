import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from './AuthContext';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFavorites = async () => {
    if (!user) {
      setFavorites([]);
      return;
    }
    try {
      setLoading(true);
      const { data } = await API.get('/favorites');
      setFavorites(data.map(fav => fav.destination._id || fav.destination));
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [user]);

  const toggleFavorite = async (destinationId) => {
    if (!user) return { success: false, requireAuth: true };
    try {
      const { data } = await API.post('/favorites', { destinationId });
      if (data.isFavorite) {
        setFavorites(prev => [...prev, destinationId]);
      } else {
        setFavorites(prev => prev.filter(id => id !== destinationId));
      }
      return { success: true, isFavorite: data.isFavorite };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const isFavorite = (destinationId) => favorites.includes(destinationId);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, loading, fetchFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
