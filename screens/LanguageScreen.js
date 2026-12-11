import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Platform, Modal, Switch } from 'react-native';
import EditorialHero from '../components/EditorialHero';
import { makeVoiceKey } from '../audio/voiceKey';
import { getBundledVoice } from '../audio/manifest';
import { loadRecordings, saveRecording, removeRecording, buildVoicePack } from '../audio/voiceStore';
import { playVoiceSource, stopVoice, resolveAssetUri } from '../audio/playVoice';

export default function LanguageScreen() {
  const serifFont = Platform.OS === 'web' ? 'Georgia, "Times New Roman", serif' : 'serif';
  const [selectedLanguage, setSelectedLanguage] = useState('harari');
  const [selectedSection, setSelectedSection] = useState('conversations');
  const [searchTerm, setSearchTerm] = useState('');
  const [playingId, setPlayingId] = useState(null);
  const [recordedAudio, setRecordedAudio] = useState({});
  const [recordingId, setRecordingId] = useState(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioQuery, setStudioQuery] = useState('');
  const [aiFallbackEnabled, setAiFallbackEnabled] = useState(true);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const LANGUAGES = [
    { id: 'harari', label: 'HARARI (GEY SINAN)', subtitle: 'Native language of Harar Jugol' },
    { id: 'amharic', label: 'AMHARIC (አማርኛ)', subtitle: 'Ethiopian national working language' },
    { id: 'oromo', label: 'AFAAN OROMOO', subtitle: 'Widely spoken across Hararghe & Oromia' },
    { id: 'arabic', label: 'ARABIC (العربية)', subtitle: 'Historic trade & scholarly language in Harar' },
  ];

  const otherLanguagesData = {
    amharic: [
      {
        category: 'Greetings & Courtesy',
        phrases: [
          { word: 'Selam', english: 'Hello / Peace', pronunciation: 'seh-LAHM' },
          { word: 'Endemin neh / nesh?', english: 'How are you? (m / f)', pronunciation: 'en-deh-MIN neh / nesh' },
          { word: 'Dehna negn', english: 'I am fine', pronunciation: 'deh-NAH neny' },
          { word: 'Ameseginalehu', english: 'Thank you', pronunciation: 'ah-meh-seh-gi-NAH-leh-hu' },
          { word: 'Yiqirta', english: 'Excuse me / Sorry', pronunciation: 'yih-QIR-tah' },
          { word: 'Dehna hun / hugni', english: 'Goodbye', pronunciation: 'deh-NAH hoon' },
        ],
      },
      {
        category: 'Market & Directions',
        phrases: [
          { word: 'Sint new?', english: 'How much is it?', pronunciation: 'sint new' },
          { word: 'Wud new', english: 'It is expensive', pronunciation: 'wood new' },
          { word: 'Qenes', english: 'Reduce the price', pronunciation: 'qeh-NES' },
          { word: 'Yet new?', english: 'Where is it?', pronunciation: 'yet new' },
          { word: 'Buna / Shai', english: 'Coffee / Tea', pronunciation: 'BOO-nah / shy' },
          { word: 'Wuha', english: 'Water', pronunciation: 'WOO-hah' },
        ],
      },
      {
        category: 'Numbers 1–5',
        phrases: [
          { word: 'And', english: 'One', pronunciation: 'ahnd' },
          { word: 'Hulet', english: 'Two', pronunciation: 'hoo-LET' },
          { word: 'Sost', english: 'Three', pronunciation: 'sohst' },
          { word: 'Arat', english: 'Four', pronunciation: 'ah-RAHT' },
          { word: 'Amist', english: 'Five', pronunciation: 'ah-MIST' },
        ],
      },
    ],
    oromo: [
      {
        category: 'Greetings & Courtesy',
        phrases: [
          { word: 'Akkam?', english: 'Hello / How are you?', pronunciation: 'ahk-KAHM' },
          { word: 'Nagaa koo ti', english: 'I am fine (Peace)', pronunciation: 'nah-GAA koo tee' },
          { word: 'Galatoomi', english: 'Thank you', pronunciation: 'gah-lah-TOO-mee' },
          { word: 'Dhiifama', english: 'Excuse me / Sorry', pronunciation: 'dhee-FAH-mah' },
          { word: 'Nagaan bulaa', english: 'Good night / Stay in peace', pronunciation: 'nah-GAAN boo-LAA' },
          { word: 'Nagaatti', english: 'Goodbye', pronunciation: 'nah-GAAT-tee' },
        ],
      },
      {
        category: 'Market & Directions',
        phrases: [
          { word: 'Gatiin isaa meeqa?', english: 'How much is this?', pronunciation: 'gah-TEEN ee-SAA MEE-qah' },
          { word: 'Mi’aa dha', english: 'It is expensive', pronunciation: 'mee-AA dhah' },
          { word: 'Eessa jira?', english: 'Where is it?', pronunciation: 'EES-sah jee-rah' },
          { word: 'Buna / Shaayii', english: 'Coffee / Tea', pronunciation: 'BOO-nah / shaa-YEE' },
          { word: 'Bishaan', english: 'Water', pronunciation: 'bee-SHAAN' },
        ],
      },
      {
        category: 'Numbers 1–5',
        phrases: [
          { word: 'Tokko', english: 'One', pronunciation: 'TOHK-ko' },
          { word: 'Lama', english: 'Two', pronunciation: 'LAH-mah' },
          { word: 'Sadii', english: 'Three', pronunciation: 'sah-DEE' },
          { word: 'Afur', english: 'Four', pronunciation: 'ah-FOOR' },
          { word: 'Shan', english: 'Five', pronunciation: 'shahn' },
        ],
      },
    ],
    arabic: [
      {
        category: 'Greetings & Courtesy',
        phrases: [
          {
            word: 'As-salamu alaykum',
            nativeText: 'السلام عليكم',
            english: 'Peace be upon you (Hello)',
            pronunciation: 'as-sah-LAA-mu ah-LAY-koom',
            audioUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ar-%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85_%D8%B9%D9%84%D9%8A%D9%83%D9%85.oga',
          },
          { word: 'Wa alaykum as-salam', nativeText: 'وعليكم السلام', english: 'And upon you be peace', pronunciation: 'wah ah-LAY-koom as-sah-LAAM' },
          { word: 'Kayfa haluk?', nativeText: 'كيف حالك؟', english: 'How are you?', pronunciation: 'KAY-fah HAA-look' },
          { word: 'Alhamdulillah, bikhayr', nativeText: 'الحمد لله بخير', english: 'Praise God, I am well', pronunciation: 'al-ham-doo-lil-LAAH bee-KHAYR' },
          {
            word: 'Shukran',
            nativeText: 'شُكْرًا',
            english: 'Thank you',
            pronunciation: 'SHOOK-ran',
            audioUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ar-%D8%B4%D9%8F%D9%83%D9%8F%D8%B1%D9%8B%D8%A7.ogg',
          },
          { word: 'Afwan', nativeText: 'عفواً', english: 'Excuse me / You’re welcome', pronunciation: 'AF-wan' },
        ],
      },
      {
        category: 'Market & Hospitality',
        phrases: [
          { word: 'Bikam hatha?', english: 'How much is this?', pronunciation: 'bee-KAM HAA-tha' },
          { word: 'Ayna as-suq?', english: 'Where is the market?', pronunciation: 'AY-nah as-SOOQ' },
          { word: 'Qahwa / Shai', english: 'Coffee / Tea', pronunciation: 'QAH-wah / shy' },
          { word: 'Ma’', english: 'Water', pronunciation: 'maa' },
          { word: 'Ahlan wa sahlan', english: 'Welcome', pronunciation: 'AH-lan wah SAH-lan' },
        ],
      },
    ],
  };

  // Restore real-voice takes recorded in a previous session (IndexedDB on web).
  useEffect(() => {
    let active = true;
    loadRecordings()
      .then((rows) => {
        if (!active) return;
        const urls = {};
        rows.forEach((row) => {
          if (row && row.key && row.blob && typeof URL !== 'undefined' && URL.createObjectURL) {
            try {
              urls[row.key] = URL.createObjectURL(row.blob);
            } catch {
              // Ignore unreadable takes.
            }
          }
        });
        setRecordedAudio(urls);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Never leave the microphone recording after leaving the screen.
  useEffect(
    () => () => {
      if (mediaRecorderRef.current) {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore a recorder that already stopped.
        }
        mediaRecorderRef.current = null;
      }
    },
    []
  );

  const playAiFallback = (spokenText, language, displayId) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Audio playback is not supported in this browser.');
      return;
    }

    const ttsLang =
      language === 'amharic' || language === 'harari'
        ? 'am'
        : language === 'arabic'
          ? 'ar'
          : language === 'oromo'
            ? 'om'
            : 'en';

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = ttsLang;

    const voices = window.speechSynthesis.getVoices();
    const matchingVoice =
      voices.find((voice) => voice.lang.toLowerCase().startsWith(ttsLang)) ||
      voices.find((voice) => voice.lang.toLowerCase().includes('en'));
    if (matchingVoice) utterance.voice = matchingVoice;

    utterance.onstart = () => setPlayingId(displayId);
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);
    window.speechSynthesis.speak(utterance);
  };

  // Audio priority: recorded on this device → bundled real recording → external
  // human recording → (optional) AI speech, clearly a last resort.
  const playAudio = (text, id, options = {}) => {
    const { language = 'harari', nativeText, audioUrl } = options;
    const key = makeVoiceKey(language, text);
    const displayId = id || key;
    const deviceRecording = recordedAudio[key];
    const bundledRecording = resolveAssetUri(getBundledVoice(key));
    const source = deviceRecording || bundledRecording || audioUrl;

    if (source) {
      setPlayingId(displayId);
      playVoiceSource(source, {
        onEnd: () => setPlayingId((current) => (current === displayId ? null : current)),
        onError: () => {
          setPlayingId((current) => (current === displayId ? null : current));
          if (!deviceRecording && !bundledRecording) {
            if (aiFallbackEnabled) {
              playAiFallback(nativeText || text, language, displayId);
            } else {
              alert('This recording could not be played. Try another phrase or re-record it in the Voice Studio.');
            }
          }
        },
      });
      return;
    }

    if (!aiFallbackEnabled) {
      setPlayingId(null);
      alert('No real voice recording for this phrase yet. Open the Voice Studio to record it.');
      return;
    }

    playAiFallback(nativeText || text, language, displayId);
  };

  const pickRecorderMime = () => {
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
      return '';
    }
    const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || '';
  };

  const toggleRecord = async (entry) => {
    const { key, language, text, english = '' } = entry || {};
    if (!key) return;

    if (Platform.OS !== 'web' || typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      alert('Recording works in the web app. Record there, then run `npm run import-voices` to bundle the audio.');
      return;
    }

    if (recordingId === key && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecordingId(null);
      return;
    }

    // Only one take at a time: stop a different in-progress recording first.
    if (mediaRecorderRef.current && recordingId && recordingId !== key) {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore a recorder that already stopped.
      }
      mediaRecorderRef.current = null;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickRecorderMime();
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      recorder.onstop = async () => {
        const type = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type });
        stream.getTracks().forEach((track) => track.stop());

        try {
          await saveRecording({ key, language, text, english, blob, mimeType: type });
        } catch {
          // The take still plays for this session even if persistence fails.
        }

        setRecordedAudio((prev) => {
          const next = { ...prev };
          if (next[key] && typeof URL !== 'undefined' && URL.revokeObjectURL) {
            URL.revokeObjectURL(next[key]);
          }
          if (typeof URL !== 'undefined' && URL.createObjectURL) {
            next[key] = URL.createObjectURL(blob);
          }
          return next;
        });
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingId(key);
    } catch {
      alert('Microphone permission is required to record a real voice.');
    }
  };

  const deleteRecording = async (key) => {
    if (!key || recordingId === key) return;
    try {
      await removeRecording(key);
    } catch {
      // Ignore and clear the in-memory take anyway.
    }
    setRecordedAudio((prev) => {
      const next = { ...prev };
      if (next[key] && typeof URL !== 'undefined' && URL.revokeObjectURL) {
        URL.revokeObjectURL(next[key]);
      }
      delete next[key];
      return next;
    });
  };

  const downloadVoicePack = async () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
      alert('The voice pack download is available in the web app.');
      return;
    }

    try {
      const rows = await loadRecordings();
      if (!rows.length) {
        alert('Record at least one phrase before downloading a pack.');
        return;
      }
      const pack = await buildVoicePack(rows);
      const blob = new Blob([JSON.stringify(pack)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'harar-voice-pack.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      alert('Could not build the voice pack. Please try again.');
    }
  };

  const closeStudio = () => {
    if (mediaRecorderRef.current) {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore a recorder that already stopped.
      }
      mediaRecorderRef.current = null;
    }
    setRecordingId(null);
    setStudioOpen(false);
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
    { harari: 'Gey', english: 'City (Harar)', category: 'Places' },
    { harari: 'Gida', english: 'Gate', category: 'Places' },
    { harari: 'Selam', english: 'Peace', category: 'Basics' },
    { harari: 'Bunna', english: 'Coffee', category: 'Food & Drink' },
    { harari: 'Shai', english: 'Tea', category: 'Food & Drink' },
    { harari: 'Marhaban', english: 'Welcome', category: 'Basics' },
  ];

  const sections = [
    { id: 'conversations', title: 'Conversations', icon: '💬' },
    { id: 'grammar', title: 'Grammar', icon: '📖' },
    { id: 'cultural', title: 'Cultural Words', icon: '🌍' },
    { id: 'practice', title: 'Practice', icon: '🎯' },
    { id: 'dictionary', title: 'Dictionary', icon: '📕' },
  ];

  // Every phrase that can have a real human recording, deduplicated by text.
  const voiceCatalog = (() => {
    const catalog = new Map();
    const add = (text, english, group) => {
      if (!text) return;
      const key = makeVoiceKey(selectedLanguage, text);
      if (!catalog.has(key)) {
        catalog.set(key, { key, language: selectedLanguage, text, english: english || '', group: group || '' });
      }
    };

    if (selectedLanguage === 'harari') {
      conversations.forEach((conv) => conv.dialogues.forEach((d) => add(d.harari, d.english, conv.title)));
      grammarSections.forEach((grammar) => grammar.examples.forEach((e) => add(e.harari, e.english, grammar.title)));
      culturalWords.forEach((category) => category.words.forEach((w) => add(w.harari, w.english, category.category)));
      practiceScenarios.forEach((scenario) => scenario.conversation.forEach((line) => add(line.harari, line.english, scenario.title)));
      dictionary.forEach((word) => add(word.harari, word.english, 'Dictionary'));
    } else {
      (otherLanguagesData[selectedLanguage] || []).forEach((group) =>
        group.phrases.forEach((phrase) => add(phrase.word, phrase.english, group.category))
      );
    }

    return Array.from(catalog.values());
  })();

  const hasRealVoice = (key) => Boolean(recordedAudio[key] || getBundledVoice(key));
  const recordedCount = voiceCatalog.filter((entry) => hasRealVoice(entry.key)).length;
  const activeLanguageLabel = LANGUAGES.find((lang) => lang.id === selectedLanguage)?.label || '';

  const renderVoiceStudio = () => {
    const query = studioQuery.trim().toLowerCase();
    const entries = voiceCatalog.filter(
      (entry) =>
        !query ||
        entry.text.toLowerCase().includes(query) ||
        entry.english.toLowerCase().includes(query) ||
        entry.group.toLowerCase().includes(query)
    );
    const progress = voiceCatalog.length ? Math.round((recordedCount / voiceCatalog.length) * 100) : 0;

    return (
      <Modal visible={studioOpen} transparent animationType="fade" onRequestClose={closeStudio}>
        <View style={styles.studioOverlay}>
          <View style={styles.studioPanel}>
            <View style={styles.studioHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.studioEyebrow}>REAL VOICE STUDIO</Text>
                <Text style={styles.studioTitle}>{activeLanguageLabel}</Text>
              </View>
              <TouchableOpacity style={styles.studioClose} onPress={closeStudio}>
                <Text style={styles.studioCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.studioProgressRow}>
              <View style={styles.studioProgressTrack}>
                <View style={[styles.studioProgressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.studioProgressText}>{recordedCount} / {voiceCatalog.length} recorded</Text>
            </View>

            <Text style={styles.studioHint}>
              Record each phrase with a native speaker. Takes are saved on this device and can be downloaded as a pack,
              then bundled into the app with <Text style={styles.studioMono}>npm run import-voices</Text>.
            </Text>

            <View style={styles.studioToolbar}>
              <TextInput
                style={styles.studioSearch}
                placeholder="Search phrases..."
                placeholderTextColor="#9E8B7B"
                value={studioQuery}
                onChangeText={setStudioQuery}
              />
              <TouchableOpacity style={styles.studioExportBtn} onPress={downloadVoicePack}>
                <Text style={styles.studioExportText}>⬇ DOWNLOAD PACK</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.studioAiRow}>
              <Text style={styles.studioAiLabel}>Use AI voice only when a phrase has no recording</Text>
              <Switch
                value={aiFallbackEnabled}
                onValueChange={setAiFallbackEnabled}
                trackColor={{ false: '#C7BCB4', true: '#B27456' }}
                thumbColor="#FAF7F4"
              />
            </View>

            <ScrollView style={styles.studioList} contentContainerStyle={styles.studioListContent}>
              {entries.map((entry) => {
                const deviceTake = Boolean(recordedAudio[entry.key]);
                const hasTake = hasRealVoice(entry.key);
                const isRecording = recordingId === entry.key;
                return (
                  <View key={entry.key} style={styles.studioRow}>
                    <View style={styles.studioRowText}>
                      <Text style={styles.studioPhrase}>{entry.text}</Text>
                      <Text style={styles.studioEnglish}>{entry.english}</Text>
                      <Text style={styles.studioMeta}>
                        {entry.group} · {deviceTake ? 'REAL VOICE ✓' : hasTake ? 'BUNDLED VOICE ✓' : 'NO RECORDING'}
                      </Text>
                    </View>

                    {hasTake && (
                      <TouchableOpacity
                        style={styles.studioIconBtn}
                        onPress={() => playAudio(entry.text, entry.key, { language: entry.language })}
                      >
                        <Text style={styles.studioIconText}>🔊</Text>
                      </TouchableOpacity>
                    )}

                    <TouchableOpacity
                      style={[styles.studioRecordBtn, isRecording && styles.studioRecordBtnActive]}
                      onPress={() => toggleRecord(entry)}
                    >
                      <Text style={styles.studioRecordText}>
                        {isRecording ? '■ STOP' : hasTake ? '↺ REDO' : '● REC'}
                      </Text>
                    </TouchableOpacity>

                    {deviceTake && (
                      <TouchableOpacity style={styles.studioDeleteBtn} onPress={() => deleteRecording(entry.key)}>
                        <Text style={styles.studioDeleteText}>🗑</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                );
              })}

              {entries.length === 0 && <Text style={styles.noResults}>No phrases found</Text>}
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
  };

  const renderConversations = () => (
    <ScrollView>
      {conversations.map((conv) => (
        <View key={conv.id} style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{conv.icon}</Text>
            <Text style={styles.sectionTitle}>{conv.title}</Text>
          </View>
          {conv.dialogues.map((dialogue, index) => {
            const phraseId = makeVoiceKey('harari', dialogue.harari);
            return (
            <View key={index} style={styles.dialogueItem}>
              <View style={styles.dialogueRow}>
                <TouchableOpacity
                  style={styles.audioButton}
                  onPress={() => playAudio(dialogue.harari, phraseId, { language: 'harari' })}
                  disabled={playingId === phraseId}
                >
                  <Text style={styles.audioIcon}>
                    {playingId === phraseId ? '🔊' : '🔈'}
                  </Text>
                </TouchableOpacity>
                <View style={styles.dialogueTextContainer}>
                  <View style={styles.phraseTitleRow}>
                    <Text style={styles.harariText}>{dialogue.harari}</Text>
                    {hasRealVoice(phraseId) && <Text style={styles.realBadge}>REAL</Text>}
                  </View>
                  <Text style={styles.pronunciation}>/{dialogue.pronunciation}/</Text>
                  {dialogue.context && (
                    <Text style={styles.proverbContext}>💡 {dialogue.context}</Text>
                  )}
                </View>
                {Platform.OS === 'web' && (
                  <TouchableOpacity
                    style={[styles.recordBtn, recordingId === phraseId && styles.recordBtnActive]}
                    onPress={() =>
                      toggleRecord({
                        key: phraseId,
                        language: 'harari',
                        text: dialogue.harari,
                        english: dialogue.english,
                      })
                    }
                  >
                    <Text style={styles.recordBtnText}>
                      {recordingId === phraseId ? '⏹ STOP' : hasRealVoice(phraseId) ? '✓ RECORDED' : '🎙️ RECORD'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <Text style={styles.englishText}>{dialogue.english}</Text>
            </View>
          );})}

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
          {grammar.examples.map((example, index) => {
            const phraseId = makeVoiceKey('harari', example.harari);
            return (
            <View key={index} style={styles.exampleRow}>
              <View style={styles.exampleLeft}>
                <View style={styles.audioExampleRow}>
                  <TouchableOpacity
                    style={styles.smallAudioButton}
                    onPress={() => playAudio(example.harari, phraseId, { language: 'harari' })}
                    disabled={playingId === phraseId}
                  >
                    <Text style={styles.smallAudioIcon}>
                      {playingId === phraseId ? '🔊' : '🔈'}
                    </Text>
                  </TouchableOpacity>
                  <Text style={styles.harariText}>{example.harari}</Text>
                  {hasRealVoice(phraseId) && <Text style={styles.realBadge}>REAL</Text>}
                </View>
                <Text style={styles.typeLabel}>{example.type}</Text>
              </View>
              <Text style={styles.arrow}>→</Text>
              <Text style={styles.englishText}>{example.english}</Text>
            </View>
          );})}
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
          {category.words.map((word, index) => {
            const phraseId = makeVoiceKey('harari', word.harari);
            return (
            <View key={index} style={styles.wordItem}>
              <TouchableOpacity
                style={styles.wordRow}
                onPress={() => playAudio(word.harari, phraseId, { language: 'harari' })}
                disabled={playingId === phraseId}
              >
                <View style={styles.culturalWordLeft}>
                  <Text style={styles.harariText}>{word.harari}</Text>
                  {hasRealVoice(phraseId) && <Text style={styles.realBadge}>REAL</Text>}
                  {playingId === phraseId && (
                    <Text style={styles.playingIndicator}>🔊 Playing</Text>
                  )}
                </View>
                <Text style={styles.englishText}>{word.english}</Text>
              </TouchableOpacity>
              <Text style={styles.context}>💡 {word.context}</Text>
            </View>
          );})}
        </View>
      ))}
    </ScrollView>
  );

  const [selectedScenario, setSelectedScenario] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const handleQuizAnswer = (answerIndex) => {
    setQuizAnswer(answerIndex);
    setShowResult(true);
    setScore((prev) => ({
      correct: prev.correct + (answerIndex === selectedScenario.quiz.correct ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const resetQuiz = () => {
    setQuizAnswer(null);
    setShowResult(false);
    setSelectedScenario(null);
  };

  const renderPractice = () => (
    <ScrollView>
      <View style={styles.scoreBar}>
        <Text style={styles.scoreLabel}>PRACTICE PROGRESS</Text>
        <Text style={styles.scoreValue}>
          Score: {score.correct} / {score.total} answered
        </Text>
      </View>
      {!selectedScenario ? (
        practiceScenarios.map((scenario) => (
          <TouchableOpacity
            key={scenario.id}
            style={styles.practiceCard}
            onPress={() => {
              setSelectedScenario(scenario);
              setQuizAnswer(null);
              setShowResult(false);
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
          <TouchableOpacity style={styles.backButton} onPress={resetQuiz}>
            <Text style={styles.backButtonText}>← Back to Scenarios</Text>
          </TouchableOpacity>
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
      <View style={{ flex: 1 }}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search dictionary..."
            placeholderTextColor="#9E8B7B"
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>
        <ScrollView>
          {filtered.map((word, index) => {
            const phraseId = makeVoiceKey('harari', word.harari);
            return (
            <View key={index} style={styles.dictItem}>
              <TouchableOpacity
                style={styles.dictRow}
                onPress={() => playAudio(word.harari, phraseId, { language: 'harari' })}
                disabled={playingId === phraseId}
              >
                <View style={styles.dictLeft}>
                  <Text style={styles.harariTextLarge}>{word.harari}</Text>
                  {hasRealVoice(phraseId) && <Text style={styles.realBadge}>REAL</Text>}
                  {playingId === phraseId && (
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
          );})}

          {filtered.length === 0 && (
            <Text style={styles.noResults}>No words found</Text>
          )}
        </ScrollView>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <EditorialHero
        headlineSans="SPEAK THE VOICE OF"
        headlineSerif="GEY SINAN"
        lead="Learn greetings, grammar, proverbs, cultural vocabulary, and interactive Harari conversations with audio pronunciation."
        badgeTop="GEY"
        badgeBottom="SINAN"
        backImage="https://cloudfront-eu-central-1.images.arcpublishing.com/thenational/AWKLZFXLBGFWO3DGPHGPJQ544U.jpg"
        frontImage="https://aemeromedia.com/storage/2024/05/Harari-Culture.jpg"
        edgeImage="https://aemeromedia.com/storage/2024/05/8225043655_c4714d409b_b-1200x900.jpg"
        backIcon="💬"
        frontIcon="📚"
      />

      <View style={styles.phraseOfDayBand}>
        <View style={styles.phraseOfDayInner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.phraseOfDayEyebrow}>PHRASE OF THE DAY</Text>
            <Text style={[styles.phraseOfDayText, { fontFamily: serifFont }]}>
              “Bunna selam yibel” — Coffee brings peace
            </Text>
          </View>
          <TouchableOpacity
            style={styles.phraseOfDayBtn}
            onPress={() => playAudio('Bunna selam yibel', makeVoiceKey('harari', 'Bunna selam yibel'), { language: 'harari' })}
          >
            <Text style={styles.phraseOfDayBtnText}>
              {playingId === makeVoiceKey('harari', 'Bunna selam yibel') ? 'PLAYING…' : 'LISTEN'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.languageSwitcherBand}>
        <View style={styles.languageSwitcherInner}>
          <Text style={styles.languageSwitcherLabel}>CHOOSE LANGUAGE</Text>
          <View style={styles.languagePillsRow}>
            {LANGUAGES.map((lang) => {
              const active = selectedLanguage === lang.id;
              return (
                <TouchableOpacity
                  key={lang.id}
                  style={[styles.langPill, active && styles.langPillActive]}
                  onPress={() => setSelectedLanguage(lang.id)}
                >
                  <Text style={[styles.langPillText, active && styles.langPillTextActive]}>
                    {lang.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={styles.languageSubtitle}>
            {LANGUAGES.find((l) => l.id === selectedLanguage)?.subtitle}
          </Text>
        </View>
      </View>

      <View style={styles.voiceBand}>
        <View style={styles.voiceBandInner}>
          <View style={styles.voiceBandCopy}>
            <Text style={styles.voiceBandEyebrow}>REAL HUMAN VOICE-OVER</Text>
            <Text style={styles.voiceBandText}>
              {recordedCount === 0
                ? `No ${activeLanguageLabel.toLowerCase()} phrases recorded yet. Record with a native speaker to replace the AI voice.`
                : `${recordedCount} of ${voiceCatalog.length} ${activeLanguageLabel.toLowerCase()} phrases now use a real human voice.`}
            </Text>
          </View>
          <TouchableOpacity style={styles.voiceBandBtn} onPress={() => setStudioOpen(true)}>
            <Text style={styles.voiceBandBtnText}>🎙️ OPEN VOICE STUDIO</Text>
          </TouchableOpacity>
        </View>
      </View>

      {selectedLanguage === 'harari' ? (
        <>
          <View style={styles.bandStone}>
            <View style={styles.sectionsNav}>
              {sections.map((section) => (
                <TouchableOpacity
                  key={section.id}
                  style={[
                    styles.sectionTab,
                    selectedSection === section.id && styles.sectionTabActive
                  ]}
                  onPress={() => setSelectedSection(section.id)}
                >
                  <Text style={[
                    styles.sectionTabText,
                    selectedSection === section.id && styles.sectionTabTextActive
                  ]}>
                    {section.title.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.bandCream}>
            <View style={styles.content}>
              {selectedSection === 'conversations' && renderConversations()}
              {selectedSection === 'grammar' && renderGrammar()}
              {selectedSection === 'cultural' && renderCultural()}
              {selectedSection === 'practice' && renderPractice()}
              {selectedSection === 'dictionary' && renderDictionary()}
            </View>
          </View>
        </>
      ) : (
        <View style={styles.bandCream}>
          <View style={styles.content}>
            {(otherLanguagesData[selectedLanguage] || []).map((group) => (
              <View key={group.category} style={styles.sectionCard}>
                <Text style={[styles.sectionTitle, { fontFamily: serifFont, marginBottom: 14 }]}>
                  {group.category}
                </Text>
                {group.phrases.map((phrase, idx) => {
                  const phraseId = makeVoiceKey(selectedLanguage, phrase.word);
                  return (
                  <View key={idx} style={styles.dialogueItem}>
                    <View style={styles.dialogueRow}>
                      <TouchableOpacity
                        style={styles.audioButton}
                        onPress={() =>
                          playAudio(phrase.word, phraseId, {
                            language: selectedLanguage,
                            nativeText: phrase.nativeText,
                            audioUrl: phrase.audioUrl,
                          })
                        }
                      >
                        <Text style={styles.audioIcon}>
                          {playingId === phraseId ? '🔊' : '🔈'}
                        </Text>
                      </TouchableOpacity>
                      <View style={styles.dialogueTextContainer}>
                        <View style={styles.phraseTitleRow}>
                          <Text style={styles.harariText}>{phrase.word}</Text>
                          {hasRealVoice(phraseId) && <Text style={styles.realBadge}>REAL</Text>}
                        </View>
                        <Text style={styles.pronunciation}>{phrase.pronunciation}</Text>
                      </View>
                      {Platform.OS === 'web' && (
                        <TouchableOpacity
                          style={[styles.recordBtn, recordingId === phraseId && styles.recordBtnActive]}
                          onPress={() =>
                            toggleRecord({
                              key: phraseId,
                              language: selectedLanguage,
                              text: phrase.word,
                              english: phrase.english,
                            })
                          }
                        >
                          <Text style={styles.recordBtnText}>
                            {recordingId === phraseId ? '⏹ STOP' : hasRealVoice(phraseId) ? '✓ RECORDED' : '🎙️ RECORD'}
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                    <Text style={styles.englishText}>{phrase.english}</Text>
                  </View>
                );})}
              </View>
            ))}
          </View>
        </View>
      )}

      <View style={styles.bandEspresso}>
        <View style={styles.bandInner}>
          <Text style={styles.eyebrowGold}>GEY SINAN</Text>
          <Text style={[styles.espressoTitle, { fontFamily: serifFont }]}>
            Preserving the Harari Language
          </Text>
          <Text style={styles.espressoText}>
            Harari (Gey Sinan) is an Ethio-Semitic language spoken within the walled city of Harar and by the global Harari diaspora.
          </Text>
        </View>
      </View>

      {renderVoiceStudio()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F4',
  },
  bandStone: {
    backgroundColor: '#D6CCC3',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  languageSwitcherBand: {
    backgroundColor: '#FAF7F4',
    borderBottomWidth: 1,
    borderBottomColor: '#E2D8CE',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  languageSwitcherInner: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
  },
  languageSwitcherLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.6,
    marginBottom: 10,
  },
  languagePillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 8,
  },
  langPill: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#C7BCB4',
    backgroundColor: '#FFFFFF',
  },
  langPillActive: {
    backgroundColor: '#B27456',
    borderColor: '#B27456',
  },
  langPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1C1917',
    letterSpacing: 0.8,
  },
  langPillTextActive: {
    color: '#FFFFFF',
  },
  languageSubtitle: {
    fontSize: 13,
    color: '#6E645D',
    fontStyle: 'italic',
  },
  phraseOfDayBand: {
    backgroundColor: '#EFE8E0',
    borderBottomWidth: 1,
    borderBottomColor: '#D6CCC3',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  phraseOfDayInner: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  phraseOfDayEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  phraseOfDayText: {
    fontSize: 18,
    color: '#1C1917',
  },
  phraseOfDayBtn: {
    backgroundColor: '#1C1917',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
  },
  phraseOfDayBtnText: {
    color: '#FAF7F4',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  scoreBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EFE8E0',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 14,
    borderLeftWidth: 3,
    borderLeftColor: '#B27456',
  },
  scoreLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1.4,
  },
  scoreValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1917',
  },
  bandCream: {
    backgroundColor: '#FAF7F4',
    paddingVertical: 36,
    paddingHorizontal: 20,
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
  eyebrowGold: {
    fontSize: 11,
    fontWeight: '800',
    color: '#F0C27B',
    letterSpacing: 1.8,
    marginBottom: 10,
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
  sectionsNav: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    gap: 10,
  },
  sectionTab: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#A89B92',
  },
  sectionTabActive: {
    backgroundColor: '#1C1917',
    borderColor: '#1C1917',
  },
  sectionTabText: {
    fontSize: 11,
    color: '#1C1917',
    fontWeight: '700',
    letterSpacing: 1,
  },
  sectionTabTextActive: {
    color: '#FAF7F4',
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
  },
  sectionCard: {
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingVertical: 24,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1C1917',
  },
  dialogueItem: {
    marginBottom: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
  },
  dialogueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  audioButton: {
    backgroundColor: '#B27456',
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  audioIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  dialogueTextContainer: {
    flex: 1,
  },
  recordBtn: {
    borderWidth: 1,
    borderColor: '#C7BCB4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    marginLeft: 8,
  },
  recordBtnActive: {
    backgroundColor: '#C62828',
    borderColor: '#C62828',
  },
  recordBtnText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1C1917',
    letterSpacing: 0.6,
  },
  proverbContext: {
    fontSize: 13,
    color: '#6E645D',
    fontStyle: 'italic',
    marginTop: 4,
  },
  smallAudioButton: {
    backgroundColor: '#B27456',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  smallAudioIcon: {
    fontSize: 13,
    color: '#FFFFFF',
  },
  audioExampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  harariText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1917',
    flex: 1,
  },
  harariTextLarge: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1917',
  },
  pronunciation: {
    fontSize: 13,
    color: '#786D65',
    fontStyle: 'italic',
  },
  englishText: {
    fontSize: 15,
    color: '#4A423C',
    marginTop: 4,
  },
  englishTextSmall: {
    fontSize: 13,
    color: '#4A423C',
    marginTop: 3,
  },
  grammarRule: {
    backgroundColor: '#EFE8E0',
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#B27456',
  },
  ruleLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1,
    marginBottom: 4,
  },
  ruleText: {
    fontSize: 14,
    color: '#1C1917',
    lineHeight: 21,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
  },
  exampleLeft: {
    flex: 1,
  },
  arrow: {
    fontSize: 18,
    color: '#B27456',
    marginHorizontal: 10,
  },
  typeLabel: {
    fontSize: 12,
    color: '#786D65',
    marginTop: 3,
  },
  wordItem: {
    marginBottom: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
  },
  wordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    paddingVertical: 6,
  },
  culturalWordLeft: {
    flex: 1,
  },
  playingIndicator: {
    fontSize: 12,
    color: '#B27456',
    marginTop: 3,
    fontStyle: 'italic',
  },
  context: {
    fontSize: 13,
    color: '#6E645D',
    fontStyle: 'italic',
  },
  practiceCard: {
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingVertical: 22,
  },
  practiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  practiceIcon: {
    fontSize: 26,
    marginRight: 12,
  },
  practiceTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1917',
  },
  practiceHint: {
    fontSize: 13,
    color: '#B27456',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  scenarioDetail: {
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
    paddingTop: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#EFE8E0',
    marginBottom: 16,
  },
  backButtonText: {
    color: '#1C1917',
    fontSize: 13,
    fontWeight: '700',
  },
  scenarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#D6CCC3',
  },
  scenarioIcon: {
    fontSize: 30,
    marginRight: 12,
  },
  scenarioTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1C1917',
  },
  conversationBox: {
    marginBottom: 20,
  },
  conversationLine: {
    padding: 14,
    marginBottom: 10,
  },
  speakerA: {
    backgroundColor: '#EFE8E0',
    borderLeftWidth: 3,
    borderLeftColor: '#B27456',
  },
  speakerB: {
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 3,
    borderLeftColor: '#1C1917',
  },
  speakerLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B27456',
    letterSpacing: 1,
    marginBottom: 4,
  },
  quizSection: {
    marginTop: 10,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#D6CCC3',
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1917',
    marginBottom: 10,
  },
  quizQuestion: {
    fontSize: 16,
    color: '#4A423C',
    marginBottom: 14,
    lineHeight: 22,
  },
  quizOption: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#D6CCC3',
  },
  quizOptionText: {
    fontSize: 15,
    color: '#1C1917',
    fontWeight: '600',
  },
  correctAnswer: {
    backgroundColor: '#E6F4EA',
    borderColor: '#2E7D32',
  },
  wrongAnswer: {
    backgroundColor: '#FCE8E6',
    borderColor: '#C62828',
  },
  resultBox: {
    marginTop: 15,
    padding: 18,
    backgroundColor: '#EFE8E0',
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  correctText: {
    color: '#2E7D32',
  },
  wrongText: {
    color: '#C62828',
  },
  correctResultBox: {
    backgroundColor: '#E6F4EA',
    borderColor: '#2E7D32',
    borderWidth: 1,
  },
  wrongResultBox: {
    backgroundColor: '#FCE8E6',
    borderColor: '#C62828',
    borderWidth: 1,
  },
  resultExplanation: {
    fontSize: 14,
    color: '#4A423C',
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: '#1C1917',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
  },
  retryButtonText: {
    color: '#FAF7F4',
    fontSize: 13,
    fontWeight: '700',
  },
  searchBox: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#D6CCC3',
    color: '#1C1917',
  },
  dictItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
    paddingVertical: 14,
  },
  dictRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  dictLeft: {
    flex: 1,
  },
  dictPlaying: {
    fontSize: 12,
    color: '#B27456',
    marginTop: 3,
    fontStyle: 'italic',
  },
  categoryBadge: {
    borderWidth: 1,
    borderColor: '#C7BCB4',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  categoryBadgeText: {
    color: '#4A423C',
    fontSize: 11,
    fontWeight: '700',
  },
  noResults: {
    textAlign: 'center',
    color: '#786D65',
    fontSize: 16,
    marginTop: 30,
  },
  phraseTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  realBadge: {
    backgroundColor: '#2E7D32',
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
    overflow: 'hidden',
  },
  voiceBand: {
    backgroundColor: '#EFE8E0',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E2D8CE',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  voiceBandInner: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  voiceBandCopy: {
    flex: 1,
    minWidth: 240,
  },
  voiceBandEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: '#B27456',
    marginBottom: 4,
  },
  voiceBandText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#4A423C',
  },
  voiceBandBtn: {
    backgroundColor: '#B27456',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
  },
  voiceBandBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  studioOverlay: {
    flex: 1,
    backgroundColor: 'rgba(28, 25, 23, 0.62)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  studioPanel: {
    width: '100%',
    maxWidth: 760,
    maxHeight: '92%',
    backgroundColor: '#FAF7F4',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D6CCC3',
  },
  studioHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  studioEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: '#B27456',
    marginBottom: 4,
  },
  studioTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1C1917',
  },
  studioClose: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#C7BCB4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  studioCloseText: {
    fontSize: 15,
    color: '#4A423C',
    fontWeight: '700',
  },
  studioProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
  },
  studioProgressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#E2D8CE',
    overflow: 'hidden',
  },
  studioProgressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#2E7D32',
  },
  studioProgressText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A423C',
  },
  studioHint: {
    fontSize: 13,
    lineHeight: 20,
    color: '#6E645D',
    marginTop: 12,
  },
  studioMono: {
    fontWeight: '700',
    color: '#1C1917',
  },
  studioToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    flexWrap: 'wrap',
  },
  studioSearch: {
    flex: 1,
    minWidth: 180,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D6CCC3',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#1C1917',
  },
  studioExportBtn: {
    backgroundColor: '#1C1917',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  studioExportText: {
    color: '#FAF7F4',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  studioAiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E6DFD8',
  },
  studioAiLabel: {
    flex: 1,
    fontSize: 12,
    color: '#6E645D',
  },
  studioList: {
    marginTop: 12,
  },
  studioListContent: {
    paddingBottom: 8,
  },
  studioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD8',
  },
  studioRowText: {
    flex: 1,
  },
  studioPhrase: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C1917',
  },
  studioEnglish: {
    fontSize: 13,
    color: '#4A423C',
    marginTop: 1,
  },
  studioMeta: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: '#8A7D73',
    marginTop: 3,
  },
  studioIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#B27456',
    justifyContent: 'center',
    alignItems: 'center',
  },
  studioIconText: {
    fontSize: 14,
  },
  studioRecordBtn: {
    borderWidth: 1,
    borderColor: '#C62828',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    minWidth: 76,
    alignItems: 'center',
  },
  studioRecordBtnActive: {
    backgroundColor: '#C62828',
  },
  studioRecordText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: '#C62828',
  },
  studioDeleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D6CCC3',
  },
  studioDeleteText: {
    fontSize: 13,
  },
});
