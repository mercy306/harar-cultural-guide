import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function TraditionalFoodsScreen() {
  const [selectedFood, setSelectedFood] = useState(null);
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

  const foods = [
    {
     id: 1,
     name: 'Kita Fitfit',
     description: 'Kita Fitfit is made from torn pieces of flatbread mixed with spices, butter, and sometimes yogurt. It is often eaten for breakfast or lunch.',
      ingredients: ['Flatbread (kita)','Butter or oil','Spices','Yogurt (optional)'],
      image: 'https://live.staticflickr.com/5219/5402008189_5a619a00c3_b.jpg', // Ethiopian food
    },
    
    {
     id: 3,
     name: 'Muqmad',
     description: 'It is made from beef that is cut into small pieces, dried, and then cooked with spices and oil. The drying process helps preserve the meat so it can be stored for a long time.',
      ingredients: ['Beef (cut into small pieces)','Oil or butter','Salt','Garlic','Onion','Traditional spices'],
      image: 'https://images.openai.com/static-rsc-1/G4dz8QE7Z8FgwI7nThFvmELPlg4BD6md7TgTSBRAIWCTYQn9KBDDQAQnFj922JVhZTfQj_A5mbWWuhqvq0xmZpS9_XKI4irirXzEdEGBRrRR9pCH2iF-_v62cY5BHT6oeHaniAQ3t7Xy0rocVTYt4w', // Dried meat
    },
    {
     id: 4,
     name: 'Hulbat Marahaq',
     description: 'a thick stew made from crushed or mashed beans, cooked with spices, onion, and oil.',
      ingredients: ['Beans (usually fava beans or kidney beans)','Onion','Garlic','Oil or butter','Salt','Traditional spices','Water'],
      image: 'https://allaboutethio.com/images/habish.jpg', // Bean stew
    },
    {
     id: 5,
     name: 'Baklava',
     description: 'Sweet pastry influenced by Middle Eastern cuisine. Layers of filo filled with nuts and sweetened with honey syrup.',
      ingredients: ['Filo pastry', 'Walnuts', 'Honey', 'Sugar', 'Butter', 'Cinnamon'],
      image: 'https://www.thespruceeats.com/thmb/CdcbG-kgftT4dzyumCNbI2tYwsk%3D/1500x0/filters%3Ano_upscale%28%29%3Amax_bytes%28150000%29%3Astrip_icc%28%29/PistachioBaklava-GettyImages-183422455-5997abb09abed50010b57402.jpg', // Baklava
    },
    {
     id: 6,
     name: 'Harari Tea',
     description: 'Traditional spiced tea brewed with local herbs and spices. Often served during coffee ceremonies as an alternative.',
      ingredients: ['Black tea', 'Cardamom', 'Cinnamon', 'Cloves', 'Ginger', 'Honey'],
      image: 'https://serengetiteas.com/cdn/shop/products/36_00075c7a-4a51-456e-a69f-c96366614ccd.jpg?v=1648642882', // Spiced tea
    },
    {
     id: 7,
     name: 'Sambusa',
     description: 'Triangular pastry filled with spiced lentils, meat, or vegetables. Popular snack especially during Ramadan.',
      ingredients: ['Flour', 'Lentils or meat', 'Onions', 'Berbere', 'Oil for frying'],
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600', // Samosa
    },
    {
     id: 8,
     name: 'Fatira',
     description: 'It is a soft flatbread cooked with egg, usually folded or layered. After cooking, it is often served with honey or sugar, which gives it a sweet taste.',
      ingredients: ['Wheat flour','Eggs','Water','Salt','Oil','butter','Honey or sugar(for serving)'],
      image: 'https://cdn.tasteatlas.com/images/dishes/f99dcc3dfcc642348a40b19f51f32b74.jpg', // Flatbread
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Traditional Foods</Text>
        <Text style={styles.headerSubtitle}>A Culinary Journey Through Harar</Text>
      </View>

      <View style={styles.introSection}>
        <Text style={styles.introText}>
          Harari cuisine is a delightful blend of Ethiopian traditions with influences from 
          Arab, Indian, and Italian cultures. The food reflects the city's history as a 
          trading hub and its position along ancient commerce routes.
        </Text>
      </View>

      

      {foods.map((food) => (
        <TouchableOpacity 
          key={food.id}
        style={styles.foodCard}
          onPress={() => setSelectedFood(selectedFood === food.id ? null : food.id)}
        >
          <Image 
            source={{ uri: food.image }} 
          style={styles.foodImage}
          resizeMode="cover"
          />
          <View style={styles.foodInfo}>
            <View style={styles.foodNameRow}>
              <TouchableOpacity
                style={styles.audioButton}
                onPress={() => playAudio(food.name, `food-${food.id}`)}
                disabled={playingId === `food-${food.id}`}
              >
                <Text style={styles.audioIcon}>
                  {playingId === `food-${food.id}` ? '🔊' : '🔈'}
                </Text>
              </TouchableOpacity>
              <Text style={styles.foodName}>{food.name}</Text>
            </View>
            <Text style={styles.foodDescription} numberOfLines={2}>
              {food.description}
            </Text>
            
            {selectedFood === food.id && (
              <View style={styles.expandedContent}>
                <Text style={styles.ingredientsTitle}>Key Ingredients:</Text>
                <View style={styles.ingredientsList}>
                  {food.ingredients.map((ingredient, index) => (
                    <View key={index} style={styles.ingredientItem}>
                      <TouchableOpacity
                        style={styles.smallAudioButton}
                        onPress={() => playAudio(ingredient, `ingredient-${food.id}-${index}`)}
                        disabled={playingId === `ingredient-${food.id}-${index}`}
                      >
                        <Text style={styles.smallAudioIcon}>
                          {playingId === `ingredient-${food.id}-${index}` ? '🔊' : '🔈'}
                        </Text>
                      </TouchableOpacity>
                      <Text style={styles.ingredientDot}>•</Text>
                      <Text style={styles.ingredientText}>{ingredient}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.diningTipsSection}>
        <Text style={styles.tipsTitle}>Dining Etiquette in Harar</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>🤝</Text>
          <Text style={styles.tipText}>
            Meals are often communal. Sharing food from the same plate is a sign of friendship and respect.
          </Text>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>☕</Text>
          <Text style={styles.tipText}>
            Coffee ceremonies can last up to 2 hours. It's polite to stay for all three rounds if invited.
          </Text>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>🙏</Text>
          <Text style={styles.tipText}>
            Always wash your hands before meals. Traditional dining uses the right hand only.
          </Text>
        </View>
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
  introSection: {
    backgroundColor: '#1A1A1A',
    margin: 15,
    padding: 18,
    borderRadius: 10,
  },
  introText: {
    fontSize: 15,
    color: '#D2B48C',
    lineHeight: 23,
  },
  categoriesScroll: {
    maxHeight: 50,
    marginBottom: 10,
  },
  categoryChip: {
    backgroundColor: '#8B4513',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 8,
  },
  categoryChipText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  foodCard: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  foodImage: {
    width: '100%',
    height: 200,
  },
  foodInfo: {
    padding: 18,
  },
  foodNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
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
  smallAudioButton: {
    backgroundColor: '#8B4513',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  smallAudioIcon: {
    fontSize: 12,
    color: '#fff',
  },
  foodName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#E0A96D',
  },
  foodDescription: {
    fontSize: 16,
    color: '#E6D5C3',
    lineHeight: 24,
  },
  expandedContent: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  ingredientsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E0A96D',
    marginBottom: 12,
  },
  ingredientsList: {
    marginLeft: 5,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ingredientDot: {
    fontSize: 16,
    color: '#E0A96D',
    marginRight: 8,
  },
  ingredientText: {
    fontSize: 16,
    color: '#E6D5C3',
    flex: 1,
  },
  typeLabel: {
    fontSize: 12,
    color: '#D2B48C',
    marginTop: 3,
  },
  diningTipsSection: {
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
  tipsTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#E0A96D',
    marginBottom: 18,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
  },
  tipIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#D2B48C',
    lineHeight: 20,
    flex: 1,
  },
});
