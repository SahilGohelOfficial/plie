import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from '../types/navigation';
import { useTheme } from '../contexts';
import { Image, ImageSourcePropType, Platform, Text, View } from 'react-native';

// Import screens
import SearchScreen from '../screens/Search/SearchScreen';
import EventsScreen from '../screens/Events/EventsScreen';
import FavouritesScreen from '../screens/Favourites/FavouritesScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import { getFontSize, getHeight, ScreenSize } from '../constants';
import { colors, fonts, images } from '../assets';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator<BottomTabParamList>();

// Reusable render function for tab bar icons
const renderTabIcon = (
  focused: boolean,
  iconSource: ImageSourcePropType,
  label: string,
) => (
  <SafeAreaView
    style={{
    //   marginBottom: getHeight(-30),
      width: ScreenSize.screenWidth / 4,
      justifyContent: 'center',
      alignItems: 'center',
    }}
  >
    <Image
      style={{
        tintColor: focused ? colors.black : colors.grey,
      }}
      source={iconSource}
    />
    <Text
      style={{
        fontFamily: fonts.GothicA1.Regular,
        fontSize: getFontSize(10),lineHeight: getFontSize(10),
        color: focused ? colors.black : `${colors.black}60`,
      }}
    >
      {label}
    </Text>
    {/* <SafeAreaView/> */}
  </SafeAreaView>
);

export const BottomTabNavigator: React.FC = () => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: theme.colors.iconActive,
        tabBarInactiveTintColor: theme.colors.iconInactive,
        tabBarStyle: {
          
          backgroundColor: theme.colors.cardBackground,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,

        //   paddingBottom: insets.bottom,
          paddingTop: 8,
        },
      }}
    >
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderTabIcon(focused, images.search, 'Search'),
        }}
      />
      <Tab.Screen
        name="EventsTab"
        component={EventsScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderTabIcon(focused, images.events, 'Events'),
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderTabIcon(focused, images.favourite, 'Favourites'),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderTabIcon(focused, images.profile, 'Profile'),
        }}
      />
    </Tab.Navigator>
  );
};
