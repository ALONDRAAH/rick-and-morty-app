import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@favorites';

export const getFavorites = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error leyendo favoritos', e);
    return [];
  }
};

export const saveFavorites = async (favorites) => {
  try {
    const jsonValue = JSON.stringify(favorites);
    await AsyncStorage.setItem(FAVORITES_KEY, jsonValue);
  } catch (e) {
    console.error('Error guardando favoritos', e);
  }
};

export const addFavorite = async (character) => {
  const favorites = await getFavorites();
  if (!favorites.find((fav) => fav.id === character.id)) {
    favorites.push(character);
    await saveFavorites(favorites);
  }
};

export const removeFavorite = async (characterId) => {
  let favorites = await getFavorites();
  favorites = favorites.filter((fav) => fav.id !== characterId);
  await saveFavorites(favorites);
};

export const isFavorite = async (characterId) => {
  const favorites = await getFavorites();
  return favorites.some((fav) => fav.id === characterId);
};
