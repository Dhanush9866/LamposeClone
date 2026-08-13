import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@staynest_favorite_properties_v1';

export const getFavorites = async (): Promise<string[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading favorites from AsyncStorage:', e);
    return [];
  }
};

export const addFavorite = async (propertyId: string): Promise<string[]> => {
  try {
    const favorites = await getFavorites();
    if (!favorites.includes(propertyId)) {
      const updated = [...favorites, propertyId];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return updated;
    }
    return favorites;
  } catch (e) {
    console.error('Error adding favorite:', e);
    return [];
  }
};

export const removeFavorite = async (propertyId: string): Promise<string[]> => {
  try {
    const favorites = await getFavorites();
    const updated = favorites.filter((id) => id !== propertyId);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error removing favorite:', e);
    return [];
  }
};

export const toggleFavorite = async (propertyId: string): Promise<{ favorites: string[]; isFav: boolean }> => {
  try {
    const favorites = await getFavorites();
    const isFav = favorites.includes(propertyId);
    if (isFav) {
      const updated = favorites.filter((id) => id !== propertyId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return { favorites: updated, isFav: false };
    } else {
      const updated = [...favorites, propertyId];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return { favorites: updated, isFav: true };
    }
  } catch (e) {
    console.error('Error toggling favorite:', e);
    return { favorites: [], isFav: false };
  }
};

export const clearFavorites = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(FAVORITES_KEY);
  } catch (e) {
    console.error('Error clearing favorites:', e);
  }
};
