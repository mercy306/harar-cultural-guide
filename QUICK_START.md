# Quick Start Guide - Harar Cultural Guide App

## Your App is Ready! 🎉

The Harar Cultural Guide mobile app has been successfully built and is currently running.

## Current Status ✅

- ✅ **Development server running** at: `exp://192.168.137.124:8081`
- ✅ **All screens implemented** with full functionality
- ✅ **Navigation system** working with 6 main sections
- ✅ **Cross-platform ready** (iOS & Android)

## How to View Your App 📱

### Option 1: Using Physical Device (Recommended for Testing)

1. **Download Expo Go** on your phone:
   - iPhone: Download from [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: Download from [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Scan the QR Code**:
   - A QR code is displayed in your terminal
   - Open Expo Go app and scan it
   - Your app will load instantly!

### Option 2: Using Emulator/Simulator

**For Android:**
```bash
# In the running terminal, press:
a
```

**For iOS (Mac only):**
```bash
# In the running terminal, press:
i
```

## App Features Overview 🌟

Your app includes 6 main sections accessible via the bottom navigation:

### 1. 🏠 Home (Harar Guide)
- Welcome screen with introduction
- Quick facts about Harar
- Easy navigation to all features

### 2. 🗺️ Map (Historic Sites Map)
- Interactive map showing 6 historic sites
- Tap markers for detailed information
- List view with images and descriptions

### 3. 🎭 Culture (Cultural Practices)
- 6 major cultural practices documented
- Expandable cards for detailed reading
- Topics: Coffee ceremony, Hyena feeding, Weaving, Festivals, Music, House painting

### 4. 🍲 Foods (Traditional Foods)
- 8 traditional dishes with ingredients
- Category filters (Main, Snacks, Desserts, etc.)
- Dining etiquette tips

### 5. 📚 Language (Harari Phrases)
- 21 essential phrases with pronunciation
- Search functionality
- Categories: Greetings, Basics, Shopping, Directions, Food, People, Time
- Usage context for each phrase

### 6. 📖 Stories (Local Stories & Heritage)
- 6 engaging stories about Harar
- Filter by category: History, Culture, Folklore
- Expandable content with images

## Next Steps 🚀

### Adding Real Images
Currently using placeholder image URLs. To add real photos:

1. Add your images to an `assets/images/` folder
2. Update the `image` URLs in each screen file:
   ```javascript
   // Example in MapScreen.js
   image: require('../assets/images/jugol-wall.jpg'),
   ```

### Customizing Content

**Add More Historic Sites:**
Edit `screens/MapScreen.js` - find the `historicSites` array and add new entries:
```javascript
{
  id: 7,
  name: 'Your Site Name',
  description: 'Description here',
  coordinates: { latitude: 9.3145, longitude: 42.1208 },
  image: 'https://example.com/image.jpg',
}
```

**Add More Phrases:**
Edit `screens/LanguageScreen.js` - find the `phrases` array

**Add More Foods:**
Edit `screens/TraditionalFoodsScreen.js` - find the `foods` array

**Add More Stories:**
Edit `screens/StoriesScreen.js` - find the `stories` array

### Building for Production 📦

**For Android APK:**
```bash
eas build --platform android
```

**For iOS:**
```bash
eas build --platform ios
```

*Note: You'll need to create an Expo account and configure EAS first*

## Troubleshooting 🔧

### App Not Loading?
1. Check that your computer and phone are on the same WiFi network
2. Try stopping the server (Ctrl+C) and restarting: `npm start`

### Network Issues?
The development server runs on your local network. Make sure:
- Firewall allows connections
- WiFi network permits device communication

### Want Different Port?
```bash
expo start --port 8082
```

## Design Features 🎨

- **Color Palette**: Earth tones inspired by Harar's architecture
  - Primary: Chocolate (#D2691E)
  - Secondary: Saddle Brown (#8B4513)
  - Background: Cornsilk (#FFF8DC)

- **UI Elements**:
  - Card-based layout for easy reading
  - Expandable sections to save space
  - Clear typography
  - Intuitive icons
  - Smooth navigation

- **User Experience**:
  - Pull-to-refresh support
  - Responsive design
  - Touch-friendly interactive elements
  - Offline-capable structure (with future enhancements)

## Cultural Notes 🙏

This app was designed with respect for Harari culture:
- Accurate representation of traditions
- Proper categorization of cultural practices
- Educational focus for tourists
- Preservation of oral traditions through digital storytelling

## Development Tips 💡

1. **Hot Reload**: Changes to your code automatically refresh the app
2. **Debug Menu**: Shake your device to open debug menu
3. **Console Logs**: Check terminal for any console.log() output
4. **Element Inspector**: Press `d` in terminal to toggle inspector

## File Structure Reference 📁

```
harar-cultural-guide/
├── App.js                          # Main navigation
├── package.json                    # Dependencies
├── README.md                       # Full documentation
├── QUICK_START.md                  # This file
└── screens/
    ├── HomeScreen.js               # Welcome & overview
    ├── MapScreen.js                # Interactive map
    ├── CulturalPracticesScreen.js  # Traditions
    ├── TraditionalFoodsScreen.js   # Cuisine guide
    ├── LanguageScreen.js           # Phrasebook
    └── StoriesScreen.js            # Heritage stories
```

## Support & Resources 📚

- **Expo Documentation**: https://docs.expo.dev/
- **React Native Docs**: https://reactnative.dev/
- **Expo Discord**: https://discord.gg/expo
- **Stack Overflow**: Tag your questions with `expo` `react-native`

---

**Your Harar Cultural Guide App is live and ready to explore! 🎊**

Scan the QR code now and take your first virtual tour of this magnificent UNESCO World Heritage city!
