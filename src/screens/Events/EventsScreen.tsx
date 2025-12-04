import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../contexts';
import { colors, fonts, images } from '../../assets';
import { SafeAreaView } from 'react-native-safe-area-context';
import { activeopacity, getHeight, getWidth } from '../../constants';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleFavorite as toggleFavoriteAction } from '../../store/slices/favoritesSlice';
import { fetchEvents } from '../../store/slices/eventsSlice';
import { styles } from './EventsScreen.styles';

interface Event {
  id: string;
  title: string;
  date: string;
  price: string;
  location: string;
  image: ImageSourcePropType | { uri: string };
  tags: string[];
  isFavorite?: boolean;
}

// Static events data based on the design
const EVENTS_DATA: Event[] = [
  {
    id: '1',
    title: 'ADICTO: Berlin Festival',
    date: '24.02.2022 – 26.02.2022',
    price: '€30 – €100',
    location: 'Berlin, Germany',
    image: images.listone,
    tags: ['Workshop', 'Bachata'],
    isFavorite: true,
  },
  {
    id: '2',
    title: 'Bachata: Open level',
    date: '27.02.2022 @8pm',
    price: '€12',
    location: 'Berlin, Germany',
    image: images.list2,
    tags: ['Course', 'Bachata'],
    isFavorite: false,
  },
  {
    id: '3',
    title: 'SSD Rovinj 2022',
    date: '07.06.2022 – 13.06.2022',
    price: '€65 – €450',
    location: 'Rovinj, Croatia',
    image: images.list3,
    tags: ['Festival', 'Bachata'],
    isFavorite: false,
  },
  {
    id: '4',
    title: 'Berlin Sensual Nights',
    date: '29.02.2022 | 21:00 – 04:00',
    price: '€30 – €100',
    location: 'Berlin, Germany',
    image: images.list4,
    tags: ['Party', 'Bachata', 'Salsa', 'Kizz'],
    isFavorite: true,
  },
  {
    id: '5',
    title: 'Salsa & Bachata Night',
    date: '05.03.2022 | 19:00 – 01:00',
    price: '€7',
    location: 'Berlin, Germany',
    image: images.list5,
    tags: ['Course', 'Party', 'Bachata', 'Salsa'],
    isFavorite: false,
  },
  {
    id: '6',
    title: 'Soda Social Club – Salsa, Bachata, ...',
    date: '06.03.2022 | 19:00 – 02:00',
    price: '€8',
    location: 'Berlin, Germany',
    image: images.list6,
    tags: ['Party', 'Bachata', 'Salsa', 'Kiz'],
    isFavorite: false,
  },
  {
    id: '7',
    title: 'Berlin Sensual Nights',
    date: '29.02.2022 | 21:00 – 04:00',
    price: '€30 – €100',
    location: 'Berlin, Germany',
    image: images.list4,
    tags: ['Party', 'Bachata', 'Salsa', 'Kizz'],
    isFavorite: true,
  },
  {
    id: '8',
    title: 'Salsa & Bachata Night',
    date: '05.03.2022 | 19:00 – 01:00',
    price: '€7',
    location: 'Berlin, Germany',
    image: images.list5,
    tags: ['Course', 'Party', 'Bachata', 'Salsa'],
    isFavorite: false,
  },
  {
    id: '9',
    title: 'Soda Social Club – Salsa, Bachata, ...',
    date: '06.03.2022 | 19:00 – 02:00',
    price: '€8',
    location: 'Berlin, Germany',
    image: images.list6,
    tags: ['Party', 'Bachata', 'Salsa', 'Kiz'],
    isFavorite: false,
  },
];

const EventsScreen: React.FC = () => {
  const { theme } = useTheme();
  const dispatch = useAppDispatch();
  const favoriteItems = useAppSelector(state => state.favorites.items);
  const { items: apiEvents, isLoading, error } = useAppSelector(state => state.events);
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  const authToken = useAppSelector(state => state.auth.token);
  const [refreshing, setRefreshing] = useState(false);

  // Use static data as fallback or when not authenticated
  const displayEvents = apiEvents.length > 0 ? apiEvents.map(event => ({
    ...event,
    image: event.image ? { uri: event.image } : images.listone,
  })) : EVENTS_DATA;

  useEffect(() => {
    // Fetch events from API only if authenticated with token
    if (isAuthenticated && authToken) {
      console.log('Fetching events from API with token...');
      dispatch(fetchEvents()).unwrap()
        .then(() => {
          console.log('Events fetched successfully');
          console.log('Events List (JSON):', JSON.stringify(apiEvents, null, 2));
        })
        .catch(err => console.error('Failed to fetch events:', err));
    } else {
      console.log('Not authenticated or no token available, using static data');
    }
  }, [dispatch, isAuthenticated, authToken]);

  // Log displayEvents whenever it changes
  useEffect(() => {
    console.log('=== DISPLAY EVENTS (JSON) ===');
    console.log(JSON.stringify(displayEvents, null, 2));
    console.log('=== TOTAL EVENTS: ' + displayEvents.length + ' ===');
  }, [displayEvents]);

  const onRefresh = async () => {
    if (isAuthenticated && authToken) {
      setRefreshing(true);
      console.log('Refreshing events...');
      try {
        await dispatch(fetchEvents()).unwrap();
        console.log('Events refreshed successfully');
      } catch (err) {
        console.error('Failed to refresh events:', err);
      } finally {
        setRefreshing(false);
      }
    }
  };

  const handleToggleFavorite = (event: Event) => {
    dispatch(toggleFavoriteAction(event));
  };

  const isEventFavorited = (eventId: string) => {
    return favoriteItems.some(item => item.id === eventId);
  };

  // Only show full-screen loading on initial load, not on refresh
  if (isLoading && !refreshing && apiEvents.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.green} />
        <Text style={styles.loadingText}>Loading events...</Text>
      </View>
    );
  }

  // Show error message if API fails but continue with static data
  if (error && !isLoading) {
    console.warn('API Error (using static data):', error);
  }

  const renderEventItem = ({ item, index }: { item: Event; index: number }) => (
    <TouchableOpacity
      activeOpacity={activeopacity}
      style={[
        styles.eventCard,
        { marginBottom: index === displayEvents.length - 1 ? getHeight(50) : getHeight(10) },
      ]}
    >
      <Image source={item.image} style={styles.eventImage} />
      <View style={styles.eventContent}>
        <View style={styles.titleRow}>
          <Text style={styles.titleText} numberOfLines={1}>
            {item.title}
          </Text>
          <Image style={styles.arrowIcon} source={images.arrowright} />
        </View>
        <View style={styles.metaRow}>
          <View>
            <Text style={styles.dateText}>{item.date}</Text>
            <Text style={styles.priceText}>{item.price}</Text>
          </View>
          <Text style={styles.locationText}>{item.location}</Text>
        </View>
        <View style={styles.bottomRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, flexWrap: 'wrap' }}>
            {item.tags.map((tag, idx) => (
              <View key={idx} style={styles.tagPill}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity activeOpacity={activeopacity}>
              <Image style={styles.actionIcon} source={images.share} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={activeopacity} onPress={() => handleToggleFavorite(item)}>
              <Image
                style={styles.actionIcon}
                source={isEventFavorited(item.id) ? images.liked : images.unliked}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <Text style={styles.helloText}>Hello Renzo!</Text>
        <Text style={styles.subtitleText}>Are you ready to dance?</Text>
      </SafeAreaView>
      <View style={styles.listBackground}>
        <FlatList
          data={displayEvents}
          renderItem={renderEventItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      </View>
    </View>
  );
};

export default EventsScreen;
