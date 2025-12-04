import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '../../contexts';
import { colors, images } from '../../assets';
import { SafeAreaView } from 'react-native-safe-area-context';
import { activeopacity, getHeight } from '../../constants';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleFavorite as toggleFavoriteAction, Event } from '../../store/slices/favoritesSlice';
import { styles } from './FavouritesScreen.styles';

const FavouritesScreen: React.FC = () => {
  const { theme } = useTheme();
  const dispatch = useAppDispatch();
  const favoriteItems = useAppSelector(state => state.favorites.items);

  const handleToggleFavorite = (event: Event) => {
    dispatch(toggleFavoriteAction(event));
  };

  const renderEventItem = ({ item, index }: { item: Event; index: number }) => (
    <TouchableOpacity
      activeOpacity={activeopacity}
      style={[styles.eventCard, { marginBottom: index === favoriteItems.length - 1 ? getHeight(40) : getHeight(10) }]}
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
          <View style={styles.tagList}>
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
              <Image style={styles.actionIcon} source={images.liked} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No Favourites Yet</Text>
      <Text style={styles.emptySubtitle}>You haven't added any events to your favourites yet.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <Text style={styles.helloText}>Hello Renzo!</Text>
        <Text style={styles.subtitleText}>Are you ready to dance?</Text>
      </SafeAreaView>
      <View style={styles.listBackground}>
        <FlatList
          data={favoriteItems}
          renderItem={renderEventItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          ListEmptyComponent={renderEmptyState}
        />
      </View>
    </View>
  );
};

export default FavouritesScreen;
