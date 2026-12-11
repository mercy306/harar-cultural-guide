import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Platform, useWindowDimensions } from 'react-native';
import SafeImage from '../components/SafeImage';
import EditorialHero from '../components/EditorialHero';

export default function MapScreen() {
  const [selectedSite, setSelectedSite] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const serifFont = Platform.OS === 'web' ? 'Georgia, "Times New Roman", serif' : 'serif';

  const playAudio = (text, id) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 1;
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find((voice) => voice.lang.includes('en'));
      if (englishVoice) utterance.voice = englishVoice;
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
      category: 'FORTIFICATION',
      description: 'The ancient fortified wall surrounding Harar, built between 7th-13th centuries. A UNESCO World Heritage Site.',
      coordinates: { latitude: 9.3145, longitude: 42.1208 },
      image: 'https://aemeromedia.com/storage/2024/05/8225043655_c4714d409b_b-1200x900.jpg',
    },
    {
      id: 2,
      name: 'Rimbaud House',
      category: 'LANDMARK',
      description: 'The house where French poet Arthur Rimbaud lived and worked during his time in Harar as a merchant.',
      coordinates: { latitude: 9.3138, longitude: 42.1215 },
      image: 'https://live.staticflickr.com/8649/16544412220_094623641e_b.jpg',
    },
    {
      id: 3,
      name: 'Amir Nur Mosque',
      category: 'SACRED SITE',
      description: 'One of the most important mosques in Harar, known for its beautiful architecture and historical significance.',
      coordinates: { latitude: 9.3142, longitude: 42.1220 },
      image: 'https://amiirnur.com/assets/images/har2.50170112_std.jpg',
    },
    {
      id: 4,
      name: 'Hyena Feeding Point',
      category: 'LIVING TRADITION',
      description: 'Famous spot where local men feed wild hyenas at night, a unique Harar tradition.',
      coordinates: { latitude: 9.3150, longitude: 42.1195 },
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg',
    },
    {
      id: 5,
      name: 'Sherif Harar City Museum',
      category: 'MUSEUM',
      description: 'Museum showcasing Harar\'s rich cultural heritage, manuscripts, artifacts, and history.',
      coordinates: { latitude: 9.3140, longitude: 42.1212 },
      image: null,
    },
    {
      id: 6,
      name: 'Feres Magala Market',
      category: 'MARKETPLACE',
      description: 'Traditional market in the heart of Harar selling spices, textiles, and local crafts.',
      coordinates: { latitude: 9.3135, longitude: 42.1218 },
      image: null,
    },
  ];

  const siteCategories = ['ALL', 'FORTIFICATION', 'LANDMARK', 'SACRED SITE', 'LIVING TRADITION', 'MUSEUM', 'MARKETPLACE'];
  const filteredSites = selectedCategory === 'ALL'
    ? historicSites
    : historicSites.filter((s) => s.category === selectedCategory);

  const openInGoogleMaps = (site) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${site.coordinates.latitude},${site.coordinates.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <EditorialHero
          headlineSans="WALK THE ANCIENT WALLS"
          headlineSerif="OF HARAR JUGOL"
          lead="Explore UNESCO-protected gates, mosques, poet residences, and centuries-old marketplaces inside the fortified old city."
          ctaText="Open Google Maps"
          onCtaPress={() => Linking.openURL('https://www.google.com/maps/search/harar+ethiopia/@9.3145,42.1208,15z')}
          badgeTop="5 GATES"
          badgeBottom="JUGOL"
          backImage="https://aemeromedia.com/storage/2024/05/8225043655_c4714d409b_b-1200x900.jpg"
          frontImage="https://live.staticflickr.com/8649/16544412220_094623641e_b.jpg"
          edgeImage="https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg"
          backIcon="🧱"
          frontIcon="✍️"
        />

        {/* Warm Stone Band: Historic Sites Editorial Grid */}
        <View style={styles.bandStone}>
          <View style={styles.bandInner}>
            <Text style={styles.eyebrowDark}>ARCHITECTURAL LANDMARKS</Text>
            <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>Historic Sites</Text>

            <View style={styles.filterRow}>
              {siteCategories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.filterPill, selectedCategory === cat && styles.filterPillActive]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <Text style={[styles.filterPillText, selectedCategory === cat && styles.filterPillTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[styles.sitesGrid, isDesktop && styles.sitesGridDesktop]}>
              {filteredSites.map((site, index) => (
                <TouchableOpacity
                  key={site.id}
                  style={[styles.siteItem, isDesktop && styles.siteItemDesktop]}
                  onPress={() => setSelectedSite(site)}
                  activeOpacity={0.88}
                >
                  <SafeImage
                    uri={site.image}
                    style={styles.siteImage}
                    fallbackIcon="🏛️"
                    fallbackText={site.name}
                  />
                  <View style={styles.siteBody}>
                    <View style={styles.siteMetaRow}>
                      <Text style={styles.siteIndex}>0{index + 1} • {site.category}</Text>
                      <TouchableOpacity
                        onPress={() => playAudio(site.name, `site-${site.id}`)}
                        disabled={playingId === `site-${site.id}`}
                      >
                        <Text style={styles.listenLink}>
                          {playingId === `site-${site.id}` ? 'Playing…' : 'Listen'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={[styles.siteName, { fontFamily: serifFont }]}>{site.name}</Text>
                    <Text style={styles.siteDescription}>{site.description}</Text>
                    <View style={styles.siteFooterRow}>
                      <Text style={styles.coordinates}>
                        {site.coordinates.latitude.toFixed(4)}° N, {site.coordinates.longitude.toFixed(4)}° E
                      </Text>
                      <TouchableOpacity onPress={() => openInGoogleMaps(site)}>
                        <Text style={styles.directionsLink}>Get Directions →</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Cream Band: 1-Day Jugol Walking Route */}
        <View style={styles.bandCream}>
          <View style={styles.bandInner}>
            <Text style={styles.eyebrow}>CURATED ITINERARY</Text>
            <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>
              Recommended 1-Day Jugol Walking Route
            </Text>
            {[
              { time: '09:00 AM', stop: 'Feres Magala Market & Jugol Gates', note: 'Start at the central square as spice stalls open.' },
              { time: '11:00 AM', stop: 'Rimbaud House & Sherif Museum', note: 'Explore 19th-century architecture, manuscripts, and photography.' },
              { time: '02:00 PM', stop: 'Amir Nur Mosque & Old Alleys', note: 'Walk the quiet whitewashed residential lanes of Jugol.' },
              { time: '06:30 PM', stop: 'Hyena Feeding Point', note: 'Conclude at dusk outside the city walls for the night ritual.' },
            ].map((item) => (
              <View key={item.time} style={styles.routeRow}>
                <Text style={styles.routeTime}>{item.time}</Text>
                <View style={styles.routeBody}>
                  <Text style={[styles.routeStop, { fontFamily: serifFont }]}>{item.stop}</Text>
                  <Text style={styles.routeNote}>{item.note}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Espresso Footer Band */}
        <View style={styles.bandEspresso}>
          <View style={styles.bandInnerCenter}>
            <Text style={styles.eyebrowGold}>NAVIGATION</Text>
            <Text style={[styles.espressoTitle, { fontFamily: serifFont }]}>
              Explore Harar Jugol on Google Maps
            </Text>
            <TouchableOpacity
              style={styles.espressoCta}
              onPress={() => Linking.openURL('https://www.google.com/maps/search/harar+ethiopia/@9.3145,42.1208,15z')}
            >
              <Text style={styles.espressoCtaText}>OPEN FULL CITY MAP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {selectedSite && (
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.eyebrow}>{selectedSite.category}</Text>
            <Text style={[styles.modalTitle, { fontFamily: serifFont }]}>{selectedSite.name}</Text>
            <SafeImage
              uri={selectedSite.image}
              style={styles.modalImage}
              fallbackIcon="🏛️"
              fallbackText={selectedSite.name}
            />
            <Text style={styles.modalDescription}>{selectedSite.description}</Text>
            <Text style={styles.modalCoordinates}>
              {selectedSite.coordinates.latitude.toFixed(4)}° N, {selectedSite.coordinates.longitude.toFixed(4)}° E
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.viewOnMapButton} onPress={() => openInGoogleMaps(selectedSite)}>
                <Text style={styles.viewOnMapText}>VIEW ON GOOGLE MAPS</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedSite(null)}>
                <Text style={styles.closeButtonText}>CLOSE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F4',
  },
  scrollContainer: {
    flex: 1,
  },
  bandStone: {
    backgroundColor: '#D6CCC3',
    paddingVertical: 52,
    paddingHorizontal: 28,
  },
  bandCream: {
    backgroundColor: '#FAF7F4',
    paddingVertical: 52,
    paddingHorizontal: 28,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 26,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#A89B92',
  },
  filterPillActive: {
    backgroundColor: '#1C1917',
    borderColor: '#1C1917',
  },
  filterPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1C1917',
    letterSpacing: 1,
  },
  filterPillTextActive: {
    color: '#FAF7F4',
  },
  routeRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingVertical: 18,
    gap: 20,
  },
  routeTime: {
    width: 90,
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.2,
    paddingTop: 4,
  },
  routeBody: {
    flex: 1,
  },
  routeStop: {
    fontSize: 20,
    color: '#1C1917',
    marginBottom: 4,
  },
  routeNote: {
    fontSize: 14,
    color: '#4A423C',
    lineHeight: 21,
  },
  bandEspresso: {
    backgroundColor: '#1C1917',
    paddingVertical: 52,
    paddingHorizontal: 28,
  },
  bandInner: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
  },
  bandInnerCenter: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    alignItems: 'center',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.8,
    marginBottom: 8,
  },
  eyebrowDark: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1C1917',
    letterSpacing: 1.8,
    marginBottom: 8,
    opacity: 0.75,
  },
  eyebrowGold: {
    fontSize: 11,
    fontWeight: '800',
    color: '#F0C27B',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  bandHeading: {
    fontSize: 32,
    color: '#1C1917',
    marginBottom: 28,
  },
  sitesGrid: {
    width: '100%',
  },
  sitesGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  siteItem: {
    width: '100%',
    backgroundColor: '#FAF7F4',
    marginBottom: 24,
    overflow: 'hidden',
  },
  siteItemDesktop: {
    width: '48.5%',
  },
  siteImage: {
    width: '100%',
    height: 210,
  },
  siteBody: {
    padding: 22,
  },
  siteMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  siteIndex: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.4,
  },
  listenLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
  },
  siteName: {
    fontSize: 22,
    color: '#1C1917',
    marginBottom: 8,
  },
  siteDescription: {
    fontSize: 14,
    color: '#4A423C',
    lineHeight: 22,
    marginBottom: 16,
  },
  siteFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E2D8CE',
    paddingTop: 14,
  },
  coordinates: {
    fontSize: 12,
    color: '#786D65',
  },
  directionsLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
  },
  espressoTitle: {
    fontSize: 28,
    color: '#FAF7F4',
    marginBottom: 20,
    textAlign: 'center',
  },
  espressoCta: {
    borderWidth: 1,
    borderColor: '#B27456',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
  },
  espressoCtaText: {
    color: '#FAF7F4',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(28, 25, 23, 0.78)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FAF7F4',
    padding: 28,
    width: '100%',
    maxWidth: 540,
    maxHeight: '85%',
  },
  modalTitle: {
    fontSize: 24,
    color: '#1C1917',
    marginBottom: 14,
  },
  modalImage: {
    width: '100%',
    height: 220,
    marginBottom: 16,
  },
  modalDescription: {
    fontSize: 15,
    color: '#4A423C',
    lineHeight: 24,
    marginBottom: 10,
  },
  modalCoordinates: {
    fontSize: 13,
    color: '#786D65',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  viewOnMapButton: {
    flex: 1,
    backgroundColor: '#1C1917',
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewOnMapText: {
    color: '#FAF7F4',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  closeButton: {
    backgroundColor: '#B27456',
    paddingHorizontal: 22,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#1C1917',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
