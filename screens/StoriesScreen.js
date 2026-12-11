import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Platform, useWindowDimensions } from 'react-native';
import SafeImage from '../components/SafeImage';
import EditorialHero from '../components/EditorialHero';

export default function StoriesScreen() {
  const [selectedStory, setSelectedStory] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState([]);
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;
  const serifFont = Platform.OS === 'web' ? 'Georgia, "Times New Roman", serif' : 'serif';

  const renderTextWithAudio = (text, storyId) => {
    const harariWords = ['Harar', 'Jugol', 'Bunna', 'Shai', 'Injera', 'Wat', 'Mesob', 'Suqutat Bari', 'Argob Bari', 'Assumiy Bari', 'Asmadin Bari', 'Badri Bari'];
    const parts = text.split(new RegExp(`(${harariWords.join('|')})`, 'g'));
    return parts.map((part, index) => {
      if (harariWords.includes(part)) {
        const audioId = `${storyId}-${part}-${index}`;
        return (
          <Text
            key={index}
            style={styles.harariWord}
            onPress={() => playAudio(part, audioId)}
          >
            {part}
          </Text>
        );
      }
      return <Text key={index}>{part}</Text>;
    });
  };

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

  const stories = [
    {
      id: 1,
      title: 'The Legend of the Hyena Men',
      category: 'Folklore',
      duration: '5 min read',
      summary: 'The fascinating story of how Harar became the only city where humans and hyenas coexist.',
      content: 'For centuries, spotted hyenas have roamed Harar at night. This unique relationship began during wartime when the city was under siege.\n\nThe hyenas helped by scavenging waste and keeping streets clean. In return, people began feeding them.\n\nEvery night, hyena men prepare meat and call hyenas from the hills with distinctive sounds. This tradition has been passed down through generations.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg',
    },
    {
      id: 2,
      title: 'Arthur Rimbaud in Harar',
      category: 'History',
      duration: '7 min read',
      summary: 'The tale of the famous French poet who abandoned poetry to become a merchant.',
      content: 'Arthur Rimbaud arrived in Harar in 1880 at age 26, having already written all his famous poetry. He abandoned literature for commerce.\n\nHe worked as a trader dealing in coffee, hides, and incense. His letters home provide valuable insights into 19th century Harar life.\n\nHis house still stands today as a museum, representing Harar as a crossroads of cultures.',
      image: null,
    },
    {
      id: 3,
      title: 'The Building of the Jugol Wall',
      category: 'History',
      duration: '6 min read',
      summary: 'How Harar\'s famous fortified wall was constructed to protect the ancient city.',
      content: 'The Jugol wall was constructed between the 7th and 13th centuries, stretching 5 kilometers around the old city.\n\nIt was built to protect from threats and control trade routes. The wall has five historic gates, each with its own story.\n\nStones were quarried locally using traditional methods. Today it is a UNESCO World Heritage Site.',
      image: 'https://www.historyhit.com/app/uploads/2020/11/shutterstock_Harar-Walls-1.jpg',
    },
    {
      id: 4,
      title: 'The Colorful Gates of Harar',
      category: 'Culture',
      duration: '4 min read',
      summary: 'Each of Harar\'s five gates has a name, history, and special place in locals\' hearts.',
      content: 'The five gates carry deep cultural significance.\n\nAssum Gate: Known for hyena feeding ceremonies every night.\n\nBuda Gate: Associated with traditional crafts and artisans.\n\nSuktat Bari Gate: Located near important mosques and spiritual sites.\n\nErer Gate: Faces ancient trade routes welcoming caravans.\n\nFallana Bari Gate: Traditional entrance for travelers and pilgrims visiting Harar\'s sacred sites.',
      gateImages: [
        { name: 'Suqutat Bari (Amharic: Sanga ber)' },
        { name: 'Argob Bari (Amharic: Erer ber)' },
        { name: 'Assumiy Bari (Amharic: Falana ber)' },
        { name: 'Asmadin Bari (Amharic: Shewa ber)' },
        { name: 'Badri Bari (Amharic: Buda ber)' },
      ],
    },
    {
      id: 5,
      title: 'The Spice Markets of Harar',
      category: 'Culture',
      duration: '5 min read',
      summary: 'A journey through the aromatic world of Harar\'s legendary spice markets.',
      content: 'Step into the spice markets and enter a sensory wonderland filled with cardamom, cinnamon, cumin, and famous berbere spice.\n\nFor over a thousand years, Harar has connected Africa with the Arabian Peninsula through trade.\n\nVendors display wares in colorful mounds. Berbere, the fiery red spice blend, is most iconic with every family having its own recipe.',
      image: null,
    },
    {
      id: 6,
      title: 'The Coffee Ceremony Tradition',
      category: 'Culture',
      duration: '6 min read',
      summary: 'The sacred ritual of coffee in Harari homes, where every cup tells a story.',
      content: 'In Harar, coffee is far more than a beverage - it is a ceremony and social institution.\n\nThe traditional ceremony can last up to three hours with three rounds: Abol, Tona, and Baraka.\n\nThe host roasts green beans over coals, grinds them with mortar and pestle, and brews in a jebena clay pot. Each round represents transformation and community bonding.',
      image: null,
    },
  ];

  const toggleSaveStory = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categories = ['All', 'History', 'Culture', 'Folklore', 'Saved'];
  const filteredStories = stories.filter((story) => {
    const matchesCategory =
      selectedCategory === 'All'
        ? true
        : selectedCategory === 'Saved'
        ? savedIds.includes(story.id)
        : story.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      story.title.toLowerCase().includes(q) ||
      story.summary.toLowerCase().includes(q) ||
      story.content.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <View style={styles.container}>
      <ScrollView>
        <EditorialHero
          headlineSans="DISCOVER THE TIMELESS"
          headlineSerif="TALES OF HARAR"
          lead="Oral histories, legends of the hyena men, Arthur Rimbaud's merchant years, and the stories behind Harar's five ancient gates."
          badgeTop="ORAL"
          badgeBottom="HISTORY"
          backImage="https://www.historyhit.com/app/uploads/2020/11/shutterstock_Harar-Walls-1.jpg"
          frontImage="https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg"
          edgeImage="https://cloudfront-eu-central-1.images.arcpublishing.com/thenational/AWKLZFXLBGFWO3DGPHGPJQ544U.jpg"
          backIcon="🧱"
          frontIcon="📖"
        />

        {/* Cream Filter & Editorial Stories */}
        <View style={styles.bandCream}>
          <View style={styles.bandInner}>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.eyebrow}>ARCHIVE</Text>
                <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>Local Stories</Text>
              </View>
              <View style={styles.filterRow}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      selectedCategory === category && styles.categoryChipActive,
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text
                      style={[
                        styles.categoryChipText,
                        selectedCategory === category && styles.categoryChipTextActive,
                      ]}
                    >
                      {category.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.searchWrap}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search stories by keyword (e.g. hyena, Rimbaud, gate)..."
                placeholderTextColor="#786D65"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
              {filteredStories.length === 0 && (
                <Text style={styles.emptyText}>
                  {selectedCategory === 'Saved'
                    ? 'No saved stories yet. Tap "Save" on any story to bookmark it.'
                    : 'No stories matched your search.'}
                </Text>
              )}
              {filteredStories.map((story, index) => {
                const isOpen = selectedStory === story.id;
                const isSaved = savedIds.includes(story.id);
                return (
                  <TouchableOpacity
                    key={story.id}
                    style={[styles.storyItem, isDesktop && styles.storyItemDesktop]}
                    onPress={() => setSelectedStory(isOpen ? null : story.id)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.storyMetaRow}>
                      <Text style={styles.storyCategory}>
                        0{index + 1} • {story.category.toUpperCase()}
                      </Text>
                      <View style={styles.storyActionsRight}>
                        <TouchableOpacity onPress={() => toggleSaveStory(story.id)}>
                          <Text style={styles.saveLink}>{isSaved ? 'Saved ✓' : 'Save'}</Text>
                        </TouchableOpacity>
                        <Text style={styles.storyDuration}>{story.duration}</Text>
                      </View>
                    </View>

                    <View style={styles.titleRow}>
                      <Text style={[styles.storyTitle, { fontFamily: serifFont }]}>
                        {story.title}
                      </Text>
                      <Text style={styles.toggleSign}>{isOpen ? '−' : '+'}</Text>
                    </View>

                    <Text style={styles.storySummary}>{story.summary}</Text>

                    {isOpen && (
                      <View style={styles.expandedContent}>
                        <View style={styles.narrationRow}>
                          <TouchableOpacity
                            style={styles.narrationBtn}
                            onPress={() => playAudio(`${story.title}. ${story.content}`, `full-story-${story.id}`)}
                          >
                            <Text style={styles.narrationBtnText}>
                              {playingId === `full-story-${story.id}` ? 'NARRATING…' : 'LISTEN TO STORY'}
                            </Text>
                          </TouchableOpacity>
                        </View>
                        <SafeImage
                          uri={story.image}
                          style={styles.storyImage}
                          hideOnError
                        />
                        <Text style={styles.storyContent}>
                          {renderTextWithAudio(story.content, story.id)}
                        </Text>

                        {story.id === 4 && story.gateImages && (
                          <View style={styles.gatesContainer}>
                            <Text style={styles.gatesTitle}>THE FIVE GATES OF HARAR</Text>
                            {story.gateImages.map((gate, i) => (
                              <TouchableOpacity
                                key={i}
                                style={styles.gateRow}
                                onPress={() => playAudio(gate.name, `gate-${i}`)}
                              >
                                <Text style={styles.gateName}>{gate.name}</Text>
                                <Text style={styles.listenLink}>
                                  {playingId === `gate-${i}` ? 'Playing…' : 'Listen'}
                                </Text>
                              </TouchableOpacity>
                            ))}
                          </View>
                        )}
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
            <Text style={styles.eyebrowGold}>ORAL TRADITIONS</Text>
            <Text style={[styles.espressoTitle, { fontFamily: serifFont }]}>
              Preserving Oral Traditions
            </Text>
            <Text style={styles.espressoText}>
              These stories have been passed down through generations in Harar, preserving the city's rich cultural heritage and living memory as one of Africa's oldest continuously inhabited cities.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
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
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 24,
    gap: 16,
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
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#C7BCB4',
  },
  categoryChipActive: {
    backgroundColor: '#1C1917',
    borderColor: '#1C1917',
  },
  categoryChipText: {
    fontSize: 11,
    color: '#4A423C',
    fontWeight: '700',
    letterSpacing: 1,
  },
  categoryChipTextActive: {
    color: '#FAF7F4',
  },
  searchWrap: {
    marginBottom: 24,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D6CCC3',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1C1917',
  },
  emptyText: {
    fontSize: 15,
    color: '#6E645D',
    paddingVertical: 24,
  },
  storyActionsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  saveLink: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    textDecorationLine: 'underline',
    letterSpacing: 0.6,
  },
  narrationRow: {
    marginBottom: 14,
    flexDirection: 'row',
  },
  narrationBtn: {
    backgroundColor: '#1C1917',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  narrationBtnText: {
    color: '#FAF7F4',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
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
  storyItem: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingVertical: 24,
  },
  storyItemDesktop: {
    width: '47%',
  },
  storyMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  storyCategory: {
    fontSize: 10,
    color: '#B27456',
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  storyDuration: {
    fontSize: 12,
    color: '#786D65',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  storyTitle: {
    fontSize: 23,
    color: '#1C1917',
    flex: 1,
  },
  toggleSign: {
    fontSize: 26,
    color: '#B27456',
    marginLeft: 12,
  },
  storySummary: {
    fontSize: 15,
    color: '#4A423C',
    lineHeight: 23,
  },
  expandedContent: {
    marginTop: 18,
  },
  storyImage: {
    width: '100%',
    height: 220,
    marginBottom: 14,
  },
  storyContent: {
    fontSize: 15,
    color: '#2A221E',
    lineHeight: 25,
    backgroundColor: '#EFE8E0',
    padding: 18,
  },
  harariWord: {
    fontSize: 15,
    color: '#B27456',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  gatesContainer: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
  },
  gatesTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  gateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
  },
  gateName: {
    fontSize: 14,
    color: '#1C1917',
    fontWeight: '600',
  },
  listenLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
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
