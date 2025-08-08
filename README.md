# 🎵 Amnesia Music Player

<div align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.72-blue?style=for-the-badge&logo=react" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo-SDK%2049-000020?style=for-the-badge&logo=expo" alt="Expo SDK" />
  <img src="https://img.shields.io/badge/Platform-iOS%20%7C%20Android-lightgrey?style=for-the-badge" alt="Platform" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</div>

<br />

<div align="center">
  <h3>🎧 A Beautiful & Intuitive Music Player Built with React Native</h3>
  <p><em>Experience your music like never before with stunning visuals and seamless playback</em></p>
</div>

---

## ✨ Features

### 🎶 **Core Playback**
- **Local Music Library** - Access and play all your device's music files
- **Queue Management** - Add, remove, and reorder tracks with intuitive drag & drop
- **Smart Repeat** - Single track or queue repeat functionality
- **Progress Control** - Seek to any position with smooth animations
- **Background Playback** - Continue listening while using other apps

### 🌟 **User Experience**
- **Stunning UI** - Dynamic blurred backgrounds that adapt to current track artwork
- **Gesture Controls** - Intuitive swipe and tap gestures throughout the app
- **Real-time Updates** - Live progress tracking and queue synchronization
- **Smooth Animations** - Fluid transitions powered by React Native Reanimated
- **Responsive Design** - Optimized for all screen sizes

### 🎵 **Music Discovery**
- **Explore Tab** - Discover trending tracks from Audius platform
- **Smart Queue** - Automatic queue management with seamless integration
- **Artist Information** - View artist details and track metadata
- **High-Quality Streaming** - Crystal clear audio streaming

### ⚙️ **Advanced Settings**
- **Audio Quality Controls** - Toggle high-quality audio and Wi-Fi-only downloads
- **Playback Preferences** - Auto-play, crossfade, and other customization options
- **Storage Management** - Cache clearing and download management
- **Feedback System** - Built-in feedback and bug reporting

---

## 📱 Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center"><strong>🏠 Home Player</strong></td>
      <td align="center"><strong>📋 Playlist</strong></td>
      <td align="center"><strong>🔍 Explore</strong></td>
    </tr>
    <tr>
      <td><img src="https://via.placeholder.com/250x500/1a1a1a/ffffff?text=Home+Player" alt="Home" width="200"/></td>
      <td><img src="https://via.placeholder.com/250x500/1a1a1a/ffffff?text=Playlist+View" alt="Playlist" width="200"/></td>
      <td><img src="https://via.placeholder.com/250x500/1a1a1a/ffffff?text=Explore+Music" alt="Explore" width="200"/></td>
    </tr>
    <tr>
      <td align="center"><strong>📋 Queue</strong></td>
      <td align="center"><strong>⚙️ Settings</strong></td>
      <td align="center"><strong>🎨 Dynamic UI</strong></td>
    </tr>
    <tr>
      <td><img src="https://via.placeholder.com/250x500/1a1a1a/ffffff?text=Queue+Management" alt="Queue" width="200"/></td>
      <td><img src="https://via.placeholder.com/250x500/1a1a1a/ffffff?text=Settings+Panel" alt="Settings" width="200"/></td>
      <td><img src="https://via.placeholder.com/250x500/1a1a1a/ffffff?text=Dynamic+Themes" alt="Dynamic" width="200"/></td>
    </tr>
  </table>
