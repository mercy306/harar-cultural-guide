import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function StoriesScreen() {
  const [selectedStory, setSelectedStory] = useState(null);
  const [playingId, setPlayingId] = useState(null);

  // Function to render text with audio for Harari words
  const renderTextWithAudio = (text, storyId) => {
    const harariWords = ['Harar', 'Jugol', 'Bunna', 'Shai', 'Injera', 'Wat', 'Mesob', 'Suqutat Bari', 'Argob Bari', 'Assumiy Bari', 'Asmadin Bari', 'Badri Bari'];
    
    const parts = text.split(new RegExp(`(${harariWords.join('|')})`, 'g'));
    
    return parts.map((part, index) => {
      if (harariWords.includes(part)) {
        const audioId = `${storyId}-${part}-${index}`;
        return (
          <View key={index} style={styles.inlineAudioContainer}>
            <TouchableOpacity
              style={styles.inlineAudioButton}
              onPress={() => playAudio(part, audioId)}
              disabled={playingId === audioId}
            >
              <Text style={styles.inlineAudioIcon}>
                {playingId === audioId ? '🔊' : '🔈'}
              </Text>
            </TouchableOpacity>
            <Text style={styles.harariWord}>{part}</Text>
          </View>
        );
      }
      return <Text key={index}>{part}</Text>;
    });
  };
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

  const stories = [
    {
     id: 1,
     title: 'The Legend of the Hyena Men',
      category: 'Folklore',
      duration: '5 min read',
     icon: '🐺',
      summary: 'The fascinating story of how Harar became the only city where humans and hyenas coexist.',
     content: 'For centuries, spotted hyenas have roamed Harar at night. This unique relationship began during wartime when the city was under siege.\n\nThe hyenas helped by scavenging waste and keeping streets clean. In return, people began feeding them.\n\nEvery night, hyena men prepare meat and call hyenas from the hills with distinctive sounds. This tradition has been passed down through generations.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/The_Hyena_Man_of_Harar.jpg',
    },
    {
     id: 2,
     title: 'Arthur Rimbaud in Harar',
      category: 'History',
      duration: '7 min read',
     icon: '✍️',
      summary: 'The tale of the famous French poet who abandoned poetry to become a merchant.',
     content: 'Arthur Rimbaud arrived in Harar in 1880 at age 26, having already written all his famous poetry. He abandoned literature for commerce.\n\nHe worked as a trader dealing in coffee, hides, and incense. His letters home provide valuable insights into 19th century Harar life.\n\nHis house still stands today as a museum, representing Harar as a crossroads of cultures.',
      image: 'https://route-pricing-server-production-production.up.railway.app/media/railbucket-production-ofnqas/68554ba55e93f506e5b479f9_photo_41d3f86dc9.jpeg',
    },
    {
     id: 3,
     title: 'The Building of the Jugol Wall',
      category: 'History',
      duration: '6 min read',
     icon: '🧱',
      summary: 'How Harars famous fortified wall was constructed to protect the ancient city.',
     content: 'The Jugol wall was constructed between the 7th and 13th centuries, stretching 5 kilometers around the old city.\n\nIt was built to protect from threats and control trade routes. The wall has five historic gates, each with its own story.\n\nStones were quarried locally using traditional methods. Today it is a UNESCO World Heritage Site.',
      image: 'https://www.historyhit.com/app/uploads/2020/11/shutterstock_Harar-Walls-1.jpg',
    },
    {
     id: 4,
     title: 'The Colorful Gates of Harar',
      category: 'Culture',
      duration: '4 min read',
     icon: '🚪',
      summary: 'Each of Harars five gates has a name, history, and special place in locals hearts.',
     content: 'The five gates carry deep cultural significance.\n\n🚪 Assum Gate: Known for hyena feeding ceremonies. This is the most famous gate where the unique hyena feeding tradition takes place every night.\n\n🎨 Buda Gate: Associated with traditional crafts and artisans. Many skilled craftsmen have their workshops near this historic entrance.\n\n🕌 Suktat Bari Gate: Located near important mosques and religious sites. This gate serves the spiritual heart of the old city.\n\n🐪 Erer Gate: Faces ancient trade routes and once welcomed caravans from distant lands carrying goods and stories.\n\n🛕 Fallana Bari Gate: The traditional entrance for travelers and pilgrims visiting Harar\'s sacred sites.\n\nEach gate opens to a different neighborhood with its own character, traditions, and community stories.',
     gateImages: [
       { name: 'Suqutat Bari (Amharic: Sanga ber)', image: 'C:\Users\BSD\Downloads\download (2).jpg' },
       { name: 'Argob Bari (Amharic: Erer ber)', image: 'C:\Users\BSD\Downloads\download (3).jpg' },
       { name: 'Assumiy Bari (Amharic: Falana ber)', image: 'C:\Users\BSD\Downloads\images.jpg' },
       { name: 'Asmadin Bari (Amharic: Shewa ber)', image: 'C:\Users\BSD\Downloads\download.jpg' },
       { name: 'Badri Bari (Amharic: Buda ber)', image: 'C:\Users\BSD\Downloads\download (1).jpg' }
     ],
    
    },
    {
     id: 5,
     title: 'The Spice Markets of Harar',
      category: 'Culture',
      duration: '5 min read',
     icon: '🌶️',
      summary: 'A journey through the aromatic world of Harars legendary spice markets.',
     content: 'Step into the spice markets and enter a sensory wonderland filled with cardamom, cinnamon, cumin, and famous berbere spice.\n\nFor over a thousand years, Harar has connected Africa with the Arabian Peninsula through trade.\n\nVendors display wares in colorful mounds. Berbere, the fiery red spice blend, is most iconic with every family having its own recipe.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    },
    {
     id: 6,
     title: 'The Coffee Ceremony Tradition',
      category: 'Culture',
      duration: '6 min read',
     icon: '☕',
      summary: 'The sacred ritual of coffee in Harari homes, where every cup tells a story.',
     content: 'In Harar, coffee is far more than a beverage - it is a ceremony and social institution.\n\nThe traditional ceremony can last up to three hours with three rounds: Abol, Tona, and Baraka.\n\nThe host roasts green beans over coals, grinds them with mortar and pestle, and brews in a jebena clay pot. Each round represents transformation and community bonding.',
      image: 'https://images.unsplash.com/photo-14954744742539-9c28e6a2b8c6?w=600&h=400&fit=crop',
    },
  ];

  const categories = ['All', 'History', 'Culture', 'Folklore'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredStories = selectedCategory === 'All' 
    ? stories 
    : stories.filter(story => story.category === selectedCategory);

 return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Local Stories & Heritage</Text>
          <Text style={styles.headerSubtitle}>Tales from the Ancient City</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
             style={[
               styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
               styles.categoryChipText,
                selectedCategory === category && styles.categoryChipTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {filteredStories.map((story) => (
          <TouchableOpacity 
            key={story.id}
           style={styles.storyCard}
            onPress={() => setSelectedStory(selectedStory === story.id ? null : story.id)}
          >
            <View style={styles.storyHeader}>
              <Text style={styles.storyIcon}>{story.icon}</Text>
              <View style={styles.storyMeta}>
                <Text style={styles.storyTitle}>{story.title}</Text>
                <View style={styles.storyDetails}>
                  <Text style={styles.storyCategory}>{story.category}</Text>
                  <Text style={styles.storyDuration}>{story.duration}</Text>
                </View>
              </View>
            </View>
            
            <Text style={styles.storySummary}>{story.summary}</Text>
            
            {selectedStory === story.id && (
              <View style={styles.expandedContent}>
                <Image 
                  source={{ uri: story.image }} 
                 style={styles.storyImage}
                 resizeMode="cover"
                />
                <Text style={styles.storyContent}>{renderTextWithAudio(story.content, story.id)}</Text>
                
                {/* Show individual gate images for the Gates story */}
                {story.id === 4 && story.gateImages && (
                  <View style={styles.gatesContainer}>
                    <Text style={styles.gatesTitle}>📸 The Five Gates of Harar</Text>
                    {story.gateImages.map((gate, index) => (
                      <View key={index} style={styles.gateItem}>
                        <Image 
                          source={{ uri: gate.image }} 
                          style={styles.gateImage}
                          resizeMode="cover"
                        />
                        <View style={styles.gateNameRow}>
                          <TouchableOpacity
                            style={styles.audioButton}
                            onPress={() => playAudio(gate.name, `gate-${index}`)}
                            disabled={playingId === `gate-${index}`}
                          >
                            <Text style={styles.audioIcon}>
                              {playingId === `gate-${index}` ? '🔊' : '🔈'}
                            </Text>
                          </TouchableOpacity>
                          <Text style={styles.gateName}>{gate.name}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}
            
            <Text style={styles.expandHint}>
              {selectedStory === story.id ? '▼ Tap to collapse' : '▶ Tap to read more'}
            </Text>
          </TouchableOpacity>
        ))}

        <View style={styles.footerSection}>
          <Text style={styles.footerTitle}>Preserving Oral Traditions</Text>
          <Text style={styles.footerText}>
            These stories have been passed down through generations in Harar, preserving 
            the city's rich cultural heritage. They represent the living memory of one 
            of Africa's oldest continuously inhabited cities.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#14100E',
  },
  header: {
    backgroundColor: '#5C3422',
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
  categoriesScroll: {
    maxHeight: 50,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 8,
    backgroundColor: '#241C18',
    borderWidth: 2,
    borderColor: '#B5652D',
  },
  categoryChipActive: {
    backgroundColor: '#B5652D',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#F0C27B',
    fontWeight: 'bold',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  storyCard: {
    backgroundColor: '#241C18',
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
  storyHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  storyIcon: {
    fontSize: 36,
    marginRight: 15,
  },
  storyMeta: {
    flex: 1,
  },
  storyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F0C27B',
    marginBottom: 6,
  },
  storyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  storyCategory: {
    fontSize: 13,
    color: '#D2B48C',
    fontWeight: 'bold',
  },
  storyDuration: {
    fontSize: 13,
    color: '#D2B48C',
  },
  storySummary: {
    fontSize: 15,
    color: '#D2B48C',
    lineHeight: 22,
  },
  expandedContent: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  storyImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 15,
  },
  storyContent: {
    fontSize: 15,
    color: '#D2B48C',
    lineHeight: 24,
  },
  inlineAudioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inlineAudioButton: {
    backgroundColor: '#B5652D',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  inlineAudioIcon: {
    fontSize: 10,
    color: '#fff',
  },
  harariWord: {
    fontSize: 15,
    color: '#F0C27B',
    fontWeight: '600',
  },
  gatesContainer: {
    marginTop: 20,
  },
  gatesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F0C27B',
    marginBottom: 15,
    textAlign: 'center',
  },
  gateItem: {
    marginBottom: 15,
    alignItems: 'center',
  },
  gateImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 8,
  },
  gateNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioButton: {
    backgroundColor: '#B5652D',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  audioIcon: {
    fontSize: 16,
    color: '#fff',
  },
  gateName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D2B48C',
    textAlign: 'center',
  },
  expandHint: {
    fontSize: 13,
    color: '#D2B48C',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  footerSection: {
    backgroundColor: '#241C18',
    margin: 15,
    padding: 20,
    borderRadius: 12,
  },
  footerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F0C27B',
    marginBottom: 12,
  },
  footerText: {
    fontSize: 15,
    color: '#E6D5C3',
    lineHeight: 23,
  },
});
