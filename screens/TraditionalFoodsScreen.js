import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, useWindowDimensions } from 'react-native';
import SafeImage from '../components/SafeImage';
import EditorialHero from '../components/EditorialHero';

export default function TraditionalFoodsScreen() {
  const [selectedFood, setSelectedFood] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const [selectedTag, setSelectedTag] = useState('ALL');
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

  const foods = [
    {
      id: 1,
      name: 'Kita Fitfit',
      tag: 'BREAKFAST',
      description: 'Made from torn pieces of flatbread mixed with spices, butter, and sometimes yogurt. Often eaten for breakfast or lunch.',
      ingredients: ['Flatbread (kita)', 'Butter or oil', 'Spices', 'Yogurt (optional)'],
      image: 'https://live.staticflickr.com/5219/5402008189_5a619a00c3_b.jpg',
    },
    {
      id: 3,
      name: 'Muqmad',
      tag: 'PRESERVED',
      description: 'Beef cut into small pieces, dried, and cooked with spices and oil. The drying process preserves the meat for long-term storage.',
      ingredients: ['Beef (small pieces)', 'Oil or butter', 'Salt', 'Garlic', 'Onion', 'Traditional spices'],
      image: 'https://images.openai.com/static-rsc-1/G4dz8QE7Z8FgwI7nThFvmELPlg4BD6md7TgTSBRAIWCTYQn9KBDDQAQnFj922JVhZTfQj_A5mbWWuhqvq0xmZpS9_XKI4irirXzEdEGBRrRR9pCH2iF-_v62cY5BHT6oeHaniAQ3t7Xy0rocVTYt4w',
    },
    {
      id: 4,
      name: 'Hulbat Marahaq',
      tag: 'STEW',
      description: 'A thick stew made from crushed or mashed beans, cooked with spices, onion, and oil.',
      ingredients: ['Fava or kidney beans', 'Onion', 'Garlic', 'Oil or butter', 'Salt', 'Traditional spices'],
      image: 'https://allaboutethio.com/images/habish.jpg',
    },
    {
      id: 5,
      name: 'Baklava',
      tag: 'PASTRY',
      description: 'Sweet pastry influenced by Middle Eastern cuisine. Layers of filo filled with nuts and sweetened with honey syrup.',
      ingredients: ['Filo pastry', 'Walnuts', 'Honey', 'Sugar', 'Butter', 'Cinnamon'],
      image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600',
    },
    {
      id: 6,
      name: 'Harari Tea',
      tag: 'BEVERAGE',
      description: 'Traditional spiced tea brewed with local herbs and spices. Often served during coffee ceremonies as an alternative.',
      ingredients: ['Black tea', 'Cardamom', 'Cinnamon', 'Cloves', 'Ginger', 'Honey'],
      image: 'https://serengetiteas.com/cdn/shop/products/36_00075c7a-4a51-456e-a69f-c96366614ccd.jpg?v=1648642882',
    },
    {
      id: 7,
      name: 'Sambusa',
      tag: 'SNACK',
      description: 'Triangular pastry filled with spiced lentils, meat, or vegetables. Popular snack especially during Ramadan.',
      ingredients: ['Flour', 'Lentils or meat', 'Onions', 'Berbere', 'Oil for frying'],
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',
    },
    {
      id: 8,
      name: 'Fatira',
      tag: 'FLATBREAD',
      description: 'Soft flatbread cooked with egg, usually folded or layered and served with honey or sugar.',
      ingredients: ['Wheat flour', 'Eggs', 'Water', 'Salt', 'Oil & butter', 'Honey or sugar'],
      image: 'https://cdn.tasteatlas.com/images/dishes/f99dcc3dfcc642348a40b19f51f32b74.jpg',
    },
  ];

  const foodTags = ['ALL', 'BREAKFAST', 'STEW', 'PRESERVED', 'PASTRY', 'SNACK', 'FLATBREAD', 'BEVERAGE'];
  const filteredFoods = selectedTag === 'ALL'
    ? foods
    : foods.filter((f) => f.tag === selectedTag);

  return (
    <ScrollView style={styles.container}>
      <EditorialHero
        headlineSans="TASTE CENTURIES OF"
        headlineSerif="HARARI CULINARY ART"
        lead="A culinary crossroads blending Ethiopian highland spices with Arabian, Indian, and Mediterranean trade influences."
        badgeTop="SPICE"
        badgeBottom="ROUTE"
        backImage="https://live.staticflickr.com/5219/5402008189_5a619a00c3_b.jpg"
        frontImage="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
        edgeImage="https://serengetiteas.com/cdn/shop/products/36_00075c7a-4a51-456e-a69f-c96366614ccd.jpg?v=1648642882"
        backIcon="🍲"
        frontIcon="🥟"
      />

      {/* Cream Intro Spread */}
      <View style={styles.bandCream}>
        <View style={[styles.bandInner, isDesktop && styles.spreadDesktop]}>
          <View style={isDesktop ? styles.spreadLeft : styles.spreadFull}>
            <Text style={styles.eyebrow}>CULINARY CROSSROADS</Text>
            <Text style={[styles.spreadTitle, { fontFamily: serifFont }]}>
              Flavors Along Ancient Trade Routes
            </Text>
          </View>
          <View style={isDesktop ? styles.spreadRight : styles.spreadFull}>
            <Text style={styles.spreadBody}>
              Harari cuisine is a delightful blend of Ethiopian traditions with influences from Arab, Indian, and Italian cultures—reflecting the city's centuries-old role as a vibrant commercial hub.
            </Text>
          </View>
        </View>
      </View>

      {/* Warm Stone Band: Dish Chapters */}
      <View style={styles.bandStone}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrowDark}>SIGNATURE DISHES</Text>
          <Text style={[styles.bandHeading, { fontFamily: serifFont }]}>Traditional Foods</Text>

          <View style={styles.filterRow}>
            {foodTags.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[styles.filterPill, selectedTag === tag && styles.filterPillActive]}
                onPress={() => setSelectedTag(tag)}
              >
                <Text style={[styles.filterPillText, selectedTag === tag && styles.filterPillTextActive]}>
                  {tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
            {filteredFoods.map((food, index) => {
              const isOpen = selectedFood === food.id;
              const foodTags = ['ALL', 'BREAKFAST', 'STEW', 'PRESERVED', 'PASTRY', 'SNACK', 'FLATBREAD', 'BEVERAGE'];
  const filteredFoods = selectedTag === 'ALL'
    ? foods
    : foods.filter((f) => f.tag === selectedTag);

  return (
                <TouchableOpacity
                  key={food.id}
                  style={[styles.foodItem, isDesktop && styles.foodItemDesktop]}
                  onPress={() => setSelectedFood(isOpen ? null : food.id)}
                  activeOpacity={0.88}
                >
                  <SafeImage
                    uri={food.image}
                    style={styles.foodImage}
                    fallbackIcon="🍲"
                    fallbackText={food.name}
                  />
                  <View style={styles.foodBody}>
                    <View style={styles.metaRow}>
                      <Text style={styles.foodIndex}>0{index + 1} • {food.tag}</Text>
                      <TouchableOpacity
                        onPress={() => playAudio(food.name, `food-${food.id}`)}
                        disabled={playingId === `food-${food.id}`}
                      >
                        <Text style={styles.listenLink}>
                          {playingId === `food-${food.id}` ? 'Playing…' : 'Listen'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={[styles.foodName, { fontFamily: serifFont }]}>{food.name}</Text>
                    <Text style={styles.foodDescription}>{food.description}</Text>

                    <Text style={styles.ingredientsToggle}>
                      {isOpen ? '− Hide Ingredients' : '+ View Key Ingredients'}
                    </Text>

                    {isOpen && (
                      <View style={styles.ingredientsBox}>
                        {food.ingredients.map((ingredient, i) => (
                          <TouchableOpacity
                            key={i}
                            style={styles.ingredientPill}
                            onPress={() => playAudio(ingredient, `ing-${food.id}-${i}`)}
                          >
                            <Text style={styles.ingredientText}>{ingredient}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      {/* Espresso Etiquette Band */}
      <View style={styles.bandEspresso}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrowGold}>HOSPITALITY</Text>
          <Text style={[styles.espressoTitle, { fontFamily: serifFont }]}>
            Dining Etiquette in Harar
          </Text>
          <View style={[styles.tipsGrid, isDesktop && styles.tipsGridDesktop]}>
            {[
              { num: '01', text: 'Meals are often communal. Sharing food from the same plate is a sign of friendship and respect.' },
              { num: '02', text: 'Coffee ceremonies can last up to 2 hours. It is polite to stay for all three rounds when invited.' },
              { num: '03', text: 'Always wash your hands before meals. Traditional dining uses the right hand only.' },
            ].map((tip) => (
              <View key={tip.num} style={[styles.tipItem, isDesktop && styles.tipItemDesktop]}>
                <Text style={styles.tipNum}>{tip.num}</Text>
                <Text style={styles.tipText}>{tip.text}</Text>
              </View>
            ))}
          </View>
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
    paddingVertical: 48,
    paddingHorizontal: 28,
  },
  bandStone: {
    backgroundColor: '#D6CCC3',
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
  spreadDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 48,
  },
  spreadLeft: {
    width: '40%',
  },
  spreadRight: {
    width: '55%',
    justifyContent: 'center',
  },
  spreadFull: {
    width: '100%',
    marginBottom: 16,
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
  spreadTitle: {
    fontSize: 32,
    color: '#1C1917',
    lineHeight: 38,
  },
  spreadBody: {
    fontSize: 16,
    color: '#4A423C',
    lineHeight: 26,
  },
  bandHeading: {
    fontSize: 32,
    color: '#1C1917',
    marginBottom: 20,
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
  grid: {
    width: '100%',
  },
  gridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  foodItem: {
    width: '100%',
    backgroundColor: '#FAF7F4',
    marginBottom: 24,
    overflow: 'hidden',
  },
  foodItemDesktop: {
    width: '48.5%',
  },
  foodImage: {
    width: '100%',
    height: 220,
  },
  foodBody: {
    padding: 22,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  foodIndex: {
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
  foodName: {
    fontSize: 23,
    color: '#1C1917',
    marginBottom: 8,
  },
  foodDescription: {
    fontSize: 14,
    color: '#4A423C',
    lineHeight: 22,
    marginBottom: 14,
  },
  ingredientsToggle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1917',
    textDecorationLine: 'underline',
  },
  ingredientsBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#E2D8CE',
  },
  ingredientPill: {
    borderWidth: 1,
    borderColor: '#C7BCB4',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  ingredientText: {
    fontSize: 12,
    color: '#4A423C',
    fontWeight: '600',
  },
  espressoTitle: {
    fontSize: 28,
    color: '#FAF7F4',
    marginBottom: 24,
  },
  tipsGrid: {
    width: '100%',
  },
  tipsGridDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 24,
  },
  tipItem: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(214, 204, 195, 0.25)',
    paddingTop: 16,
    marginBottom: 20,
  },
  tipItemDesktop: {
    width: '31%',
    marginBottom: 0,
  },
  tipNum: {
    fontSize: 11,
    fontWeight: '800',
    color: '#F0C27B',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#D6CCC3',
    lineHeight: 22,
  },
});
