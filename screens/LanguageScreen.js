import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';

export default function LanguageScreen() {
  const [selectedSection, setSelectedSection] = useState('conversations');
  const [searchTerm, setSearchTerm] = useState('');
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
    } else {
      alert('Audio playback is not supported in this browser');
    }
  };

  // 1. Basic Conversations (Expanded)
  const conversations = [
    {
      id: 1,
      title: 'Greetings',
      icon: '👋',
      dialogues: [
        { harari: 'Selam alekum', english: 'Hello', pronunciation: 'seh-LAM ah-LEH-koom' },
        { harari: 'Alekum selam', english: 'Hello (response)', pronunciation: 'ah-LEH-koom seh-LAM' },
        { harari: 'Akhakh indam alay?', english: 'How are you?', pronunciation: 'ah-KHAHK in-dam ah-LAY' },
        { harari: 'An tayib', english: 'I am fine', pronunciation: 'ahn tah-YEEB' },
      ],
    },
    {
      id: 2,
      title: 'Daily Greetings',
      icon: '☀️',
      dialogues: [
        { harari: 'Subeh bair?', english: 'Good morning?', pronunciation: 'soo-beh BYRE' },
        { harari: 'Subeh el khir', english: 'Good morning (response)', pronunciation: 'soo-beh el KHEER' },
        { harari: 'Mesha bair?', english: 'Good evening?', pronunciation: 'meh-SHA BYRE' },
        { harari: 'Mesha el nur', english: 'Good evening (response)', pronunciation: 'meh-SHA el NOOR' },
      ],
    },
    {
      id: 3,
      title: 'Asking About Family',
      icon: '👨‍👩‍👧‍👦',
      dialogues: [
        { harari: 'Akhakh gara indam new?', english: 'How is your family?', pronunciation: 'ah-KHAHK GAH-ra in-dam new' },
        { harari: 'Gara dehna new', english: 'The family is fine', pronunciation: 'GAH-ra DEH-na new' },
        { harari: 'Waloch indam new?', english: 'How are the children?', pronunciation: 'wah-LOCH in-dam new' },
        { harari: 'Waloch dehna yihonal', english: 'The children are fine', pronunciation: 'wah-LOCH DEH-na yee-ho-nal' },
      ],
    },
    {
      id: 4,
      title: 'Farewells',
      icon: '👋',
      dialogues: [
        { harari: 'Dehna ulet', english: 'Goodbye (stay well)', pronunciation: 'DEH-na oo-let' },
        { harari: 'Selam new', english: 'Go with peace', pronunciation: 'seh-LAM new' },
        { harari: 'Minamin', english: 'See you later', pronunciation: 'mee-nah-MEEN' },
      ],
    },
    {
      id: 5,
      title: 'Harari Proverbs & Sayings',
      icon: '💭',
      dialogues: [
        { harari: 'Waha bet yigebal', english: 'Water writes on stone', pronunciation: 'WA-ha BET yig-GEB-al', context: 'Patience achieves everything' },
        { harari: 'Gara dehna, gize dehna', english: 'Good family, good time', pronunciation: 'GAH-ra DEH-na, GEE-zeh DEH-na', context: 'Family brings prosperity' },
        { harari: 'Lij ke enat yemaram', english: 'A child learns from mother', pronunciation: 'LIJ keh eh-NAT yeh-MA-ram', context: 'Importance of parental teaching' },
        { harari: 'Bunna selam yibel', english: 'Coffee brings peace', pronunciation: 'BOON-na seh-LAM yib-BEL', context: 'Hospitality creates harmony' },
      ],
    },
  ];

  // 2. Grammar Section (Expanded)
  const grammarSections = [
    {
      id: 1,
      title: 'Nouns - Singular & Plural',
      icon: '📚',
      examples: [
        { harari: 'gar', english: 'house', type: 'Singular' },
        { harari: 'garač', english: 'houses', type: 'Plural' },
        { harari: 'bet', english: 'room', type: 'Singular' },
        { harari: 'betoč', english: 'rooms', type: 'Plural' },
        { harari: 'lij', english: 'child', type: 'Singular' },
        { harari: 'lajoč', english: 'children', type: 'Plural' },
        { harari: 'walad', english: 'boy', type: 'Singular' },
        { harari: 'waladoč', english: 'boys', type: 'Plural' },
      ],
      rule: 'In Harari, plurals are often formed by adding "-oč" to the singular noun.',
    },
    {
      id: 2,
      title: 'Gender - Male & Female',
      icon: '♂️♀️',
      examples: [
        { harari: 'raga', english: 'old man', type: 'Male' },
        { harari: 'ragit', english: 'old woman', type: 'Female' },
        { harari: 'gey', english: 'man', type: 'Male' },
        { harari: 'shigey', english: 'woman', type: 'Female' },
        { harari: 'walad', english: 'boy', type: 'Male' },
        { harari: 'walajjit', english: 'girl', type: 'Female' },
        { harari: 'wond', english: 'man (warrior)', type: 'Male' },
        { harari: 'wonduzit', english: 'woman warrior', type: 'Female' },
      ],
      rule: 'Gender is often indicated by changing the ending: "-a" for male, "-it" or "-jit" for female.',
    },
    {
      id: 3,
      title: 'Pronouns',
      icon: '👤',
      examples: [
        { harari: 'An', english: 'I', type: 'First person' },
        { harari: 'Akhakh', english: 'You (singular)', type: 'Second person' },
        { harari: 'Azo', english: 'He', type: 'Third person male' },
        { harari: 'Azi', english: 'She', type: 'Third person female' },
        { harari: 'Inyach', english: 'We', type: 'First person plural' },
        { harari: 'Inyach ach', english: 'You (plural)', type: 'Second person plural' },
        { harari: 'Inyach asu', english: 'They', type: 'Third person plural' },
      ],
      rule: 'Harari pronouns distinguish between singular and plural, and gender in third person.',
    },
    {
      id: 4,
      title: 'Basic Verbs',
      icon: '🏃',
      examples: [
        { harari: 'An iletakh gare', english: 'I go to my house', type: 'Present' },
        { harari: 'An malletakh', english: 'I come', type: 'Present' },
        { harari: 'An iballakh', english: 'I eat', type: 'Present' },
        { harari: 'An ishtikh', english: 'I drink', type: 'Present' },
        { harari: 'An igibakh', english: 'I write', type: 'Present' },
        { harari: 'An iwerakh', english: 'I see', type: 'Present' },
        { harari: 'An isemakh', english: 'I hear', type: 'Present' },
        { harari: 'An ifedakh', english: 'I know', type: 'Present' },
      ],
      rule: 'Verbs are conjugated based on the subject. The ending changes for each person.',
    },
    {
      id: 5,
      title: 'Numbers 1-10',
      icon: '🔢',
      examples: [
        { harari: 'Hade', english: 'One', type: 'Number' },
        { harari: 'Kilte', english: 'Two', type: 'Number' },
        { harari: 'Sost', english: 'Three', type: 'Number' },
        { harari: 'Arba\'at', english: 'Four', type: 'Number' },
        { harari: 'Hamsa', english: 'Five', type: 'Number' },
        { harari: 'Siddis', english: 'Six', type: 'Number' },
        { harari: 'Shab\'at', english: 'Seven', type: 'Number' },
        { harari: 'Siment', english: 'Eight', type: 'Number' },
        { harari: 'Zatam', english: 'Nine', type: 'Number' },
        { harari: 'Asir', english: 'Ten', type: 'Number' },
      ],
      rule: 'Numbers are used in counting and pricing. Learn these essential numbers for shopping.',
    },
    {
      id: 6,
      title: 'Common Adjectives',
      icon: '🎨',
      examples: [
        { harari: 'Dehna', english: 'Good/Well', type: 'Positive' },
        { harari: 'Tayib', english: 'Fine/Okay', type: 'Positive' },
        { harari: 'Guba', english: 'Beautiful', type: 'Positive' },
        { harari: 'Arada', english: 'Cheap', type: 'Description' },
        { harari: 'Yiketa', english: 'Expensive', type: 'Description' },
        { harari: 'Kelbi', english: 'Big/Large', type: 'Size' },
        { harari: 'Nushi', english: 'Small', type: 'Size' },
        { harari: 'Washa', english: 'Hot', type: 'Temperature' },
      ],
      rule: 'Adjectives usually come after the noun they describe in Harari sentences.',
    },
  ];

  // 3. Cultural Words (Expanded)
  const culturalWords = [
    {
      id: 1,
      category: 'Food',
      icon: '🍲',
      words: [
        { harari: 'Injera', english: 'Traditional flatbread', context: 'Staple food' },
        { harari: 'Wat', english: 'Stew', context: 'Spicy dish' },
        { harari: 'Doro wat', english: 'Chicken stew', context: 'National dish' },
        { harari: 'Firfir', english: 'Shredded injera with sauce', context: 'Breakfast' },
        { harari: 'Kitfo', english: 'Minced meat dish', context: 'Special occasion' },
        { harari: 'Shai', english: 'Tea', context: 'Beverage' },
        { harari: 'Bunna', english: 'Coffee', context: 'Ceremonial drink' },
        { harari: 'Sambusa', english: 'Triangular pastry', context: 'Snack' },
        { harari: 'Shiro wat', english: 'Chickpea stew', context: 'Vegetarian dish' },
      ],
    },
    {
      id: 2,
      category: 'Clothing',
      icon: '👗',
      words: [
        { harari: 'Habesha kemis', english: 'Traditional white dress', context: 'Women\'s attire' },
        { harari: 'Kuta', english: 'Traditional men\'s clothing', context: 'Men\'s attire' },
        { harari: 'Netela', english: 'Traditional scarf', context: 'Women\'s shawl' },
        { harari: 'Shamma', english: 'Traditional cotton wrap', context: 'Unisex' },
        { harari: 'Tilet', english: 'Embroidered border', context: 'Decoration' },
      ],
    },
    {
      id: 3,
      category: 'Places',
      icon: '🏛️',
      words: [
        { harari: 'Jugol', english: 'The ancient wall', context: 'UNESCO site' },
        { harari: 'Gida', english: 'Gate', context: 'City entrance' },
        { harari: 'Magala', english: 'Market', context: 'Shopping area' },
        { harari: 'Mosque', english: 'Mosque', context: 'Place of worship' },
        { harari: 'Bet', english: 'House/Home', context: 'Residence' },
        { harari: 'Menzel', english: 'Restaurant', context: 'Eating place' },
        { harari: 'Feres Magala', english: 'Main market square', context: 'Central market' },
      ],
    },
    {
      id: 4,
      category: 'Family',
      icon: '👨‍👩‍👧‍👦',
      words: [
        { harari: 'Gara', english: 'Family', context: 'Household' },
        { harari: 'Abb', english: 'Father', context: 'Parent' },
        { harari: 'Enat', english: 'Mother', context: 'Parent' },
        { harari: 'Wald', english: 'Son', context: 'Child' },
        { harari: 'Walajjit', english: 'Daughter', context: 'Child' },
        { harari: 'Ato', english: 'Mr./Sir', context: 'Respectful term' },
        { harari: 'Woizero', english: 'Mrs./Madam', context: 'Respectful term' },
        { harari: 'Lij', english: 'Child', context: 'General term' },
      ],
    },
    {
      id: 5,
      category: 'Music & Dance',
      icon: '🎵',
      words: [
        { harari: 'Krar', english: 'Traditional lyre', context: 'Musical instrument' },
        { harari: 'Kebero', english: 'Traditional drum', context: 'Musical instrument' },
        { harari: 'Eskista', english: 'Shoulder dance', context: 'Traditional dance' },
        { harari: 'Gurage', english: 'Traditional song', context: 'Music genre' },
      ],
    },
    {
      id: 6,
      category: 'Nature',
      icon: '🌿',
      words: [
        { harari: 'Waha', english: 'Water', context: 'Essential' },
        { harari: 'Ginbet', english: 'Tree', context: 'Plant' },
        { harari: 'Abesa', english: 'Flower', context: 'Plant' },
        { harari: 'Denkoro', english: 'Mountain', context: 'Geography' },
        { harari: 'Adi', english: 'Village/Land', context: 'Place' },
      ],
    },
  ];

  // 4. Interactive Conversation Practice (Expanded)
  const practiceScenarios = [
    {
      id: 1,
      title: 'Meeting Someone New',
      icon: '🤝',
      conversation: [
        { speaker: 'A', harari: 'Selam alekum', english: 'Hello' },
        { speaker: 'B', harari: 'Alekum selam', english: 'Hello' },
        { speaker: 'A', harari: 'Akhakh indam alay?', english: 'How are you?' },
        { speaker: 'B', harari: 'An tayib. Akhakh?', english: 'I am fine. And you?' },
        { speaker: 'A', harari: 'An wala dehna', english: 'I am also fine' },
      ],
      quiz: {
        question: 'What does "Akhakh indam alay?" mean?',
        options: ['Where are you going?', 'How are you?', 'What is your name?', 'Good morning'],
        correct: 1,
      },
    },
    {
      id: 2,
      title: 'At the Market',
      icon: '🛒',
      conversation: [
        { speaker: 'A', harari: 'Sintu kammay?', english: 'How much is this?' },
        { speaker: 'B', harari: 'Birr hamsa', english: 'Five birr' },
        { speaker: 'A', harari: 'Yiketa! Arba sihedin?', english: 'That\'s expensive! Can it be four?' },
        { speaker: 'B', harari: 'Dehna, arba bij', english: 'Okay, take it for four' },
      ],
      quiz: {
        question: 'What does"Yiketa" mean?',
        options: ['Cheap', 'Expensive', 'Good', 'Bad'],
        correct: 1,
      },
    },
    {
      id: 3,
      title: 'Asking Directions',
      icon: '🧭',
      conversation: [
        { speaker: 'A', harari: 'Afu, Jugol ayitu new?', english: 'Excuse me, where is Jugol?' },
        { speaker: 'B', harari: 'Gaba yihon', english: 'It\'s ahead' },
        { speaker: 'A', harari: 'Ameseginalehu', english: 'Thank you' },
        { speaker: 'B', harari: 'Selam new', english: 'You\'re welcome (go with peace)' },
      ],
      quiz: {
        question: 'How do you say "Thank you"?',
        options: ['Selam', 'Dehna', 'Ameseginalehu', 'Tayib'],
        correct: 2,
      },
    },
    {
      id: 4,
      title: 'At a Restaurant',
      icon: '🍽️',
      conversation: [
        { speaker: 'A', harari: 'Minta tibebal?', english: 'What would you like to eat?' },
        { speaker: 'B', harari: 'Injera wala firfir sibin', english: 'I want injera or firfir' },
        { speaker: 'A', harari: 'Minta tetefel?', english: 'What will you drink?' },
        { speaker: 'B', harari: 'Shai wa bunna?', english: 'Tea or coffee?' },
        { speaker: 'B', harari: 'Shai bij', english: 'I\'ll have tea' },
      ],
      quiz: {
        question: 'What does "Shai bij" mean?',
        options: ['Give me coffee', 'Give me tea', 'I want food', 'Bring water'],
        correct: 1,
      },
    },
    {
      id: 5,
      title: 'Shopping for Clothes',
      icon: '👕',
      conversation: [
        { speaker: 'A', harari: 'Sintu kammay?', english: 'How much is this?' },
        { speaker: 'B', harari: 'Birr asir', english: 'Ten birr' },
        { speaker: 'A', harari: 'Arada new?', english: 'Is it cheap?' },
        { speaker: 'B', harari: 'Aydellem, yiketa', english: 'No, it\'s expensive' },
        { speaker: 'A', harari: 'Kelbi new?', english: 'Is it big?' },
        { speaker: 'B', harari: 'Aydellem, nushi new', english: 'No, it\'s small' },
      ],
      quiz: {
        question: 'What does"Kelbi" mean?',
        options: ['Small', 'Big', 'Cheap', 'Beautiful'],
        correct: 1,
      },
    },
  ];

  // 5. Dictionary
  const dictionary = [
    { harari: 'Bari', english: 'House', category: 'Places' },
    { harari: 'Waha', english: 'Water', category: 'Essentials' },
    { harari: 'Manta', english: 'Who', category: 'Question words' },
    { harari: 'Minta', english: 'What', category: 'Question words' },
    { harari: 'Meta', english: 'When', category: 'Question words' },
    { harari: 'Ayitu', english: 'Where', category: 'Question words' },
    { harari: 'Indam', english: 'How', category: 'Question words' },
    { harari: 'Sintu', english: 'How much', category: 'Question words' },
    { harari: 'Lemi', english: 'Why', category: 'Question words' },
    { harari: 'Aye', english: 'Yes', category: 'Basics' },
    { harari: 'Aydellem', english: 'No', category: 'Basics' },
    { harari: 'Eskashi', english: 'Excuse me/Sorry', category: 'Basics' },
    { harari: 'Ameseginalehu', english: 'Thank you', category: 'Basics' },
    { harari: 'Biji', english: 'Give me', category: 'Actions' },
    { harari: 'Ulet', english: 'Stay/Remain', category: 'Actions' },
    { harari: 'Il', english: 'Go', category: 'Actions' },
    { harari: 'Mal', english: 'Come', category: 'Actions' },
    { harari: 'Bal', english: 'Eat', category: 'Actions' },
    { harari: 'Sht', english: 'Drink', category: 'Actions' },
    { harari: 'Gib', english: 'Write', category: 'Actions' },
    { harari: 'Wer', english: 'See', category: 'Actions' },
    { harari: 'Sem', english: 'Hear', category: 'Actions' },
    { harari: 'Fed', english: 'Know', category: 'Actions' },
    { harari: 'Chira', english: 'Money', category: 'Essentials' },
    { harari: 'Gize', english: 'Time', category: 'Essentials' },
    { harari: 'Enat', english: 'Today', category: 'Time' },
    { harari: 'Naga', english: 'Tomorrow', category: 'Time' },
    { harari: 'Tiya', english: 'Yesterday', category: 'Time' },
  ];

  const sections = [
    { id: 'conversations', title: 'Conversations', icon: '💬' },
    { id: 'grammar', title: 'Grammar', icon: '📖' },
    { id: 'cultural', title: 'Cultural Words', icon: '🌍' },
    { id: 'practice', title: 'Practice', icon: '🎯' },
    { id: 'dictionary', title: 'Dictionary', icon: '📕' },
  ];

  const renderConversations = () => (
    <ScrollView>
      {conversations.map((conv) => (
        <View key={conv.id} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{conv.icon}</Text>
            <Text style={styles.sectionTitle}>{conv.title}</Text>
          </View>
          {conv.dialogues.map((dialogue, index) => (
            <View key={index} style={styles.dialogueItem}>
              <View style={styles.dialogueRow}>
                <TouchableOpacity
                  style={styles.audioButton}
                  onPress={() => playAudio(dialogue.harari, `conv-${index}`)}
                  disabled={playingId === `conv-${index}`}
                >
                  <Text style={styles.audioIcon}>
                    {playingId === `conv-${index}` ? '🔊' : '🔈'}
                  </Text>
                </TouchableOpacity>
                <View style={styles.dialogueTextContainer}>
                  <Text style={styles.harariText}>{dialogue.harari}</Text>
                  <Text style={styles.pronunciation}>/{dialogue.pronunciation}/</Text>
                  {dialogue.context && (
                    <Text style={styles.proverbContext}>💡 {dialogue.context}</Text>
                  )}
                </View>
              </View>
              <Text style={styles.englishText}>{dialogue.english}</Text>
            </View>
          ))}

        </View>
      ))}
    </ScrollView>
  );

  const renderGrammar = () => (
    <ScrollView>
      {grammarSections.map((grammar) => (
        <View key={grammar.id} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{grammar.icon}</Text>
            <Text style={styles.sectionTitle}>{grammar.title}</Text>
          </View>
          <View style={styles.grammarRule}>
            <Text style={styles.ruleLabel}>📝 Rule:</Text>
            <Text style={styles.ruleText}>{grammar.rule}</Text>
          </View>
          {grammar.examples.map((example, index) => (
            <View key={index} style={styles.exampleRow}>
              <View style={styles.exampleLeft}>
                <View style={styles.audioExampleRow}>
                  <TouchableOpacity
                    style={styles.smallAudioButton}
                    onPress={() => playAudio(example.harari, `gram-${grammar.id}-${index}`)}
                    disabled={playingId === `gram-${grammar.id}-${index}`}
                  >
                    <Text style={styles.smallAudioIcon}>
                      {playingId === `gram-${grammar.id}-${index}` ? '🔊' : '🔈'}
                    </Text>
                  </TouchableOpacity>
                  <Text style={styles.harariText}>{example.harari}</Text>
                </View>
                <Text style={styles.typeLabel}>{example.type}</Text>
              </View>
              <Text style={styles.arrow}>→</Text>
              <Text style={styles.englishText}>{example.english}</Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );

  const renderCultural = () => (
    <ScrollView>
      {culturalWords.map((category) => (
        <View key={category.id} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{category.icon}</Text>
            <Text style={styles.sectionTitle}>{category.category}</Text>
          </View>
          {category.words.map((word, index) => (
            <View key={index} style={styles.wordItem}>
              <TouchableOpacity
                style={styles.wordRow}
                onPress={() => playAudio(word.harari, `cult-${category.id}-${index}`)}
                disabled={playingId === `cult-${category.id}-${index}`}
              >
                <View style={styles.culturalWordLeft}>
                  <Text style={styles.harariText}>{word.harari}</Text>
                  {playingId === `cult-${category.id}-${index}` && (
                    <Text style={styles.playingIndicator}>🔊 Playing</Text>
                  )}
                </View>
                <Text style={styles.englishText}>{word.english}</Text>
              </TouchableOpacity>
              <Text style={styles.context}>💡 {word.context}</Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );

  const [selectedScenario, setSelectedScenario] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleQuizAnswer = (answerIndex) => {
    setQuizAnswer(answerIndex);
    setShowResult(true);
  };

  const resetQuiz = () => {
    setQuizAnswer(null);
    setShowResult(false);
    setSelectedScenario(null);
  };

  const renderPractice = () => (
    <ScrollView>
      {!selectedScenario ? (
        practiceScenarios.map((scenario) => (
          <TouchableOpacity
            key={scenario.id}
            style={styles.practiceCard}
            onPress={() => {
              setSelectedScenario(scenario);
              resetQuiz();
            }}
          >
            <View style={styles.practiceHeader}>
              <Text style={styles.practiceIcon}>{scenario.icon}</Text>
              <Text style={styles.practiceTitle}>{scenario.title}</Text>
            </View>
            <Text style={styles.practiceHint}>Tap to start conversation practice</Text>
          </TouchableOpacity>
        ))
      ) : (
        <View style={styles.scenarioDetail}>
          <View style={styles.scenarioHeader}>
            <Text style={styles.scenarioIcon}>{selectedScenario.icon}</Text>
            <Text style={styles.scenarioTitle}>{selectedScenario.title}</Text>
          </View>

          <View style={styles.conversationBox}>
            {selectedScenario.conversation.map((line, index) => (
              <View key={index} style={[
                styles.conversationLine,
                line.speaker === 'A' ? styles.speakerA : styles.speakerB
              ]}>
                <Text style={styles.speakerLabel}>Person {line.speaker}:</Text>
                <Text style={styles.harariText}>{line.harari}</Text>
                <Text style={styles.englishTextSmall}>{line.english}</Text>
              </View>
            ))}
          </View>

          <View style={styles.quizSection}>
            <Text style={styles.quizTitle}>📝 Quick Quiz</Text>
            <Text style={styles.quizQuestion}>{selectedScenario.quiz.question}</Text>
            {selectedScenario.quiz.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.quizOption,
                  showResult && index === selectedScenario.quiz.correct && styles.correctAnswer,
                  showResult && quizAnswer !== selectedScenario.quiz.correct && index === quizAnswer && styles.wrongAnswer
                ]}
                onPress={() => !showResult && handleQuizAnswer(index)}
                disabled={showResult}
              >
                <Text style={styles.quizOptionText}>{option}</Text>
              </TouchableOpacity>
            ))}
            {showResult && (
              <View style={[
                styles.resultBox,
                quizAnswer === selectedScenario.quiz.correct ? styles.correctResultBox : styles.wrongResultBox
              ]}>
                <Text style={[
                  styles.resultText,
                  quizAnswer === selectedScenario.quiz.correct ? styles.correctText : styles.wrongText
                ]}>
                  {quizAnswer === selectedScenario.quiz.correct ? '✨ Mashallah! (Excellent)' : '❌ Try again, friend!'}
                </Text>
                <Text style={styles.resultExplanation}>
                  {quizAnswer === selectedScenario.quiz.correct
                    ? `Great job! You've mastered the phrase for "${selectedScenario.title.toLowerCase()}".`
                    : `That's not quite right. In Harari, we use specific terms for "${selectedScenario.title.toLowerCase()}".`}
                </Text>
                <TouchableOpacity style={styles.retryButton} onPress={resetQuiz}>
                  <Text style={styles.retryButtonText}>Continue Learning</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );

  const renderDictionary = () => {
    const filtered = dictionary.filter(word =>
      word.harari.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <View>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search dictionary..."
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>
        <ScrollView>
          {filtered.map((word, index) => (
            <View key={index} style={styles.dictItem}>
              <TouchableOpacity
                style={styles.dictRow}
                onPress={() => playAudio(word.harari, `dict-${index}`)}
                disabled={playingId === `dict-${index}`}
              >
                <View style={styles.dictLeft}>
                  <Text style={styles.harariTextLarge}>{word.harari}</Text>
                  {playingId === `dict-${index}` && (
                    <Text style={styles.dictPlaying}>🔊</Text>
                  )}
                </View>
                <Text style={styles.arrow}>→</Text>
                <Text style={styles.englishText}>{word.english}</Text>
              </TouchableOpacity>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{word.category}</Text>
              </View>
            </View>
          ))}

          {filtered.length === 0 && (
            <Text style={styles.noResults}>No words found</Text>
          )}
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Learn Harari</Text>
        <Text style={styles.headerSubtitle}>Language & Culture Guide</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sectionsNav}>
        {sections.map((section) => (
          <TouchableOpacity
            key={section.id}
            style={[
              styles.sectionTab,
              selectedSection === section.id && styles.sectionTabActive
            ]}
            onPress={() => setSelectedSection(section.id)}
          >
            <Text style={styles.sectionTabIcon}>{section.icon}</Text>
            <Text style={[
              styles.sectionTabText,
              selectedSection === section.id && styles.sectionTabTextActive
            ]}>
              {section.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.content}>
        {selectedSection === 'conversations' && renderConversations()}
        {selectedSection === 'grammar' && renderGrammar()}
        {selectedSection === 'cultural' && renderCultural()}
        {selectedSection === 'practice' && renderPractice()}
        {selectedSection === 'dictionary' && renderDictionary()}
      </View>
    </View>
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
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#D2B48C',
    textAlign: 'center',
  },
  sectionsNav: {
    maxHeight: 70,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  sectionTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 25,
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: '#8B4513',
  },
  sectionTabActive: {
    backgroundColor: '#8B4513',
  },
  sectionTabIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  sectionTabText: {
    fontSize: 13,
    color: '#E0A96D',
    fontWeight: 'bold',
  },
  sectionTabTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  sectionCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#8B4513',
  },
  sectionIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E0A96D',
  },
  dialogueItem: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  dialogueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  audioButton: {
    backgroundColor: '#8B4513',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  audioIcon: {
    fontSize: 20,
    color: '#fff',
  },
  dialogueTextContainer: {
    flex: 1,
  },
  proverbContext: {
    fontSize: 13,
    color: '#B8A594',
    fontStyle: 'italic',
    marginTop: 4,
  },
  smallAudioButton: {
    backgroundColor: '#8B4513',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  smallAudioIcon: {
    fontSize: 16,
    color: '#fff',
  },
  audioExampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  harariText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D2B48C',
    flex: 1,
  },
  harariTextLarge: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D2B48C',
  },
  pronunciation: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  englishText: {
    fontSize: 16,
    color: '#333',
    marginTop: 4,
  },
  englishTextSmall: {
    fontSize: 13,
    color: '#666',
    marginTop: 3,
  },
  grammarRule: {
    backgroundColor: '#2C1810',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#8B4513',
  },
  ruleLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 4,
  },
  ruleText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#2C1810',
    borderRadius: 8,
  },
  exampleLeft: {
    flex: 1,
  },
  arrow: {
    fontSize: 20,
    color: '#8B4513',
    marginHorizontal: 10,
  },
  typeLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  wordItem: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  wordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
    paddingVertical: 8,
  },
  culturalWordLeft: {
    flex: 1,
  },
  playingIndicator: {
    fontSize: 12,
    color: '#8B4513',
    marginTop: 3,
    fontStyle: 'italic',
  },
  context: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
  },

  practiceCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  practiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  practiceIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  practiceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  practiceHint: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  scenarioDetail: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 20,
  },
  scenarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#8B4513',
  },
  scenarioIcon: {
    fontSize: 36,
    marginRight: 12,
  },
  scenarioTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  conversationBox: {
    marginBottom: 20,
  },
  conversationLine: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  speakerA: {
    backgroundColor: '#2C1810',
    borderLeftWidth: 4,
    borderLeftColor: '#8B4513',
  },
  speakerB: {
    backgroundColor: '#3E2723',
    borderLeftWidth: 4,
    borderLeftColor: '#D2B48C',
  },
  speakerLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 4,
  },
  quizSection: {
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: '#8B4513',
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 12,
  },
  quizQuestion: {
    fontSize: 16,
    color: '#333',
    marginBottom: 15,
    lineHeight: 22,
  },
  quizOption: {
    backgroundColor: '#2C1810',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  quizOptionText: {
    fontSize: 15,
    color: '#333',
  },
  correctAnswer: {
    backgroundColor: '#3E2723',
    borderColor: '#8B4513',
  },
  wrongAnswer: {
    backgroundColor: '#4A2C2A',
    borderColor: '#8B4513',
  },
  resultBox: {
    marginTop: 15,
    padding: 15,
    backgroundColor: '#2C1810',
    borderRadius: 8,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  correctText: {
    color: '#D2B48C',
  },
  wrongText: {
    color: '#999',
  },
  correctResultBox: {
    backgroundColor: '#3E2723',
    borderColor: '#8B4513',
    borderWidth: 1,
  },
  wrongResultBox: {
    backgroundColor: '#4A2C2A',
    borderColor: '#8B4513',
    borderWidth: 1,
  },
  resultExplanation: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: '#8B4513',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchBox: {
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#8B4513',
    color: '#D2B48C',
  },
  dictItem: {
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  dictRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  dictLeft: {
    flex: 1,
  },
  dictPlaying: {
    fontSize: 12,
    color: '#8B4513',
    marginTop: 3,
    fontStyle: 'italic',
  },
  categoryBadge: {
    backgroundColor: '#8B4513',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  categoryBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  noResults: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 30,
  },
});
