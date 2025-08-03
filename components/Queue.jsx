import { playerImage } from "@/constants/playerImages";
import { useContext, useState } from "react";
import { 
  FlatList, 
  ImageBackground, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  Alert
} from "react-native";
import { AudioContext } from "../context/AudioContext";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from "expo-router";
import { 
  Gesture, 
  GestureDetector,
  GestureHandlerRootView 
} from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle,
  runOnJS,
  withSpring
} from 'react-native-reanimated';

export default function Queue() {
  const { 
    queue, 
    removeFromQueue, 
    clearQueue, 
    reorderQueue, 
    playFromQueue, 
    currentTrack,
    isPlayingFromQueue 
  } = useContext(AudioContext);
  const router = useRouter();
  const [draggedIndex, setDraggedIndex] = useState(-1);
  const [draggedItem, setDraggedItem] = useState(null);

  const handlePlayFromQueue = (track, index) => {
    playFromQueue(track, index);
  };

  const handleRemoveFromQueue = (track) => {
    Alert.alert(
      "Remove from Queue",
      `Remove "${track.filename.replace(/\.[^/.]+$/, '')}" from queue?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Remove", 
          style: "destructive",
          onPress: () => removeFromQueue(track.id) 
        }
      ]
    );
  };

  const handleClearQueue = () => {
    Alert.alert(
      "Clear Queue",
      "Are you sure you want to clear the entire queue?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Clear All", 
          style: "destructive",
          onPress: clearQueue 
        }
      ]
    );
  };

  const moveItem = (fromIndex, toIndex) => {
    if (fromIndex !== toIndex && fromIndex >= 0 && toIndex >= 0 && fromIndex < queue.length && toIndex < queue.length) {
      reorderQueue(fromIndex, toIndex);
    }
  };

  const DraggableQueueItem = ({ item, index }) => {
    const [isDragging, setIsDragging] = useState(false);
    const isCurrentTrack = currentTrack?.id === item.id && isPlayingFromQueue;
    
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);
    const opacity = useSharedValue(1);

    const panGesture = Gesture.Pan()
      .activateAfterLongPress(200) // Long press to start dragging
      .onStart(() => {
        runOnJS(setIsDragging)(true);
        scale.value = withSpring(1.1, {
          damping: 15,
          stiffness: 200
        });
        opacity.value = withSpring(0.9);
      })
      .onUpdate((event) => {
        // Allow free movement on Y-axis
        translateY.value = event.translationY;
      })
      .onEnd((event) => {
        const itemHeight = 85; // Height of each queue item
        const dragDistance = event.translationY;
        
        // Calculate how many positions to move
        const positionsToMove = Math.round(dragDistance / itemHeight);
        const newIndex = Math.max(0, Math.min(queue.length - 1, index + positionsToMove));

        if (newIndex !== index) {
          runOnJS(moveItem)(index, newIndex);
        }

        // Reset animations
        translateY.value = withSpring(0, {
          damping: 20,
          stiffness: 300
        });
        scale.value = withSpring(1, {
          damping: 15,
          stiffness: 200
        });
        opacity.value = withSpring(1);
        runOnJS(setIsDragging)(false);
      })
      .onFinalize(() => {
        // Ensure cleanup even if gesture is cancelled
        translateY.value = withSpring(0);
        scale.value = withSpring(1);
        opacity.value = withSpring(1);
        runOnJS(setIsDragging)(false);
      });

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [
          { translateY: translateY.value },
          { scale: scale.value }
        ],
        opacity: opacity.value,
        zIndex: isDragging ? 1000 : 1,
        elevation: isDragging ? 10 : 0, // Android shadow
      };
    });

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.queueItem,
            isCurrentTrack ? styles.currentTrackItem : {},
            isDragging ? styles.draggingItem : {},
            animatedStyle
          ]}
        >
          <View style={styles.dragHandle}>
            <MaterialIcons 
              name="drag-handle" 
              size={22} 
              color={isDragging ? "#FFFFFF" : "rgba(255,255,255,0.6)"} 
            />
          </View>
          
          <TouchableOpacity
            onPress={() => !isDragging && handlePlayFromQueue(item, index)}
            style={styles.trackInfo}
            disabled={isDragging}
            activeOpacity={isDragging ? 1 : 0.7}
          >
            <Text style={styles.trackTitle} numberOfLines={1}>
              {item.filename.replace(/\.[^/.]+$/, '')}
            </Text>
            <Text style={styles.queuePosition}>
              {index + 1} of {queue.length}
            </Text>
          </TouchableOpacity>

          {isCurrentTrack && (
            <View style={styles.nowPlayingIndicator}>
              <MaterialIcons name="equalizer" size={20} color="#4CAF50" />
            </View>
          )}

          <TouchableOpacity
            onPress={() => !isDragging && handleRemoveFromQueue(item)}
            style={styles.removeButton}
            disabled={isDragging}
            activeOpacity={isDragging ? 1 : 0.7}
          >
            <MaterialIcons name="close" size={20} color="#FF4444" />
          </TouchableOpacity>
        </Animated.View>
      </GestureDetector>
    );
  };

  const renderQueueItem = ({ item, index }) => {
    return <DraggableQueueItem item={item} index={index} />;
  };

  const renderEmptyQueue = () => (
    <View style={styles.emptyContainer}>
      <MaterialIcons name="queue-music" size={80} color="rgba(255,255,255,0.3)" />
      <Text style={styles.emptyTitle}>Queue is Empty</Text>
      <Text style={styles.emptySubtitle}>
        Add songs to your queue from the playlist to see them here
      </Text>
      <TouchableOpacity 
        onPress={() => router.push("/playlist")} 
        style={styles.goToPlaylistButton}
      >
        <Text style={styles.goToPlaylistText}>Go to Playlist</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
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
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>Queue</Text>
              <Text style={styles.headerSubtitle}>
                {queue.length} {queue.length === 1 ? 'song' : 'songs'}
              </Text>
            </View>
            {queue.length > 0 && (
              <TouchableOpacity onPress={handleClearQueue} style={styles.clearButton}>
                <AntDesign name="delete" size={20} color="#FF4444" />
              </TouchableOpacity>
            )}
          </View>
          {queue.length === 0 ? (
            renderEmptyQueue()
          ) : (
            <FlatList
              data={queue}
              keyExtractor={(item, index) => `${item.id}-${index}`}
              renderItem={renderQueueItem}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              scrollEnabled={draggedIndex === -1} // Disable scrolling while dragging
              ListHeaderComponent={
                isPlayingFromQueue ? (
                  <View style={styles.playingFromQueueHeader}>
                    <MaterialIcons name="play-circle-filled" size={16} color="#4CAF50" />
                    <Text style={styles.playingFromQueueText}>Playing from Queue</Text>
                  </View>
                ) : null
              }
              ListFooterComponent={
                <View style={styles.footer}>
                  <Text style={styles.footerText}>
                    Drag songs to reorder • Tap to play
                  </Text>
                </View>
              }
            />
          )}
        </View>
      </ImageBackground>
    </GestureHandlerRootView>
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
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  clearButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 67, 54, 0.2)',
  },
  playingFromQueueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginBottom: 10,
  },
  playingFromQueueText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(189, 189, 189, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  currentTrackItem: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    borderColor: 'rgba(76, 175, 80, 0.4)',
  },
  draggingItem: {
    backgroundColor: 'rgba(189, 189, 189, 0.3)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  dragHandle: {
    padding: 5,
    marginRight: 10,
  },
  trackInfo: {
    flex: 1,
    paddingRight: 10,
  },
  trackTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  queuePosition: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
  },
  nowPlayingIndicator: {
    marginRight: 10,
  },
  removeButton: {
    padding: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(244, 67, 54, 0.2)',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  goToPlaylistButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  goToPlaylistText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    paddingVertical: 10,
    paddingBottom: 100,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
    textAlign: 'center',
  },
});