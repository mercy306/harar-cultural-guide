import React, { useState } from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

/**
 * Renders an image with a graceful styled fallback if the URI is missing or fails to load.
 */
export default function SafeImage({
  uri,
  style,
  resizeMode = 'cover',
  fallbackIcon = '🏛️',
  fallbackText,
  hideOnError = false,
}) {
  const [hasError, setHasError] = useState(false);

  if (!uri || hasError) {
    if (hideOnError) {
      return null;
    }
    return (
      <View style={[styles.fallback, style]}>
        <Text style={styles.fallbackIcon}>{fallbackIcon}</Text>
        {fallbackText ? (
          <Text style={styles.fallbackText} numberOfLines={1}>
            {fallbackText}
          </Text>
        ) : null}
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      resizeMode={resizeMode}
      onError={() => setHasError(true)}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: '#EAE2DA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  fallbackIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  fallbackText: {
    fontSize: 12,
    color: '#5C5048',
    fontWeight: '600',
    textAlign: 'center',
  },
});
