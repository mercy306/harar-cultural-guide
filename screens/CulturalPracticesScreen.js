import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, useWindowDimensions } from 'react-native';
import SafeImage from '../components/SafeImage';
import EditorialHero from '../components/EditorialHero';

export default function CulturalPracticesScreen() {
  const [expandedPractice, setExpandedPractice] = useState(null);
  const [playingId, setPlayingId] = useState(null);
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

  const culturalPractices = [
    {
      id: 1,
      title: 'Coffee Ceremony',
      tag: 'RITUAL',
      description: 'The traditional Ethiopian coffee ceremony is a central part of Harari culture. It involves roasting green coffee beans, grinding them with a mortar and pestle, and brewing in a traditional clay pot called jebena.',
      details: 'The ceremony has three rounds: Abol (first), Tona (second), and Baraka (third). Each round has spiritual significance and represents transformation and community bonding.',
      image: 'https://images.openai.com/static-rsc-1/spsWIRY25lspcJgKO7a44HmE-DrnCWI3gm5a7g3qjPNKcf3PFY2p7oe5KhTIyusVe31Gq5UHLJ9jrXKpoRRJsfly5NWJLHM1GolwS0nj-TcCTS9D325UiFlXBl1xzhEBsag46F8_9kOWGiqsWHy_dA',
    },
    {
      id: 2,
      title: 'Hyena Feeding Tradition',
      tag: 'FOLKLORE',
      description: 'A unique centuries-old tradition where local men ("hyena men") feed wild spotted hyenas at night. This practice dates back to when hyenas helped keep the city clean.',
      details: 'The feeding happens at specific points outside the city walls. The hyena men call the hyenas using distinctive sounds and feed them meat on sticks.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg',
    },
    {
      id: 3,
      title: 'Traditional Weaving',
      tag: 'CRAFT',
      description: 'Harar is famous for its traditional handwoven textiles, baskets, and crafts. Women create intricate woven baskets called mesob used for serving food.',
      details: 'The weaving techniques are passed down through generations. Patterns often have symbolic meanings related to protection, fertility, and prosperity.',
      image: 'https://aemeromedia.com/storage/2024/05/Harari-Culture.jpg',
    },
    {
      id: 4,
      title: 'Islamic Festivals',
      tag: 'CELEBRATION',
      description: 'As a predominantly Islamic city, Harar celebrates Eid al-Fitr and Eid al-Adha with great enthusiasm. The festivals feature special prayers, feasts, and community gatherings.',
      details: 'During Ramadan, the city comes alive at night with families breaking fast together and special night prayers at the numerous mosques.',
      image: 'https://www.omanobserver.om/omanobserver/uploads/images/2024/04/20/2638159.jpg',
    },
    {
      id: 5,
      title: 'Traditional Music & Dance',
      tag: 'PERFORMANCE',
      description: 'Harar music features traditional instruments like the krar (lyre) and kebero (drum). Dance performances are common during celebrations and ceremonies.',
      details: 'The music often tells stories of historical events, love, and daily life. Traditional dances involve rhythmic movements and colorful traditional dress, including Eskista.',
      image: 'https://aemeromedia.com/storage/2024/07/shewal-scaled-1-1200x675.jpg',
    },
    {
      id: 6,
      title: 'House Painting Traditions',
      tag: 'ARCHITECTURE',
      description: 'Harar houses are known for their colorful facades and intricate interior decorations. Each color and pattern has cultural significance.',
      details: 'Traditional house painting uses natural pigments. Geometric patterns and Islamic calligraphy adorn many homes, reflecting the city\'s artistic heritage.',
      image: null,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <EditorialHero
        headlineSans="EXPERIENCE THE LIVING"
        headlineSerif="TRADITIONS OF HARAR"
        lead="From three-round coffee ceremonies to handwoven mesob baskets and centuries-old rituals passed across generations."
        badgeTop="LIVING"
        badgeBottom="CULTURE"
        backImage="https://aemeromedia.com/storage/2024/05/Harari-Culture.jpg"
        frontImage="https://aemeromedia.com/storage/2024/07/shewal-scaled-1-1200x675.jpg"
        edgeImage="https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg"
        backIcon="🧵"
        frontIcon="🎵"
      />

      {/* Cream Band: Hairline-Ruled Cultural Practices */}
      <View style={styles.bandCream}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrow}>CULTURAL PRACTICES</Text>
          <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>
            Customs Passed Through Generations
          </Text>

          <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
            {culturalPractices.map((practice, index) => {
              const isOpen = expandedPractice === practice.id;
              return (
                <TouchableOpacity
                  key={practice.id}
                  style={[styles.practiceItem, isDesktop && styles.practiceItemDesktop]}
                  onPress={() => setExpandedPractice(isOpen ? null : practice.id)}
                  activeOpacity={0.85}
                >
                  <View style={styles.practiceMetaRow}>
                    <Text style={styles.practiceTag}>0{index + 1} • {practice.tag}</Text>
                    <TouchableOpacity
                      onPress={() => playAudio(practice.title, `practice-${practice.id}`)}
                      disabled={playingId === `practice-${practice.id}`}
                    >
                      <Text style={styles.listenLink}>
                        {playingId === `practice-${practice.id}` ? 'Playing…' : 'Listen'}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.titleRow}>
                    <Text style={[styles.practiceTitle, { fontFamily: serifFont }]}>
                      {practice.title}
                    </Text>
                    <Text style={styles.toggleSign}>{isOpen ? '−' : '+'}</Text>
                  </View>

                  <Text style={styles.practiceDescription}>{practice.description}</Text>

                  {isOpen && (
                    <View style={styles.expandedContent}>
                      <SafeImage
                        uri={practice.image}
                        style={styles.practiceImage}
                        hideOnError
                      />
                      <Text style={styles.practiceDetails}>{practice.details}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      {/* Espresso Footer Band */}
      <View style={styles.bandEspresso}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrowGold}>HERITAGE STEWARDSHIP</Text>
          <Text style={[styles.espressoTitle, { fontFamily: serifFont }]}>Preserving Heritage</Text>
          <Text style={styles.espressoText}>
            These cultural practices have been preserved for centuries and continue to be an integral part of daily life in Harar. Understanding and respecting these traditions offers deeper insight into the living tapestry of this historic city.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F4',
  },
  bandCream: {
    backgroundColor: '#FAF7F4',
    paddingVertical: 52,
    paddingHorizontal: 28,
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
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.8,
    marginBottom: 8,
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
  grid: {
    width: '100%',
  },
  gridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  practiceItem: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingVertical: 24,
  },
  practiceItemDesktop: {
    width: '47%',
  },
  practiceMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  practiceTag: {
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
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  practiceTitle: {
    fontSize: 24,
    color: '#1C1917',
    flex: 1,
  },
  toggleSign: {
    fontSize: 26,
    color: '#B27456',
    marginLeft: 12,
  },
  practiceDescription: {
    fontSize: 15,
    color: '#4A423C',
    lineHeight: 24,
  },
  expandedContent: {
    marginTop: 18,
  },
  practiceImage: {
    width: '100%',
    height: 220,
    marginBottom: 14,
  },
  practiceDetails: {
    fontSize: 15,
    color: '#2A221E',
    lineHeight: 24,
    backgroundColor: '#EFE8E0',
    padding: 16,
  },
  espressoTitle: {
    fontSize: 28,
    color: '#FAF7F4',
    marginBottom: 12,
  },
  espressoText: {
    fontSize: 16,
    color: '#D6CCC3',
    lineHeight: 26,
    maxWidth: 760,
  },
});
