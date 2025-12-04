import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ImageSourcePropType } from 'react-native';

export interface Event {
  id: string;
  title: string;
  date: string;
  price: string;
  location: string;
  image: ImageSourcePropType | { uri: string };
  tags: string[];
  isFavorite?: boolean;
}

interface FavoritesState {
  items: Event[];
}

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Event>) => {
      const existingIndex = state.items.findIndex(
        item => item.id === action.payload.id
      );
      
      if (existingIndex >= 0) {
        // Remove from favorites
        state.items.splice(existingIndex, 1);
      } else {
        // Add to favorites
        state.items.push({ ...action.payload, isFavorite: true });
      }
    },
    clearFavorites: state => {
      state.items = [];
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
