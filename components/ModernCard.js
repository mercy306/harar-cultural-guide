import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ShadowPropTypesIOS } from 'react-native';

export default function ModernCard({ 
  children, 
  style = {}, 
  onPress = null,
  padding = 20,
  borderRadius = 20,
  shadow = true 
}) {
  const CardComponent = onPress ? TouchableOpacity : View;
  
  return (
    <CardComponent
      style={[
        styles.card,
        { 
          padding,
          borderRadius,
          ...(shadow ? styles.shadow : {})
        },
        style
      ]}
      onPress={onPress}
      activeOpacity={onPress ? 0.8 : 1}
    >
      {children}
    </CardComponent>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#241C18',
    marginVertical: 8,
    marginHorizontal: 15,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
});
