import { playerImage } from "@/constants/playerImages";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { useRouter } from "expo-router";
import { useContext } from "react";
import { Animated, ImageBackground, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TrackProgress from '../components/progressBar';
import { AudioContext } from "../context/AudioContext";

export default function Index() {
  const { 
    pauseAudio, 
    currentTrack, 
    isPlaying, 
    resumeAudio, 
    repeat, 
    toggleRepeat, 
    playNextTrack, 
    playPreviousTrack,
    queue,
    isPlayingFromQueue
  } = useContext(AudioContext);
  const router = useRouter();

  // Show queue button if there's a current track playing or songs in queue
  const shouldShowQueueButton = currentTrack || queue.length > 0;

  return (
    <ImageBackground
      source={playerImage}
      resizeMode='cover'
      style={styles.image}
      blurRadius={25}
    >
      <View style={[StyleSheet.absoluteFillObject, styles.overlay]} />
      <SafeAreaView style={styles.container}>
        <StatusBar hidden={true} />
        <View style={styles.trackInfoContainer}>
          <Text style={styles.heading}>
            {currentTrack?.filename
              ? currentTrack.filename.replace(/\.[^/.]+$/, '')
              : "Play a song"}
          </Text>

          {/* Queue indicator */}
          {isPlayingFromQueue && (
            <Text style={styles.queueIndicator}>Playing from Queue</Text>
          )}

          <Animated.Image
            source={playerImage}
            style={[styles.trackImage]}
          />
          <TrackProgress />
          <View style={styles.controlsContainer}>
            <TouchableOpacity onPress={playPreviousTrack} style={styles.controlButton}>
              <MaterialIcons name="navigate-before" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={isPlaying ? pauseAudio : resumeAudio}
              style={styles.controlButton}
            >
              {isPlaying === undefined ? null : isPlaying ? (
                <AntDesign name="pause" size={24} color="white" />
              ) : (
                <SimpleLineIcons name="control-play" size={24} color="white" />
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={playNextTrack} style={styles.controlButton}>
              <MaterialIcons name="navigate-next" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={() => router.push("/playlist")} style={styles.bottomButton}>
            <SimpleLineIcons name="playlist" size={24} color="white" />
          </TouchableOpacity>
          
          {shouldShowQueueButton && (
            <TouchableOpacity 
              onPress={() => router.push("/queue")} 
              style={[styles.bottomButton, styles.queueButtonStyle]}
            >
              <View style={styles.queueButtonContent}>
                <MaterialIcons name="queue-music" size={24} color="white" />
                {queue.length > 0 && (
                  <View style={styles.queueBadge}>
                    <Text style={styles.queueBadgeText}>{queue.length}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity style={styles.bottomButton} onPress={toggleRepeat}>
            {repeat ? (
              <MaterialCommunityIcons name="repeat" size={24} color="white" />
            ) : (
              <MaterialCommunityIcons name="repeat-off" size={24} color="white" />
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: 'space-between',
    paddingVertical: 25,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    height: '100%',
    width: '100%',
    zIndex: 0
  },
  image: {
    flex: 1,
    textAlign: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  trackImage: {
    height: 200,
    width: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: 'white',
  },
  trackInfoContainer: {
    width: '90%',
    height: '90%',
    justifyContent: 'space-between',
    padding: 50,
    gap: 20,
    alignItems: 'center'
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
    width: 300,
    color: 'rgb(255,255,255)',
    textShadowColor: 'rgb(0,0,0)',
    textShadowOffset: { width: 1, height: 1 },
  },
  queueIndicator: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  controlsContainer: {
    flexDirection: 'row',
    width: 250,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomButton: {
    padding: 25,
    backgroundColor: "rgba(189, 189, 189, 0.15)",
    borderRadius: 50,
    minWidth: '',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 250,
    marginBottom: 20,
  },
  controlButton: {
    backgroundColor: "rgba(189, 189, 189, 0.15)",
    borderRadius: 50,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  queueButtonStyle: {
    position: 'relative',
  },
  queueButtonContent: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  queueBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  queueBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});