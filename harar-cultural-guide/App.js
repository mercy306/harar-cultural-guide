import React from 'react';
import { View, Platform, StyleSheet } from 'react-native';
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

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.appWrapper}>
        <NavigationContainer>
          <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
             iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Map') {
             iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Culture') {
             iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Foods') {
             iconName = focused ? 'restaurant' : 'restaurant-outline';
            } else if (route.name === 'Language') {
             iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
            } else if (route.name === 'Stories') {
             iconName = focused ? 'book' : 'book-outline';
            }

           return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#8B4513',
          tabBarInactiveTintColor: '#4A4A4A',
          tabBarStyle: {
            backgroundColor: '#1A1A1A',
            borderTopColor: '#333333',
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
            backgroundColor: '#2C1810',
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
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Harar Guide' }}
        />
        <Tab.Screen 
          name="Map" 
          component={MapScreen}
          options={{ title: 'Historic Sites Map' }}
        />
        <Tab.Screen 
          name="Culture" 
          component={CulturalPracticesScreen}
          options={{ title: 'Cultural Practices' }}
        />
        <Tab.Screen 
          name="Foods" 
          component={TraditionalFoodsScreen}
          options={{ title: 'Traditional Foods' }}
        />
        <Tab.Screen 
          name="Language" 
          component={LanguageScreen}
          options={{ title: 'Harari Phrases' }}
        />
          <Tab.Screen 
          name="Stories" 
          component={StoriesScreen}
           options={{ title: 'Local Stories' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#111' : '#000',
    alignItems: 'center',
  },
  appWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 480 : '100%',
    backgroundColor: '#000',
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? {
      boxShadow: '0 0 20px rgba(0,0,0,0.8)',
    } : {})
  }
});
