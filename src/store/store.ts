export { store } from './index';
export type { RootState, AppDispatch } from './index';
export { useAppDispatch, useAppSelector } from './hooks';
export { toggleFavorite, clearFavorites } from './slices/favoritesSlice';
export type { Event } from './slices/favoritesSlice';
