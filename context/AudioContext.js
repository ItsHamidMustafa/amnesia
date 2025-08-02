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

  const soundRef = useRef(null);
  const repeatRef = useRef(repeat);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

const playAudio = async (uri, index) => {
  try {
    // 🛑 Unload previous sound before doing anything
    if (soundRef.current) {
      await soundRef.current.unloadAsync();
      soundRef.current.setOnPlaybackStatusUpdate(null);
      soundRef.current = null;
    }

    const { sound, status } = await Audio.Sound.createAsync(
      { uri },
      { shouldPlay: true },
      (newStatus) => {
        // ✅ Only respond if this is the currently playing track
        if (
          soundRef.current === sound &&
          newStatus.isLoaded &&
          newStatus.didJustFinish
        ) {
          if (repeatRef.current) {
            sound.replayAsync();
          } else if (index + 1 < musicFiles.length) {
            const next = musicFiles[index + 1];
            playAudio(next.uri, index + 1);
          } else {
            sound.setPositionAsync(0);
            sound.pauseAsync();
            setIsPlaying(false);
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
  } catch (error) {
    console.log("playAudio error:", error);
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
      setIsPlaying(false);
    }
  };

  const playNextTrack = async () => {
    if (!musicFiles.length || currentTrackIndex === null) return;
    const nextIndex = (currentTrackIndex + 1) % musicFiles.length;
    await playAudio(musicFiles[nextIndex].uri, nextIndex);
  };

  const playPreviousTrack = async () => {
    if (!musicFiles.length || currentTrackIndex === null) return;
    const previousIndex = (currentTrackIndex - 1 + musicFiles.length) % musicFiles.length;
    await playAudio(musicFiles[previousIndex].uri, previousIndex);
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
      soundRef
    }}>
      {children}
    </AudioContext.Provider>
  );
};