import { Audio } from "expo-av";
import { createContext, useEffect, useRef, useState } from "react";

export const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [musicFiles, setMusicFiles] = useState([]);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [queue, setQueue] = useState([]);
  const [originalPlaylist, setOriginalPlaylist] = useState([]);
  const [isPlayingFromQueue, setIsPlayingFromQueue] = useState(false);
  
  const soundRef = useRef(null);
  const repeatRef = useRef(repeat);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  const addToQueue = (track) => {
    setQueue(prevQueue => {
      // Check if track is already in queue
      const isAlreadyInQueue = prevQueue.some(item => item.id === track.id);
      if (isAlreadyInQueue) {
        return prevQueue;
      }
      return [...prevQueue, track];
    });
  };

  const removeFromQueue = (trackId) => {
    setQueue(prevQueue => prevQueue.filter(track => track.id !== trackId));
  };

  const clearQueue = () => {
    setQueue([]);
    setIsPlayingFromQueue(false);
  };

  const reorderQueue = (fromIndex, toIndex) => {
    setQueue(prevQueue => {
      const newQueue = [...prevQueue];
      const [movedItem] = newQueue.splice(fromIndex, 1);
      newQueue.splice(toIndex, 0, movedItem);
      return newQueue;
    });
  };

  const playFromQueue = async (track, queueIndex) => {
    const trackIndex = musicFiles.findIndex(file => file.id === track.id);
    if (trackIndex !== -1) {
      setIsPlayingFromQueue(true);
      await playAudio(track.uri, trackIndex, true);
    }
  };

  const playAudio = async (uri, index, fromQueue = false) => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current.setOnPlaybackStatusUpdate(null);
        soundRef.current = null;
      }

      // If not playing from queue and no queue exists, set up the entire playlist as queue
      if (!fromQueue && queue.length === 0 && !isPlayingFromQueue) {
        setQueue([...musicFiles]);
        setOriginalPlaylist([...musicFiles]);
      }

      const { sound, status } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: true },
        (newStatus) => {
          if (
            soundRef.current === sound &&
            newStatus.isLoaded &&
            newStatus.didJustFinish
          ) {
            if (repeatRef.current) {
              sound.replayAsync();
            } else {
              playNextTrack();
            }
          }
          if (newStatus.isLoaded && !newStatus.didJustFinish) {
            setPosition(newStatus.positionMillis);
            setDuration(newStatus.durationMillis);
          }
        }
      );

      soundRef.current = sound;
      setCurrentTrack(musicFiles[index]);
      setCurrentTrackIndex(index);
      setIsPlaying(true);

      if (fromQueue) {
        setIsPlayingFromQueue(true);
      }
    } catch (error) {
      console.log("playAudio error:", error);
    }
  };

  const playNextTrack = async () => {
    if (isPlayingFromQueue && queue.length > 0) {
      // Find current track in queue
      const currentQueueIndex = queue.findIndex(track => track.id === currentTrack?.id);
      if (currentQueueIndex !== -1 && currentQueueIndex < queue.length - 1) {
        // Play next track from queue
        const nextTrack = queue[currentQueueIndex + 1];
        await playFromQueue(nextTrack, currentQueueIndex + 1);
        return;
      } else {
        // End of queue reached
        setIsPlayingFromQueue(false);
        if (soundRef.current) {
          await soundRef.current.pauseAsync();
          setIsPlaying(false);
        }
        return;
      }
    }

    // Regular playlist navigation
    if (!musicFiles.length || currentTrackIndex === null) return;
    const nextIndex = (currentTrackIndex + 1) % musicFiles.length;
    await playAudio(musicFiles[nextIndex].uri, nextIndex);
  };

  const playPreviousTrack = async () => {
    if (isPlayingFromQueue && queue.length > 0) {
      // Find current track in queue
      const currentQueueIndex = queue.findIndex(track => track.id === currentTrack?.id);
      if (currentQueueIndex > 0) {
        // Play previous track from queue
        const prevTrack = queue[currentQueueIndex - 1];
        await playFromQueue(prevTrack, currentQueueIndex - 1);
        return;
      }
    }

    // Regular playlist navigation
    if (!musicFiles.length || currentTrackIndex === null) return;
    const previousIndex = (currentTrackIndex - 1 + musicFiles.length) % musicFiles.length;
    await playAudio(musicFiles[previousIndex].uri, previousIndex);
  };

  const toggleRepeat = () => setRepeat((prev) => !prev);

  const pauseAudio = async () => {
    try {
      if (soundRef.current) {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded && status.isPlaying) {
          await soundRef.current.pauseAsync();
          setIsPlaying(false);
        }
      }
    } catch (err) {
      console.error("Pause error:", err);
    }
  };

  const resumeAudio = async () => {
    try {
      if (soundRef.current) {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded && !status.isPlaying) {
          await soundRef.current.playAsync();
          setIsPlaying(true);
        }
      }
    } catch (err) {
      console.error("Resume error:", err);
    }
  };

  const stopAudio = async () => {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
      setCurrentTrack(null);
      setIsPlaying(false);
      setIsPlayingFromQueue(false);
    }
  };

  return (
    <AudioContext.Provider value={{
      playAudio,
      pauseAudio,
      resumeAudio,
      stopAudio,
      currentTrack,
      currentTrackIndex,
      setCurrentTrackIndex,
      isPlaying,
      repeat,
      toggleRepeat,
      setMusicFiles,
      playNextTrack,
      playPreviousTrack,
      position,
      duration,
      soundRef,
      // Queue functionality
      queue,
      addToQueue,
      removeFromQueue,
      clearQueue,
      reorderQueue,
      playFromQueue,
      isPlayingFromQueue,
      originalPlaylist
    }}>
      {children}
    </AudioContext.Provider>
  );
};