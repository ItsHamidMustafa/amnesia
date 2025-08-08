import { playerImage } from "@/constants/playerImages";
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import {
    Alert,
    ImageBackground,
    Linking,
    Modal,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { AudioContext } from "../context/AudioContext";

export default function Settings() {
  const router = useRouter();
  const { clearQueue } = useContext(AudioContext);
  const [autoPlay, setAutoPlay] = useState(true);
  const [crossfade, setCrossfade] = useState(false);
  const [highQuality, setHighQuality] = useState(true);
  const [downloadOverWifi, setDownloadOverWifi] = useState(true);
  const [feedbackModal, setFeedbackModal] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleClearCache = () => {
    Alert.alert(
      "Clear Cache",
      "This will clear all cached music data and you'll need to reload your music library. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              clearQueue();
              Alert.alert("Success", "Cache cleared successfully!");
            } catch (error) {
              Alert.alert("Error", "Failed to clear cache. Please try again.");
            }
          }
        }
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      "Reset Settings",
      "This will reset all app settings to default values. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            setAutoPlay(true);
            setCrossfade(false);
            setHighQuality(true);
            setDownloadOverWifi(true);
            Alert.alert("Success", "Settings reset to default values!");
          }
        }
      ]
    );
  };

  const handleSendFeedback = () => {
    if (feedback.trim()) {
      Alert.alert(
        "Thank You!",
        "Your feedback has been sent successfully. We appreciate your input!",
        [{ text: "OK", onPress: () => { setFeedback(''); setFeedbackModal(false); } }]
      );
    } else {
      Alert.alert("Error", "Please enter your feedback before sending.");
    }
  };

  const openURL = (url) => {
    Linking.openURL(url).catch(() => {
      Alert.alert("Error", "Unable to open link. Please try again.");
    });
  };

  const SettingItem = ({ icon, title, subtitle, onPress, rightComponent, iconFamily = "MaterialIcons" }) => {
    const IconComponent = iconFamily === "MaterialIcons" ? MaterialIcons : 
                          iconFamily === "MaterialCommunityIcons" ? MaterialCommunityIcons :
                          iconFamily === "Ionicons" ? Ionicons :
                          iconFamily === "Feather" ? Feather : 
                          iconFamily === "AntDesign" ? AntDesign : MaterialIcons;

    return (
      <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={!onPress}>
        <View style={styles.settingLeft}>
          <View style={styles.iconContainer}>
            <IconComponent name={icon} size={24} color="white" />
          </View>
          <View style={styles.settingText}>
            <Text style={styles.settingTitle}>{title}</Text>
            {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
          </View>
        </View>
        {rightComponent || (onPress && <MaterialIcons name="chevron-right" size={24} color="rgba(255,255,255,0.6)" />)}
      </TouchableOpacity>
    );
  };

  const SectionHeader = ({ title }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <ImageBackground
      source={playerImage}
      resizeMode='cover'
      style={styles.image}
      blurRadius={25}
    >
      <View style={[StyleSheet.absoluteFillObject, styles.overlay]} />
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <SectionHeader title="Playback" />
          <View style={styles.section}>
            <SettingItem
              icon="play-circle-outline"
              title="Auto-play next track"
              subtitle="Automatically play the next song in queue"
              rightComponent={
                <Switch
                  value={autoPlay}
                  onValueChange={setAutoPlay}
                  trackColor={{ false: 'rgba(255,255,255,0.3)', true: 'rgba(255,255,255,0.6)' }}
                  thumbColor={autoPlay ? 'white' : 'rgba(255,255,255,0.8)'}
                />
              }
            />
            <SettingItem
              icon="swap-horizontal-variant"
              iconFamily="MaterialCommunityIcons"
              title="Crossfade"
              subtitle="Smooth transition between tracks"
              rightComponent={
                <Switch
                  value={crossfade}
                  onValueChange={setCrossfade}
                  trackColor={{ false: 'rgba(255,255,255,0.3)', true: 'rgba(255,255,255,0.6)' }}
                  thumbColor={crossfade ? 'white' : 'rgba(255,255,255,0.8)'}
                />
              }
            />
          </View>
          <SectionHeader title="Audio Quality" />
          <View style={styles.section}>
            <SettingItem
              icon="high-quality"
              title="High Quality Audio"
              subtitle="Stream and download in higher quality"
              rightComponent={
                <Switch
                  value={highQuality}
                  onValueChange={setHighQuality}
                  trackColor={{ false: 'rgba(255,255,255,0.3)', true: 'rgba(255,255,255,0.6)' }}
                  thumbColor={highQuality ? 'white' : 'rgba(255,255,255,0.8)'}
                />
              }
            />
            <SettingItem
              icon="wifi"
              title="Download over Wi-Fi only"
              subtitle="Only download tracks when connected to Wi-Fi"
              rightComponent={
                <Switch
                  value={downloadOverWifi}
                  onValueChange={setDownloadOverWifi}
                  trackColor={{ false: 'rgba(255,255,255,0.3)', true: 'rgba(255,255,255,0.6)' }}
                  thumbColor={downloadOverWifi ? 'white' : 'rgba(255,255,255,0.8)'}
                />
              }
            />
          </View>
          <SectionHeader title="Storage & Data" />
          <View style={styles.section}>
            <SettingItem
              icon="cached"
              title="Clear Cache"
              subtitle="Free up storage space"
              onPress={handleClearCache}
            />
            <SettingItem
              icon="storage"
              title="Manage Downloads"
              subtitle="View and manage downloaded music"
              onPress={() => Alert.alert("Coming Soon", "This feature will be available in a future update.")}
            />
          </View>
          <SectionHeader title="Feedback & Support" />
          <View style={styles.section}>
            <SettingItem
              icon="feedback"
              title="Send Feedback"
              subtitle="Help us improve the app"
              onPress={() => setFeedbackModal(true)}
            />
            <SettingItem
              icon="bug-report"
              title="Report a Bug"
              subtitle="Let us know about any issues"
              onPress={() => Alert.alert("Report Bug", "Please contact support at support@amnesiamusic.com or use the feedback option.")}
            />
            <SettingItem
              icon="star-rate"
              title="Rate Us"
              subtitle="Rate the app on the store"
              onPress={() => Alert.alert("Rate Us", "Thank you for considering rating our app! This feature will redirect to the app store in the final version.")}
            />
          </View>
          <SectionHeader title="About" />
          <View style={styles.section}>
            <SettingItem
              icon="info-outline"
              title="About Amnesia Music"
              subtitle="Version 1.0.0"
              onPress={() => Alert.alert(
                "About Amnesia Music",
                "Amnesia Music Player v1.0.0\n\nA beautiful and intuitive music player built with React Native.\n\nDeveloped with 🤍 by Cypher\n\n© 2024 Amnesia Music. All rights reserved."
              )}
            />
            <SettingItem
              icon="shield-outline"
              iconFamily="MaterialCommunityIcons"
              title="Privacy Policy"
              subtitle="How we handle your data"
              onPress={() => Alert.alert("Privacy Policy", "Your privacy is important to us. We don't collect any personal data without your consent. All music files are stored locally on your device.")}
            />
            <SettingItem
              icon="file-text"
              iconFamily="Feather"
              title="Terms of Service"
              subtitle="Terms and conditions"
              onPress={() => Alert.alert("Terms of Service", "By using this app, you agree to respect copyright laws and use the app responsibly. This app is for personal use only.")}
            />
            
            <SettingItem
              icon="code"
              iconFamily="MaterialIcons" 
              title="Open Source Licenses"
              subtitle="Third-party libraries and licenses"
              onPress={() => Alert.alert("Open Source", "This app uses various open source libraries including React Native, Expo, and others. Thank you to all the contributors!")}
            />
          </View>
          <SectionHeader title="Advanced" />
          <View style={styles.section}>
            <SettingItem
              icon="restore"
              title="Reset Settings"
              subtitle="Reset all settings to default values"
              onPress={handleResetSettings}
            />
            <SettingItem
              icon="developer-mode"
              iconFamily="MaterialIcons"
              title="Developer Info"
              subtitle="App and device information"
              onPress={() => Alert.alert(
                "Developer Information",
                `App Version: 1.0.0\nBuild: 100\nReact Native Version: 0.72\nExpo SDK: 49\n\nDeveloped by: Cypher\nContact: dev@amnesiamusic.com`
              )}
            />
          </View>
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Made with 🤍 by Cypher
            </Text>
            <Text style={styles.footerSubtext}>
              Version 1.0.0 • © 2024 Amnesia Music
            </Text>
          </View>
        </ScrollView>
        <Modal
          visible={feedbackModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setFeedbackModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Send Feedback</Text>
                <TouchableOpacity onPress={() => setFeedbackModal(false)}>
                  <MaterialIcons name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.modalSubtitle}>
                We'd love to hear your thoughts, suggestions, or report any issues you've encountered.
              </Text>
              
              <TextInput
                style={styles.textInput}
                placeholder="Enter your feedback here..."
                placeholderTextColor="#999"
                value={feedback}
                onChangeText={setFeedback}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
              
              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setFeedbackModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.sendButton]}
                  onPress={handleSendFeedback}
                >
                  <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    height: '100%',
    width: '100%',
    zIndex: 0
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(189, 189, 189, 0.15)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 50,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginTop: 30,
    marginBottom: 10,
    marginHorizontal: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  section: {
    backgroundColor: 'rgba(189, 189, 189, 0.1)',
    marginHorizontal: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginBottom: 5,
  },
  footerSubtext: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#f8f9fa',
    minHeight: 120,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  sendButton: {
    backgroundColor: '#007AFF',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  sendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});


