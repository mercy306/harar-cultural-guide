import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';

export default function MapScreen() {
  const [selectedSite, setSelectedSite] = useState(null);
  const [playingId, setPlayingId] = useState(null);

  // Audio playback function
  const playAudio = (text, id) => {
    if ('speechSynthesis' in window) {
      // Cancel any currently playing audio
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8; // Slower for better pronunciation
      utterance.pitch = 1;
      utterance.volume = 1;

      // Try to use a voice that works better for Ethiopian languages
      const voices = window.speechSynthesis.getVoices();
      // Prefer English voice as fallback since Harari voices aren't standard
      const englishVoice = voices.find(voice => voice.lang.includes('en'));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      utterance.onstart = () => setPlayingId(id);
      utterance.onend = () => setPlayingId(null);
      utterance.onerror = () => setPlayingId(null);

      window.speechSynthesis.speak(utterance);
    }
  };

  const historicSites = [
    {
     id: 1,
     name: 'Jugol Wall (Harar Jugol)',
     description: 'The ancient fortified wall surrounding Harar, built between 7th-13th centuries. A UNESCO World Heritage Site.',
     coordinates: { latitude: 9.3145, longitude: 42.1208 },
      image: 'https://aemeromedia.com/storage/2024/05/8225043655_c4714d409b_b-1200x900.jpg',
    },
    {
     id: 2,
     name: 'Rimbaud House',
     description: 'The house where French poet Arthur Rimbaud lived and worked during his time in Harar as a merchant.',
     coordinates: { latitude: 9.3138, longitude: 42.1215 },
      image: 'https://global-geography.org/attach/Geography/Africa/Ethiopia/Pictures/Harar/House_of_Arthur_Rimbaud_2/AS0239_Rimbaud_Haus.jpg,https://live.staticflickr.com/8649/16544412220_094623641e_b.jpg',
    },
    {
     id: 3,
     name: 'Amir Nur Mosque',
     description: 'One of the most important mosques in Harar, known for its beautiful architecture and historical significance.',
     coordinates: { latitude: 9.3142, longitude: 42.1220 },
      image: 'https://amiirnur.com/assets/images/har2.50170112_std.jpg',
    },
    {
     id: 4,
     name: 'Hyena Feeding Point',
     description: 'Famous spot where local men feed wild hyenas at night, a unique Harar tradition.',
     coordinates: { latitude: 9.3150, longitude: 42.1195 },
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg',
    },
    {
     id: 5,
     name: 'Sherif Harar City Museum',
     description: 'Museum showcasing Harar\'s rich cultural heritage, artifacts, and history.',
     coordinates: { latitude: 9.3140, longitude: 42.1212 },
      image: 'https://example.com/museum.jpg',
    },
    {
     id: 6,
     name: 'Feres Magala Market',
     description: 'Traditional market in the heart of Harar selling spices, textiles, and local crafts.',
     coordinates: { latitude: 9.3135, longitude: 42.1218 },
      image: 'https://example.com/market.jpg',
    },
  ];

  const openInGoogleMaps = (site) => {
   const url = `https://www.google.com/maps/search/?api=1&query=${site.coordinates.latitude},${site.coordinates.longitude}`;
    Linking.openURL(url);
  };

 return (
    <View style={styles.container}>
      <View style={styles.mapHeader}>
        <Text style={styles.mapTitle}>Explore Harar Historic Sites</Text>
        <TouchableOpacity 
         style={styles.openMapButton}
          onPress={() => Linking.openURL('https://www.google.com/maps/search/harar+ethiopia/@9.3145,42.1208,15z')}
        >
          <Text style={styles.openMapText}>🗺️ Open Google Maps</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.sitesList}>
        <Text style={styles.sectionTitle}>Historic Sites</Text>
        {historicSites.map((site) => (
          <TouchableOpacity 
            key={site.id}
           style={styles.siteCard}
            onPress={() => setSelectedSite(site)}
          >
            <Image 
              source={{ uri: site.image }} 
             style={styles.siteImage}
             resizeMode="cover"
            />
            <View style={styles.siteInfo}>
              <View style={styles.siteNameRow}>
                <TouchableOpacity
                  style={styles.audioButton}
                  onPress={() => playAudio(site.name, `site-${site.id}`)}
                  disabled={playingId === `site-${site.id}`}
                >
                  <Text style={styles.audioIcon}>
                    {playingId === `site-${site.id}` ? '🔊' : '🔈'}
                  </Text>
                </TouchableOpacity>
                <Text style={styles.siteName}>{site.name}</Text>
              </View>
              <Text style={styles.siteDescription} numberOfLines={2}>
                {site.description}
              </Text>
              <Text style={styles.coordinates}>📍 {site.coordinates.latitude.toFixed(4)}, {site.coordinates.longitude.toFixed(4)}</Text>
              <TouchableOpacity 
               style={styles.directionsButton}
                onPress={() => openInGoogleMaps(site)}
              >
                <Text style={styles.directionsText}>🧭 Get Directions</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {selectedSite && (
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedSite.name}</Text>
            <Image 
              source={{ uri: selectedSite.image }} 
             style={styles.modalImage}
             resizeMode="cover"
            />
            <Text style={styles.modalDescription}>{selectedSite.description}</Text>
            <Text style={styles.modalCoordinates}>
              📍 Coordinates: {selectedSite.coordinates.latitude}, {selectedSite.coordinates.longitude}
            </Text>
            <TouchableOpacity 
             style={styles.viewOnMapButton}
              onPress={() => openInGoogleMaps(selectedSite)}
            >
              <Text style={styles.viewOnMapText}>🗺️ View on Google Maps</Text>
            </TouchableOpacity>
            <TouchableOpacity 
             style={styles.closeButton}
              onPress={() => setSelectedSite(null)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#14100E',
  },
  mapHeader: {
    backgroundColor: '#5C3422',
    padding: 20,
    alignItems: 'center',
  },
  mapTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  openMapButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  openMapText: {
    fontSize: 16,
    fontWeight: 'bold',
   color: '#B5652D',
  },
  sitesList: {
    flex: 1,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F0C27B',
    marginBottom: 15,
  },
  siteCard: {
    backgroundColor: '#241C18',
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  siteImage: {
    width: '100%',
    height: 150,
  },
  siteInfo: {
    padding: 15,
  },
  siteNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  audioButton: {
    backgroundColor: '#B5652D',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  audioIcon: {
    fontSize: 16,
    color: '#fff',
  },
  siteName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F0C27B',
  },
  siteDescription: {
    fontSize: 14,
    color: '#E6D5C3',
    lineHeight: 20,
    marginBottom: 8,
  },
  coordinates: {
    fontSize: 13,
   color: '#D2B48C',
    marginBottom: 10,
  },
  directionsButton: {
    backgroundColor: '#B5652D',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  directionsText: {
   color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#241C18',
    borderRadius: 15,
    padding: 25,
    width: '85%',
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F0C27B',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  modalDescription: {
    fontSize: 16,
    color: '#E6D5C3',
    lineHeight: 24,
    marginBottom: 10,
  },
  modalCoordinates: {
    fontSize: 14,
   color: '#D2B48C',
    marginBottom: 15,
    textAlign: 'center',
  },
  viewOnMapButton: {
    backgroundColor: '#4285F4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  viewOnMapText: {
   color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#B5652D',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
   color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
