import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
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
  const navigationRef = useNavigationContainerRef();
  const [activeRoute, setActiveRoute] = useState('Home');

  const activeTitle = NAV_BY_NAME[activeRoute]?.title ?? 'Harar Guide';

  return (
    <View style={styles.container}>
      <View style={[styles.appWrapper, isDesktop && styles.appWrapperDesktop]}>
        {isDesktop && (
          <View style={styles.sidebar}>
            <View style={styles.sidebarBrand}>
              <Text style={styles.sidebarBrandTitle}>Harar Guide</Text>
              <Text style={styles.sidebarBrandSubtitle}>Cultural Heritage</Text>
            </View>
            <View style={styles.sidebarNav}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.name;
                return (
                  <TouchableOpacity
                    key={item.name}
                    style={[styles.sidebarItem, isActive && styles.sidebarItemActive]}
                    onPress={() => {
                      if (navigationRef.isReady()) {
                        navigationRef.navigate(item.name);
                      }
                    }}
                  >
                    <Ionicons
                      name={isActive ? item.icon : item.iconOutline}
                      size={20}
                      color={isActive ? '#F0C27B' : '#B8A392'}
                      style={styles.sidebarIcon}
                    />
                    <Text style={[styles.sidebarLabel, isActive && styles.sidebarLabelActive]}>
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <View style={styles.sidebarFooter}>
              <Text style={styles.sidebarFooterText}>UNESCO World Heritage</Text>
            </View>
          </View>
        )}

        <View style={styles.mainContent}>
          {isDesktop && (
            <View style={styles.desktopHeader}>
              <Text style={styles.desktopHeaderTitle}>{activeTitle}</Text>
            </View>
          )}
          <View style={[styles.navigatorContainer, isDesktop && styles.navigatorContainerDesktop]}>
            <NavigationContainer
              ref={navigationRef}
              onStateChange={() => {
                const currentRoute = navigationRef.getCurrentRoute();
                if (currentRoute?.name) {
                  setActiveRoute(currentRoute.name);
                }
              }}
            >
              <Tab.Navigator
                screenOptions={({ route }) => ({
                  tabBarIcon: ({ focused, color, size }) => {
                    const navItem = NAV_BY_NAME[route.name];
                    const iconName = navItem ? (focused ? navItem.icon : navItem.iconOutline) : 'ellipse';
                    return <Ionicons name={iconName} size={size} color={color} />;
                  },
                  tabBarActiveTintColor: '#F0C27B',
                  tabBarInactiveTintColor: '#B8A392',
                  tabBarStyle: isDesktop
                    ? { display: 'none' }
                    : {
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
                  headerShown: !isDesktop,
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
    flexDirection: 'row',
  },
  sidebar: {
    width: 260,
    backgroundColor: '#1E1815',
    borderRightWidth: 1,
    borderRightColor: '#3E2F28',
    justifyContent: 'space-between',
  },
  sidebarBrand: {
    paddingHorizontal: 20,
    paddingVertical: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#3E2F28',
    backgroundColor: '#4A2819',
  },
  sidebarBrandTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sidebarBrandSubtitle: {
    fontSize: 12,
    color: '#F0C27B',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  sidebarNav: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 6,
  },
  sidebarItemActive: {
    backgroundColor: '#5C3422',
    borderLeftWidth: 3,
    borderLeftColor: '#F0C27B',
  },
  sidebarIcon: {
    marginRight: 12,
  },
  sidebarLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#B8A392',
  },
  sidebarLabelActive: {
    color: '#FFFFFF',
  },
  sidebarFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#3E2F28',
  },
  sidebarFooterText: {
    fontSize: 12,
    color: '#9E8B7B',
    textAlign: 'center',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#14100E',
  },
  desktopHeader: {
    height: 60,
    backgroundColor: '#5C3422',
    paddingHorizontal: 24,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#7A4930',
  },
  desktopHeaderTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  navigatorContainer: {
    flex: 1,
    width: '100%',
  },
  navigatorContainerDesktop: {
    maxWidth: 1120,
    alignSelf: 'center',
  },
});
