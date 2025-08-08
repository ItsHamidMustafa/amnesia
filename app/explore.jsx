import { playerImage } from "@/constants/playerImages";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useContext, useEffect, useState } from "react";
import { Image } from 'react-native';
import { useRouter } from 'expo-router';
import { AudioContext } from "../context/AudioContext";
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const router = useRouter();

export default function Explore() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const {
    currentTrack,
    addToQueue,
    queue,
    playFromQueue,
    removeFromQueue,
  } = useContext(AudioContext);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch(
          "https://discoveryprovider3.audius.co/v1/tracks/trending?app_name=Amnesia"
        );
        const json = await res.json();
        setTracks(json.data);
      } catch (err) {
        console.error("Error fetching trending tracks:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  const isTrackPlaying = (item) =>
    currentTrack?.source === "audius" &&
    currentTrack?.title === item.title &&
    currentTrack?.artist === item.user.name;

  const isInQueue = (item) =>
    queue.some((track) => track.id === item.id && track.source === "audius");

  const handleTrackPress = (item) => {
    const audiusTrack = {
      id: item.id,
      uri: `https://discoveryprovider3.audius.co/v1/tracks/${item.id}/stream?app_name=Amnesia`,
      title: item.title,
      artist: item.user.name,
      source: "audius",
    };

    if (queue.length === 0) {
      addToQueue(audiusTrack); // adds and plays automatically
    } else {
      const indexInQueue = queue.findIndex((t) => t.id === audiusTrack.id);
      if (indexInQueue === -1) {
        addToQueue(audiusTrack);
        playFromQueue(audiusTrack, queue.length); // play newly added
      } else {
        playFromQueue(audiusTrack, indexInQueue);
      }
    }
  };

  const handleAddOrRemoveQueue = (item) => {
    const trackObj = {
      id: item.id,
      uri: `https://discoveryprovider3.audius.co/v1/tracks/${item.id}/stream?app_name=Amnesia`,
      title: item.title,
      artist: item.user.name,
      artwork: item.artwork?.["150x150"] || null,
      source: "audius",
    };

    if (isInQueue(item)) {
      removeFromQueue(trackObj.id);
    } else {
      addToQueue(trackObj);
    }
  };

  const renderTrackItem = ({ item }) => {
    const playing = isTrackPlaying(item);

    const artwork =
      item.artwork?.['150x150'] ||
      item.artwork?.['480x480'] ||
      item.artwork?.['1000x1000'] ||
      "https://placehold.co/150x150?text=No+Image";

    return (
      <View
        style={[
          styles.itemContainer,
          playing ? styles.activeTrack : null,
        ]}
      >
        {/* Artwork */}
        <Image
          source={{ uri: artwork }}
          style={styles.artwork}
        />

        {/* Track Info */}
        <TouchableOpacity
          onPress={() => handleTrackPress(item)}
          style={styles.trackInfo}
        >
          <Text style={styles.trackTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.artistText} numberOfLines={1}>
            {item.user.name}
          </Text>
        </TouchableOpacity>

        {/* Queue Button */}
        <TouchableOpacity
          onPress={() => handleAddOrRemoveQueue(item)}
          style={[
            styles.queueButton,
            isInQueue(item)
              ? styles.removeFromQueueButton
              : styles.addToQueueButton,
          ]}
        >
          <MaterialIcons
            name={isInQueue(item) ? "remove" : "add"}
            size={20}
            color="#000000"
          />
        </TouchableOpacity>
      </View>
    );
  };


  if (loading) {
    return (
      <ActivityIndicator size="large" color="#fff" style={{ marginTop: 100 }} />
    );
  }

  return (
    <ImageBackground
      source={playerImage}
      resizeMode="cover"
      style={styles.image}
      blurRadius={25}
    >
      <View style={[StyleSheet.absoluteFillObject, styles.overlay]} />
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.headerText}>Explore</Text>
            <Text style={styles.countText}>{tracks.length} tracks</Text>
            <Text style={styles.queueCountText}>{queue.length} in queue</Text>
          </View>
        </View>

        <FlatList
          data={tracks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTrackItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <Text style={styles.footerText}>
              ~ Made with 🤍 by Cypher ~
            </Text>
          }
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    height: "100%",
    width: "100%",
    zIndex: 0,
  },
  artwork: {
    width: 48,
    height: 48,
    borderRadius: 6,
    marginRight: 12,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    paddingHorizontal: 10,
  },
  backButton: {
    position: "absolute",
    left: 20,
    top: 40,
    zIndex: 10,
      padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(189, 189, 189, 0.15)',
  },
  header: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
  },
  countText: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
  },
  queueCountText: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.6)",
    marginTop: 2,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderWidth: 1,
    borderColor: "rgba(1, 1, 1, 0.26)",
    marginBottom: 10,
    borderRadius: 15,
    backgroundColor: "rgba(189, 189, 189, 0.15)",
  },
  activeTrack: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  trackInfo: {
    flex: 1,
    paddingRight: 10,
  },
  trackTitle: {
    color: "rgb(255,255,255)",
    fontSize: 16,
    fontWeight: "500",
  },
  artistText: {
    color: "#ccc",
    fontSize: 12,
  },
  queueButton: {
    padding: 8,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 36,
    minHeight: 36,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  addToQueueButton: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  removeFromQueueButton: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  listContainer: {
    paddingBottom: 400,
  },
  footerText: {
    textAlign: "center",
    color: "rgb(255,255,255)",
    marginTop: 20,
    opacity: 0.7,
  },
});
