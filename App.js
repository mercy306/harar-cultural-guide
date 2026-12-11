import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, useWindowDimensions } from 'react-native';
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
  { name: 'Home', title: 'Harar Guide', navLabel: 'HOME', icon: 'home', iconOutline: 'home-outline', component: HomeScreen },
  { name: 'Map', title: 'Historic Sites', navLabel: 'MAP', icon: 'map', iconOutline: 'map-outline', component: MapScreen },
  { name: 'Culture', title: 'Cultural Practices', navLabel: 'CULTURE', icon: 'people', iconOutline: 'people-outline', component: CulturalPracticesScreen },
  { name: 'Foods', title: 'Traditional Foods', navLabel: 'FOODS', icon: 'restaurant', iconOutline: 'restaurant-outline', component: TraditionalFoodsScreen },
  { name: 'Language', title: 'Harari Phrases', navLabel: 'LANGUAGE', icon: 'chatbubbles', iconOutline: 'chatbubbles-outline', component: LanguageScreen },
  { name: 'Stories', title: 'Local Stories', navLabel: 'STORIES', icon: 'book', iconOutline: 'book-outline', component: StoriesScreen },
];

const NAV_BY_NAME = Object.fromEntries(NAV_ITEMS.map((item) => [item.name, item]));

export default function App() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const navigationRef = useNavigationContainerRef();
  const [activeRoute, setActiveRoute] = useState('Home');

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const styleId = 'harar-editorial-scrollbar';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          * { scrollbar-width: thin; scrollbar-color: #B27456 #FAF7F4; }
          ::-webkit-scrollbar { width: 8px; height: 8px; }
          ::-webkit-scrollbar-track { background: #FAF7F4; }
          ::-webkit-scrollbar-thumb { background: #C7BCB4; border-radius: 4px; }
          ::-webkit-scrollbar-thumb:hover { background: #B27456; }
        `;
        document.head.appendChild(style);
      }
    }
  }, []);

  const navigateTo = (name) => {
    if (navigationRef.isReady()) {
      navigationRef.navigate(name);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.appWrapper}>
        {isDesktop && (
          <View style={styles.topNav}>
            <TouchableOpacity onPress={() => navigateTo('Home')} activeOpacity={0.8}>
              <Text style={styles.brandLogo}>HARAR GUIDE</Text>
            </TouchableOpacity>

            <View style={styles.topNavLinks}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.name;
                return (
                  <TouchableOpacity
                    key={item.name}
                    style={[styles.topNavItem, isActive && styles.topNavItemActive]}
                    onPress={() => navigateTo(item.name)}
                  >
                    <Text style={[styles.topNavText, isActive && styles.topNavTextActive]}>
                      {item.navLabel}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={styles.ctaPill}
              onPress={() => navigateTo('Map')}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaPillText}>EXPLORE SITES</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.navigatorContainer}>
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
                lazy: true,
                sceneStyle: {
                  backgroundColor: '#FAF7F4',
                  overflow: 'hidden',
                },
                tabBarIcon: ({ focused, color, size }) => {
                  const navItem = NAV_BY_NAME[route.name];
                  const iconName = navItem ? (focused ? navItem.icon : navItem.iconOutline) : 'ellipse';
                  return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#B27456',
                tabBarInactiveTintColor: '#786D65',
                tabBarLabelStyle: {
                  fontSize: 11,
                  lineHeight: 15,
                  paddingBottom: 2,
                  fontWeight: '600',
                },
                tabBarStyle: isDesktop
                  ? { display: 'none' }
                  : {
                      backgroundColor: '#FFFFFF',
                      borderTopColor: '#E6DFD8',
                      borderTopWidth: 1,
                      paddingBottom: 8,
                      paddingTop: 6,
                      height: 68,
                    },
                headerShown: !isDesktop,
                headerShadowVisible: false,
                headerStyle: {
                  backgroundColor: '#FAF7F4',
                  borderBottomWidth: 1,
                  borderBottomColor: '#E6DFD8',
                  elevation: 0,
                },
                headerTintColor: '#1C1917',
                headerTitleStyle: {
                  fontWeight: '800',
                  fontSize: 18,
                  letterSpacing: 0.5,
                },
              })}
            >
              {NAV_ITEMS.map((item) => (
                <Tab.Screen
                  key={item.name}
                  name={item.name}
                  component={item.component}
                  options={{
                    title: item.title,
                    tabBarLabel: item.name,
                  }}
                />
              ))}
            </Tab.Navigator>
          </NavigationContainer>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F4',
  },
  appWrapper: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FAF7F4',
    overflow: 'hidden',
  },
  topNav: {
    height: 68,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
    paddingHorizontal: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLogo: {
    fontSize: 21,
    fontWeight: '900',
    color: '#1C1917',
    letterSpacing: 1.5,
  },
  topNavLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  topNavItem: {
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  topNavItemActive: {
    borderBottomColor: '#B27456',
  },
  topNavText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A423C',
    letterSpacing: 1.1,
  },
  topNavTextActive: {
    color: '#B27456',
  },
  ctaPill: {
    backgroundColor: '#1C1917',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
  },
  ctaPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  navigatorContainer: {
    flex: 1,
    width: '100%',
  },
});
