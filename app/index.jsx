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

  const { pauseAudio, currentTrack, isPlaying, resumeAudio, repeat, toggleRepeat, playNextTrack, playPreviousTrack } = useContext(AudioContext);
  const router = useRouter();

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

          <Animated.Image
            source={playerImage}
            style={[styles.trackImage]}
          />
          <TrackProgress />
          <View style={{ flexDirection: 'row', width: 250, justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={playPreviousTrack} style={styles.controlButton}>
              <Text style={{ textAlign: 'center' }}><MaterialIcons name="navigate-before" size={24} color="white" /></Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={isPlaying ? pauseAudio : resumeAudio}
              style={styles.controlButton}
            >
              <Text style={{ textAlign: 'center' }}>
                {isPlaying === undefined ? null : isPlaying ? (
                  <AntDesign name="pause" size={24} color="white" />
                ) : (
                  <SimpleLineIcons name="control-play" size={24} color="white" />
                )}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={playNextTrack} style={styles.controlButton}>
              <Text style={{ textAlign: 'center' }}><MaterialIcons name="navigate-next" size={24} color="white" /></Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={() => router.push("/playlist")} style={styles.bottomButton}>
            <Text style={{ textAlign: 'center' }}><SimpleLineIcons name="playlist" size={24} color="white" /></Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomButton} onPress={toggleRepeat}>
            <Text style={{ textAlign: 'center' }}>{repeat ? <MaterialCommunityIcons name="repeat" size={24} color="white" /> : <MaterialCommunityIcons name="repeat-off" size={24} color="white" />}</Text>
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
    fontWeight: 600,
    marginBottom: 10,
    textAlign: 'center',
    width: 300,
    color: 'rgb(255,255,255)',
    textShadowColor: 'rgb(0,0,0)',
    textShadowOffset: 20,
  },
  bottomButton: {
    padding: 15,
    backgroundColor: "rgba(189, 189, 189, 0.15)",
    borderRadius: 15,
    width: '45%',
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  controlButton: {
    backgroundColor: "rgba(189, 189, 189, 0.15)",
    borderRadius: 50,
    padding: 25,
    justifyContent: 'center',
  }
});