</div>

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Android Studio](https://developer.android.com/studio) (for Android development)
- [Xcode](https://developer.apple.com/xcode/) (for iOS development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/amnesia-music-player.git
   cd amnesia-music-player
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - **iOS**: Press `i` in the terminal or scan the QR code with Camera app
   - **Android**: Press `a` in the terminal or scan the QR code with Expo Go app

### 📱 Building for Production

```bash
# Build for Android
npx expo build:android

# Build for iOS
npx expo build:ios

# Or use EAS Build (recommended)
npx eas build --platform all
```

---

## 🛠️ Tech Stack

<div align="center">

| Category | Technologies |
|----------|-------------|
| **Framework** | React Native, Expo |
| **Navigation** | Expo Router |
| **State Management** | React Context API |
| **Audio** | Expo AV |
| **Animations** | React Native Reanimated |
| **Gestures** | React Native Gesture Handler |
| **Storage** | AsyncStorage |
| **Icons** | Expo Vector Icons |
| **Media Library** | Expo Media Library |
| **API** | Audius Discovery Provider |

</div>

---

## 📂 Project Structure

```
amnesia-music-player/
├── 📁 app/
│   ├── 📄 _layout.jsx          # Root layout with AudioProvider
│   ├── 📄 index.jsx            # Main player screen
│   ├── 📄 playlist.jsx         # Local music library
│   ├── 📄 explore.jsx          # Trending music discovery
│   ├── 📄 queue.jsx            # Queue management
│   └── 📄 settings.jsx         # App settings
├── 📁 components/
│   └── 📄 progressBar.jsx      # Custom audio progress bar
├── 📁 context/
│   └── 📄 AudioContext.js      # Global audio state management
├── 📁 constants/
│   └── 📄 playerImages.js      # Default images and assets
└── 📄 package.json
```

---

## 🎯 Key Features Deep Dive

### 🎵 **Smart Queue System**
- **Dynamic Queue Management**: Add tracks from both local library and streaming sources
- **Drag & Drop Reordering**: Intuitive gesture-based queue reordering
- **Auto-play Logic**: Intelligent playback continuation
- **Queue Persistence**: Maintains queue state across app sessions

### 🎨 **Dynamic UI Theming**
- **Adaptive Backgrounds**: UI automatically adapts to current track artwork
- **Smooth Transitions**: Seamless animations between different tracks
- **Glassmorphism Effects**: Modern blur effects and transparency
- **Responsive Layout**: Consistent experience across all screen sizes

### 🔧 **Advanced Audio Controls**
- **Precise Seeking**: Frame-accurate audio seeking with visual feedback
- **Crossfade Support**: Smooth transitions between tracks
- **Quality Options**: Toggle between different audio quality settings
- **Background Playback**: Uninterrupted music experience

---

## 🤝 Contributing

We love contributions! Here's how you can help make Amnesia Music Player even better:

### 🐛 **Bug Reports**
1. Check if the issue already exists in [Issues](https://github.com/yourusername/amnesia-music-player/issues)
2. Create a detailed bug report with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Device and OS information
   - Screenshots if applicable

### 💡 **Feature Requests**
1. Open an issue with the `enhancement` label
2. Describe the feature and its benefits
3. Include mockups or examples if possible

### 🔧 **Code Contributions**
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes with clear, commented code
4. Add tests if applicable
5. Commit with descriptive messages: `git commit -m 'Add amazing feature'`
6. Push to your branch: `git push origin feature/amazing-feature`
7. Open a Pull Request with detailed description

### 📋 **Development Guidelines**
- Follow the existing code style and patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Test on both iOS and Android
- Ensure smooth 60fps animations
- Maintain accessibility standards

---

## 📋 Roadmap

### 🎯 **Version 1.1** (Coming Soon)
- [ ] **Equalizer** - Built-in audio equalizer with presets
- [ ] **Lyrics Support** - Display synchronized lyrics
- [ ] **Sleep Timer** - Auto-stop playback after specified time
- [ ] **Playlist Creation** - Create and manage custom playlists

### 🎯 **Version 1.2** (Future)
- [ ] **Cloud Sync** - Sync playlists across devices
- [ ] **Social Features** - Share tracks and playlists
- [ ] **Podcast Support** - Play and manage podcast episodes
- [ ] **Voice Commands** - Siri/Google Assistant integration

### 🎯 **Version 2.0** (Long-term)
- [ ] **AI Recommendations** - Personalized music suggestions
- [ ] **Offline Mode** - Download tracks for offline listening
- [ ] **Multi-room Audio** - Cast to multiple devices
- [ ] **Advanced Analytics** - Listening habits and insights

---

## 🔧 Troubleshooting

<details>
<summary><strong>📱 Audio not playing on iOS</strong></summary>

**Solution:**
```javascript
// Add to your App.js or main component
import { Audio } from 'expo-av';

useEffect(() => {
  Audio.setAudioModeAsync({
    staysActiveInBackground: true,
    playsInSilentModeIOS: true,
  });
}, []);
```
</details>

<details>
<summary><strong>🔄 Metro bundler issues</strong></summary>

**Solution:**
```bash
# Clear cache and restart
npx expo start --clear
# or
npm start -- --reset-cache
```
</details>

<details>
<summary><strong>📁 Media library permissions denied</strong></summary>

**Solution:**
1. Check app.json for proper permissions:
```json
{
  "expo": {
    "plugins": [
      [
        "expo-media-library",
        {
          "photosPermission": "Allow access to your music library"
        }
      ]
    ]
  }
}
```
2. Rebuild the app after adding permissions
</details>

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Cypher

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

- **[Expo Team](https://expo.dev/)** - For the amazing development platform
- **[React Native Community](https://reactnative.dev/)** - For the robust mobile framework
- **[Audius](https://audius.co/)** - For providing the music discovery API
- **[React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)** - For smooth animations
- **[Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)** - For intuitive gestures

---

  🎵 Made with 🤍 by <a href="https://github.com/ItsHamidMustafa">Cypher</a>
  Give it a ⭐ if you like this project!
  
  **[⬆ Back to Top](#-amnesia-music-player)**

---

<div align="center">
  <strong>📱 Download • ⭐ Star • 🔄 Fork • 🐛 Report Issues • 💡 Request Features</strong>
</div>
