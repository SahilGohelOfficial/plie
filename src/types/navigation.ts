import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps as RNBottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

// Event type
export interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  dateRange?: string;
  price: string;
  location: string;
  image: any;
  categories: string[];
  isFavorite?: boolean;
}

// Bottom Tab Navigator
export type BottomTabParamList = {
  SearchTab: undefined;
  EventsTab: undefined;
  FavouritesTab: undefined;
  ProfileTab: undefined;
};

// Root Stack Navigator - Contains the tab navigator and modal screens
export type RootStackParamList = {
  Login: undefined;
  MainTabs: NavigatorScreenParams<BottomTabParamList>;
  EventDetail: { eventId: string };
};

// Screen props types
export type RootStackScreenProps<T extends keyof RootStackParamList> = 
  NativeStackScreenProps<RootStackParamList, T>;

export type BottomTabScreenProps<T extends keyof BottomTabParamList> = 
  CompositeScreenProps<
    RNBottomTabScreenProps<BottomTabParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
  >;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
