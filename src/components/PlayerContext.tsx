// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getCurrentSong, type CurrentSong } from '../services/songService';

const PlayerContext = createContext(null);

export const LIVE_STREAM_ITEM = {
  kind: 'live',
  title: 'LCR Live',
  subtitle: 'Live Broadcast',
  audioUrl: 'https://ice.lsu.co.uk/lcrhigh',
};

export function PlayerProvider({ children }) {
  const [item, setItem] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState('');
  const [liveSong, setLiveSong] = useState<CurrentSong | null>(null);
  const [liveSongError, setLiveSongError] = useState('');
  const audioRef = useRef(null);
  const itemRef = useRef(null);
  const pauseFromSelectionRef = useRef(false);

  const handlePlaybackError = (error) => {
    console.error('Unable to play episode audio', error);
    setIsPlaying(false);
    setPlaybackError('Unable to play this episode.');
  };

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const updateCurrentTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    const handlePlay = () => {
      if (!itemRef.current?.audioUrl) {
        return;
      }

      setIsPlaying(true);
      setPlaybackError('');
    };
    const handlePause = () => {
      if (pauseFromSelectionRef.current) {
        pauseFromSelectionRef.current = false;
        return;
      }

      if (itemRef.current?.audioUrl) {
        setIsPlaying(false);
      }
    };
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    const handleError = () => {
      if (!audio.src || !itemRef.current?.audioUrl) {
        return;
      }

      handlePlaybackError(audio.error || new Error('Audio source failed to load'));
    };

    audio.addEventListener('timeupdate', updateCurrentTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('durationchange', updateDuration);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', updateCurrentTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('durationchange', updateDuration);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    let isActive = true;
    let refreshTimeout: number | undefined;
    const refreshLiveSong = async () => {
      try {
        const song = await getCurrentSong();
        if (isActive) {
          setLiveSong(song);
          setLiveSongError('');
        }
      } catch (error) {
        console.error('Unable to load the current live song', error);
        if (isActive) {
          setLiveSongError('Live track data is unavailable.');
        }
      } finally {
        if (isActive) {
          refreshTimeout = window.setTimeout(refreshLiveSong, 30000);
        }
      }
    };

    void refreshLiveSong();
    return () => {
      isActive = false;
      if (refreshTimeout !== undefined) {
        window.clearTimeout(refreshTimeout);
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      item,
      isPlaying,
      playbackError,
      liveSong,
      liveSongError,
      selectItem: (selectedItem, shouldPlay = false) => {
        const audio = audioRef.current;
        if (audio && !audio.paused) {
          pauseFromSelectionRef.current = true;
          audio.pause();
        }
        itemRef.current = selectedItem;
        setItem(selectedItem);
        setIsPlaying(shouldPlay);
        setCurrentTime(0);
        setDuration(0);
        setPlaybackError('');

        if (audio && selectedItem?.audioUrl) {
          audio.src = selectedItem.audioUrl;
          audio.currentTime = 0;
          audio.load();
          if (shouldPlay) {
            audio.play().catch(handlePlaybackError);
          }
        }
      },
      togglePlaying: () => {
        const audio = audioRef.current;
        if (item?.audioUrl && audio) {
          if (audio.paused || audio.ended) {
            if (audio.ended) {
              audio.currentTime = 0;
            }
            audio.play().catch(handlePlaybackError);
          } else {
            audio.pause();
          }
          return;
        }

        setIsPlaying((playing) => !playing);
      },
      currentTime,
      duration,
      seek: (time) => {
        const audio = audioRef.current;
        const maxTime = audio && Number.isFinite(audio.duration) ? audio.duration : duration;
        const targetTime = Math.min(Math.max(time, 0), maxTime);
        if (item?.audioUrl && audio && Number.isFinite(audio.duration)) {
          audio.currentTime = targetTime;
        }
        setCurrentTime(targetTime);
      },
    }),
    [item, isPlaying, currentTime, duration, playbackError, liveSong, liveSongError],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const player = useContext(PlayerContext);

  if (!player) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }

  return player;
}
