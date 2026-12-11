# Harar Cultural Guide App

A comprehensive mobile application showcasing the rich history, traditions, and heritage of Harar, Ethiopia. Built with React Native and Expo.

## Features ✨

### 🗺️ Interactive Map
- Explore historic sites within Harar's ancient Jugol Wall
- Markers for key locations: mosques, museums, markets, and cultural landmarks
- Detailed information for each site with photos

### 🎭 Cultural Practices
- Learn about traditional coffee ceremonies
- Discover the unique hyena feeding tradition
- Explore traditional weaving and crafts
- Understand Islamic festivals and celebrations
- Experience traditional music and dance

### 🍲 Traditional Foods
- Comprehensive guide to Harari cuisine
- Recipes and ingredients for traditional dishes
- Dining etiquette and customs
- Featured dishes: Injera, Doro Wat, Kitfo, and more

### 📚 Harari Language Phrases
- Essential phrases for visitors
- Categorized by: greetings, shopping, directions, food, and more
- Pronunciation guides
- Usage context for each phrase

### 📖 Local Stories & Heritage
- Folklore and legends
- Historical accounts
- Cultural narratives
- Stories about Rimbaud, the Jugol Wall, spice markets, and more

## Getting Started 🚀

### Real Human Voice-Over 🎙️

The app ships with **real human recordings**, not an AI voice. Every phrase can
be recorded once by a native speaker, saved on the device, and bundled into the
app for all visitors.

1. Open **Language → 🎙️ OPEN VOICE STUDIO** (web).
2. Pick a language and record each phrase with a native speaker. Takes are
   saved in the browser, so they survive reloads.
3. Press **⬇ DOWNLOAD PACK** to get `harar-voice-pack.json`.
4. Import and bundle the audio:

   ```bash
   npm run import-voices -- "C:\path\to\harar-voice-pack.json"
   npm run build
   ```

Playback order is: the recording on the device → bundled real recording →
public human recording (where available) → optional AI fallback. Phrases with a
real take show a green **REAL** badge. The AI fallback can be turned off in the
Voice Studio once the recordings are in place.

See `assets/audio/README.md` for details and licensing notes.

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator(for Mac) or Android Emulator, or physical device with Expo Go app

### Installation

1. Navigate to the project directory:
```bash
cd harar-cultural-guide
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm start
# or
expo start
```

### Running the App

**On Physical Device:**
1. Install Expo Go app from:
   - iOS: App Store
   - Android: Google Play Store
2. Scan the QR code displayed in the terminal

**On Simulator/Emulator:**
- Press `i` for iOS simulator(Mac only)
- Press `a` for Android emulator

## Project Structure 📁

```
harar-cultural-guide/
├── App.js                    # Main app component with navigation
├── package.json              # Dependencies and scripts
├── screens/
│   ├── HomeScreen.js         # Welcome screen with overview
│   ├── MapScreen.js          # Interactive map of historic sites
│   ├── CulturalPracticesScreen.js  # Cultural traditions
│   ├── TraditionalFoodsScreen.js   # Food guide
│   ├── LanguageScreen.js     # Harari phrases
│   └── StoriesScreen.js      # Local stories and heritage
├── audio/
│   ├── manifest.js           # Generated map of bundled real-voice files
│   ├── playVoice.js          # Cross-platform real-audio playback
│   ├── voiceKey.js           # Stable phrase keys
│   └── voiceStore.js         # IndexedDB persistence + voice-pack export
├── assets/audio/             # Bundled real human recordings (after import)
├── scripts/import-voices.mjs # Voice pack → assets + manifest
└── README.md                 # This file
```

## Technologies Used 🛠️

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **React Navigation**: Navigation library
- **React Native Maps**: Interactive maps
- **Expo AV**: Audio/visual capabilities (for future enhancements)

## Customization 🎨

### Adding New Content

To add more historic sites, foods, or phrases, simply edit the data arrays in the respective screen files:

- **Map Screen**: Edit `historicSites` array in `screens/MapScreen.js`
- **Foods**: Edit `foods` array in `screens/TraditionalFoodsScreen.js`
- **Phrases**: Edit `phrases` array in `screens/LanguageScreen.js`
- **Stories**: Edit `stories` array in `screens/StoriesScreen.js`

### Changing Colors

The app uses a warm, earth-tone color palette inspired by Harar's architecture:
- Primary: `#D2691E` (Chocolate)
- Secondary: `#8B4513` (Saddle Brown)
- Background: `#FFF8DC` (Cornsilk)

Modify these in the `styles` objects in each component.

## Future Enhancements 🚀

- [ ] Add audio narration for pronunciation and stories
- [ ] Photo gallery with user uploads
- [ ] Offline mode support
- [ ] Augmented reality features for historic sites
- [ ] Integration with local tour guides
- [ ] Event calendar for cultural festivals
- [ ] Multi-language support (Amharic, Arabic, English)

## Screenshots 📱

The app features:
- Beautiful card-based UI with expandable content
- Smooth navigation between sections
- Interactive map with markers
- Search and filter functionality
- Responsive design for all screen sizes

## Cultural Sensitivity 🙏

This app is designed to:
- Educate visitors about Harari culture
- Preserve and promote cultural heritage
- Encourage respectful tourism
- Support local communities

## Contributing 🤝

Contributions are welcome! Please feel free to submit issues or pull requests.

## License 📄

This project is created for educational and cultural preservation purposes.

## Contact 📧

For questions or suggestions, please open an issue in the repository.

---

**Built with ❤️ to preserve and share Harar's rich cultural heritage**
