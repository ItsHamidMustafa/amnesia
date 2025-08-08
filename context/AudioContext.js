import { Audio } from "expo-av";
import { createContext, useEffect, useRef, useState } from "react";

export const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [musicFiles, setMusicFiles] = useState([]);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [queue, setQueue] = useState([]);
  const [currentQueueIndex, setCurrentQueueIndex] = useState(0);
  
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
      
      const newQueue = [...prevQueue, track];
      
      // If queue was empty and we're not currently playing, start playing the first item
      if (prevQueue.length === 0 && !currentTrack) {
        // Auto-play the first item added to queue
        setTimeout(() => {
          playFromQueue(track, 0);
        }, 100);
      }
      
      return newQueue;
    });
  };

  const removeFromQueue = (trackId) => {
    setQueue(prevQueue => {
      const newQueue = prevQueue.filter(track => track.id !== trackId);
      
      // If we removed the currently playing track
      if (currentTrack?.id === trackId) {
        // If there are more tracks in queue, play the next one
        if (newQueue.length > 0) {
          const nextIndex = Math.min(currentQueueIndex, newQueue.length - 1);
          setTimeout(() => {
            playFromQueue(newQueue[nextIndex], nextIndex);
          }, 100);
        } else {
          // Queue is empty, stop playing
          stopAudio();
        }
      } else {
        // Update current queue index if needed
        const removedIndex = prevQueue.findIndex(track => track.id === trackId);
        if (removedIndex < currentQueueIndex) {
          setCurrentQueueIndex(prev => prev - 1);
        }
      }
      
      return newQueue;
    });
  };

  const clearQueue = () => {
    setQueue([]);
    setCurrentQueueIndex(0);
    stopAudio();
  };

  const reorderQueue = (fromIndex, toIndex) => {
    setQueue(prevQueue => {
      const newQueue = [...prevQueue];
      const [movedItem] = newQueue.splice(fromIndex, 1);
      newQueue.splice(toIndex, 0, movedItem);
      
      // Update current queue index if the current track was moved
      if (currentTrack?.id === movedItem.id) {
        setCurrentQueueIndex(toIndex);
      } else if (fromIndex < currentQueueIndex && toIndex >= currentQueueIndex) {
        setCurrentQueueIndex(prev => prev - 1);
      } else if (fromIndex > currentQueueIndex && toIndex <= currentQueueIndex) {
        setCurrentQueueIndex(prev => prev + 1);
      }
      
      return newQueue;
    });
  };

  const playFromQueue = async (track, queueIndex) => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current.setOnPlaybackStatusUpdate(null);
        soundRef.current = null;
      }

      const { sound, status } = await Audio.Sound.createAsync(
        { uri: track.uri },
        { shouldPlay: true },
        (newStatus) => {
          if (
            soundRef.current === sound &&
            newStatus.isLoaded &&
            newStatus.didJustFinish
          ) {
            if (repeatRef.current) {
              // Repeat single track
              sound.replayAsync();
            } else {
              // Play next track in queue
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
      setCurrentTrack(track);
      setCurrentQueueIndex(queueIndex);
      
      // Find the track in musicFiles for compatibility
      const trackIndex = musicFiles.findIndex(file => file.id === track.id);
      setCurrentTrackIndex(trackIndex);
      setIsPlaying(true);
    } catch (error) {
      console.log("playFromQueue error:", error);
    }
  };

  // This is now only used for legacy compatibility - everything should go through queue
  const playAudio = async (uri, index, fromQueue = false) => {
    const track = musicFiles[index];
    if (!track) return;

    // If not from queue, add to queue and play
    if (!fromQueue) {
      // Clear current queue and add only this track
      setQueue([track]);
      await playFromQueue(track, 0);
    } else {
      await playFromQueue(track, index);
    }
  };

  const playNextTrack = async () => {
    if (queue.length === 0) return;

    const nextIndex = currentQueueIndex + 1;
    
    if (nextIndex < queue.length) {
      // Play next track in queue
      await playFromQueue(queue[nextIndex], nextIndex);
    } else {
      // End of queue - if repeat is off, repeat the whole queue
      if (!repeatRef.current) {
        await playFromQueue(queue[0], 0);
      } else {
        // If repeat is on, stop (single track repeat is handled in the status callback)
        if (soundRef.current) {
          await soundRef.current.pauseAsync();
          setIsPlaying(false);
        }
      }
    }
  };

  const playPreviousTrack = async () => {
    if (queue.length === 0) return;

    const prevIndex = currentQueueIndex - 1;
    
    if (prevIndex >= 0) {
      // Play previous track in queue
      await playFromQueue(queue[prevIndex], prevIndex);
    } else {
      // At beginning of queue, go to last track
      await playFromQueue(queue[queue.length - 1], queue.length - 1);
    }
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
      setCurrentTrackIndex(null);
      setCurrentQueueIndex(0);
      setIsPlaying(false);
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
      currentQueueIndex,
      isPlayingFromQueue: true // Always true now since everything goes through queue
    }}>
      {children}
    </AudioContext.Provider>
  );
};