// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { createContext, useContext, useMemo, useState } from 'react';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [item, setItem] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const duration = 210;

  const value = useMemo(
    () => ({
      item,
      isPlaying,
      selectItem: (selectedItem, shouldPlay = false) => {
        setItem(selectedItem);
        setIsPlaying(shouldPlay);
        setCurrentTime(0);
      },
      togglePlaying: () => setIsPlaying((playing) => !playing),
      currentTime,
      duration,
      seek: (time) => setCurrentTime(Math.min(Math.max(time, 0), duration)),
    }),
    [item, isPlaying, currentTime],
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
