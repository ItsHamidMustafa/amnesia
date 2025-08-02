import { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AudioContext } from '../context/AudioContext';

const SLIDER_WIDTH = 250;
const SLIDER_HEIGHT = 40;

const formatTime = (ms) => {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const TrackProgress = () => {
  const { position, duration, soundRef } = useContext(AudioContext);
  const [dragging, setDragging] = useState(false);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!dragging && duration > 0) {
      progress.value = withTiming(position / duration, { duration: 300 });
    }
  }, [position, duration, dragging]);

  const handleSeek = (value) => {
    if (soundRef.current) {
      soundRef.current.setPositionAsync(value);
    }
  };

  const tapGesture = Gesture.Pan()
    .onBegin(() => runOnJS(setDragging)(true))
    .onChange((event) => {
      const x = Math.max(0, Math.min(event.x, SLIDER_WIDTH));
      progress.value = x / SLIDER_WIDTH;
    })
    .onEnd(() => {
      const seekTo = progress.value * duration;
      runOnJS(handleSeek)(seekTo);
      runOnJS(setDragging)(false);
    });

  const fillStyle = useAnimatedStyle(() => ({
    width: progress.value * SLIDER_WIDTH,
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <GestureDetector gesture={tapGesture}>
        <Animated.View style={styles.sliderTrack}>
          <Animated.View style={[styles.sliderFill, fillStyle]} />
        </Animated.View>
      </GestureDetector>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>
          {formatTime(position)}
        </Text>
        <Text style={styles.timeText}>
          {formatTime(duration)}
        </Text>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    // backgroundColor: 'red'
  },
  sliderTrack: {
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
    backgroundColor: 'rgba(189, 189, 189, 0.15)',
    borderRadius: SLIDER_HEIGHT / 2,
    overflow: 'hidden',
    justifyContent: 'center',
  },
sliderFill: {
  position: 'absolute',
  height: '100%',
  backgroundColor: '#fff',
  borderRadius: SLIDER_HEIGHT / 2,
}, 

  timeContainer: {
    width: 230,
    justifyContent: 'space-between',
    flexDirection: 'row'
  },
  timeText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 14,
  },
});

export default TrackProgress;
