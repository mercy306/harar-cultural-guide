import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import CulturalPracticesScreen from './screens/CulturalPracticesScreen';
import TraditionalFoodsScreen from './screens/TraditionalFoodsScreen';
import LanguageScreen from './screens/LanguageScreen';
import StoriesScreen from './screens/StoriesScreen';

const Tab = createBottomTabNavigator();

const NAV_ITEMS = [
  { name: 'Home', title: 'Harar Guide', icon: 'home', iconOutline: 'home-outline', component: HomeScreen },
  { name: 'Map', title: 'Historic Sites Map', icon: 'map', iconOutline: 'map-outline', component: MapScreen },
  { name: 'Culture', title: 'Cultural Practices', icon: 'people', iconOutline: 'people-outline', component: CulturalPracticesScreen },
  { name: 'Foods', title: 'Traditional Foods', icon: 'restaurant', iconOutline: 'restaurant-outline', component: TraditionalFoodsScreen },
  { name: 'Language', title: 'Harari Phrases', icon: 'chatbubbles', iconOutline: 'chatbubbles-outline', component: LanguageScreen },
  { name: 'Stories', title: 'Local Stories', icon: 'book', iconOutline: 'book-outline', component: StoriesScreen },
];

const NAV_BY_NAME = Object.fromEntries(NAV_ITEMS.map((item) => [item.name, item]));

export default function App() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
    <View style={styles.container}>
      <View style={[styles.appWrapper, isDesktop && styles.appWrapperDesktop]}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ focused, color, size }) => {
                const navItem = NAV_BY_NAME[route.name];
                const iconName = navItem ? (focused ? navItem.icon : navItem.iconOutline) : 'ellipse';
                return <Ionicons name={iconName} size={size} color={color} />;
              },
              tabBarActiveTintColor: '#F0C27B',
              tabBarInactiveTintColor: '#B8A392',
              tabBarStyle: {
                backgroundColor: '#241C18',
                borderTopColor: '#3E2F28',
                borderTopWidth: 1,
                paddingBottom: 8,
                paddingTop: 8,
                height: 65,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: -2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 8,
              },
              headerStyle: {
                backgroundColor: '#5C3422',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 4,
                elevation: 4,
              },
              headerTintColor: '#FFF',
              headerTitleStyle: {
                fontWeight: '700',
                fontSize: 18,
              },
            })}
          >
            {NAV_ITEMS.map((item) => (
              <Tab.Screen
                key={item.name}
                name={item.name}
                component={item.component}
                options={{ title: item.title }}
              />
            ))}
          </Tab.Navigator>
        </NavigationContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#14100E',
  },
  appWrapper: {
    flex: 1,
    width: '100%',
    backgroundColor: '#14100E',
    overflow: 'hidden',
  },
  appWrapperDesktop: {
    maxWidth: 720,
    alignSelf: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#3E2F28',
  },
});
