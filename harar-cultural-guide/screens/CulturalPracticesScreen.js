import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';

export default function CulturalPracticesScreen() {
  const [expandedPractice, setExpandedPractice] = useState(null);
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

  const culturalPractices = [
    {
     id: 1,
      title: 'Coffee Ceremony',
      icon: '☕',
     description: 'The traditional Ethiopian coffee ceremony is a central part of Harari culture. It involves roasting green coffee beans, grinding them with a mortar and pestle, and brewing in a traditional clay pot called jebena.',
     details: 'The ceremony has three rounds: Abol (first), Tona (second), and Baraka (third). Each round has spiritual significance and represents transformation and community bonding.',
     harariWords: ['jebena', 'Abol', 'Tona', 'Baraka'],
     image: 'https://images.openai.com/static-rsc-1/spsWIRY25lspcJgKO7a44HmE-DrnCWI3gm5a7g3qjPNKcf3PFY2p7oe5KhTIyusVe31Gq5UHLJ9jrXKpoRRJsfly5NWJLHM1GolwS0nj-TcCTS9D325UiFlXBl1xzhEBsag46F8_9kOWGiqsWHy_dA',
    },
    {
     id: 2,
      title: 'Hyena Feeding Tradition',
      icon: '🐺',
     description: 'A unique centuries-old tradition where local men ("hyena men") feed wild spotted hyenas at night. This practice dates back to when hyenas helped keep the city clean.',
     details: 'The feeding happens at specific points outside the city walls. The hyena men call the hyenas using distinctive sounds and feed them meat on sticks.',
     harariWords: [],
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg',
    },
    {
     id: 3,
      title: 'Traditional Weaving',
      icon: '🧵',
     description: 'Harar is famous for its traditional handwoven textiles, baskets, and crafts. Women create intricate woven baskets called mesob used for serving food.',
     details: 'The weaving techniques are passed down through generations. Patterns often have symbolic meanings related to protection, fertility, and prosperity.',
     harariWords: ['mesob'],
      image: 'https://aemeromedia.com/storage/2024/05/Harari-Culture.jpg',
    },
    {
     id: 4,
      title: 'Islamic Festivals',
      icon: '🌙',
     description: 'As a predominantly Islamic city, Harar celebrates Eid al-Fitr and Eid al-Adha with great enthusiasm. The festivals feature special prayers, feasts, and community gatherings.',
     details: 'During Ramadan, the city comes alive at night with families breaking fast together and special night prayers at the numerous mosques.',
     harariWords: [],
      image: 'https://www.omanobserver.om/omanobserver/uploads/images/2024/04/20/2638159.jpg',
    },
    {
     id: 5,
      title: 'Traditional Music & Dance',
      icon: '🎵',
     description: 'Harar music features traditional instruments like the krar (lyre) and kebero (drum). Dance performances are common during celebrations and ceremonies.',
     details: 'The music often tells stories of historical events, love, and daily life. Traditional dances involve rhythmic movements and colorful traditional dress, including Eskista.',
     harariWords: ['krar', 'kebero', 'Eskista'],
      image: 'https://ethiopia.ch/storage/2025/04/Shual-Eid-in-Harar-26.jpg',
    },
    {
     id: 6,
      title: 'House Painting Traditions',
      icon: '🏠',
     description: 'Harar houses are known for their colorful facades and intricate interior decorations. Each color and pattern has cultural significance.',
     details: 'Traditional house painting uses natural pigments. Geometric patterns and Islamic calligraphy adorn many homes, reflecting the city\'s artistic heritage.',
     harariWords: [],
      image: 'https://previews.123rf.com/images/yuzu2020/yuzu20202106/yuzu2020210600081/170900873-harar-ethiopia-jan-20-2014-traditional-wall-decor-in-gey-gar-traditional-harari-house.avif',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cultural Practices</Text>
        <Text style={styles.headerSubtitle}>Discover Harar's Living Traditions</Text>
      </View>

      {culturalPractices.map((practice) => (
        <TouchableOpacity 
          key={practice.id}
         style={styles.practiceCard}
          onPress={() => setExpandedPractice(expandedPractice === practice.id ? null : practice.id)}
        >
          <View style={styles.practiceHeader}>
            <Text style={styles.practiceIcon}>{practice.icon}</Text>
            <View style={styles.practiceTitleContainer}>
              <TouchableOpacity
                style={styles.audioButton}
                onPress={() => playAudio(practice.title, `practice-${practice.id}`)}
                disabled={playingId === `practice-${practice.id}`}
              >
                <Text style={styles.audioIcon}>
                  {playingId === `practice-${practice.id}` ? '🔊' : '🔈'}
                </Text>
              </TouchableOpacity>
              <Text style={styles.practiceTitle}>{practice.title}</Text>
            </View>
          </View>
          
          <Text style={styles.practiceDescription}>{practice.description}</Text>
          
          {expandedPractice === practice.id && (
            <View style={styles.expandedContent}>
              <Image 
                source={{ uri: practice.image }} 
               style={styles.practiceImage}
               resizeMode="cover"
              />
              <Text style={styles.practiceDetails}>{practice.details}</Text>
            </View>
          )}
          
          <Text style={styles.expandHint}>
            {expandedPractice === practice.id ? '▼ Tap to collapse' : '▶ Tap to learn more'}
          </Text>
        </TouchableOpacity>
      ))}

      <View style={styles.footerSection}>
        <Text style={styles.footerTitle}>Preserving Heritage</Text>
        <Text style={styles.footerText}>
          These cultural practices have been preserved for centuries and continue to be 
          an integral part of daily life in Harar. By understanding and respecting these 
          traditions, visitors can gain deeper insight into the rich cultural tapestry 
          of this historic city.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  header: {
    backgroundColor: '#2C1810',
    padding: 25,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#D2B48C',
    textAlign: 'center',
  },
  practiceCard: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 20,
    padding: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  practiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  practiceIcon: {
    fontSize: 36,
    marginRight: 15,
  },
  practiceTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  audioButton: {
    backgroundColor: '#8B4513',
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
  practiceTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#8B4513',
  },
  practiceDescription: {
    fontSize: 16,
    color: '#D2B48C',
    lineHeight: 24,
    marginBottom: 12,
  },
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  practiceImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
  },
  practiceDetails: {
    fontSize: 16,
    color: '#D2B48C',
    lineHeight: 25,
  },
  expandHint: {
    fontSize: 13,
    color: '#D2B48C',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  footerSection: {
    backgroundColor: '#1A1A1A',
    margin: 15,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  footerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#8B4513',
    marginBottom: 12,
  },
  footerText: {
    fontSize: 15,
    color: '#D2B48C',
    lineHeight: 23,
  },
});
