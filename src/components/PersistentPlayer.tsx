// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useState } from 'react';
import { usePlayer } from './PlayerContext';

function PauseIcon() {
  return (
    <span className="flex gap-1" aria-hidden="true">
      <span className="h-4 w-1 rounded-full bg-[#1e9bf0]" />
      <span className="h-4 w-1 rounded-full bg-[#1e9bf0]" />
    </span>
  );
}

function formatTime(seconds) {
  const totalSeconds = Number.isFinite(seconds) ? Math.max(Math.floor(seconds), 0) : 0;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;
  const formattedMinutes = hours ? minutes.toString().padStart(2, '0') : minutes;
  const formattedSeconds = remainingSeconds.toString().padStart(2, '0');
  return hours
    ? `${hours}:${formattedMinutes}:${formattedSeconds}`
    : `${formattedMinutes}:${formattedSeconds}`;
}

export default function PersistentPlayer() {
  const { item, isPlaying, liveSong, togglePlaying, currentTime, duration, playbackError, seek } = usePlayer();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!item) {
    return null;
  }

  const isLive = item.kind === 'live';
  const isListeningLive = isLive && isPlaying;
  const itemLabel = isListeningLive ? 'Listening Live' : 'You\'re listening to';
  const itemTitle = isLive ? liveSong?.title || item.title : item.showName;
  const episodeLabel = isLive ? liveSong?.artist || item.subtitle : `Episode ${item.number}`;
  const canExpand = !isLive;
  const progressPercentage = duration ? Math.min((currentTime / duration) * 100, 100) : 0;

  return (
    <aside className={`fixed bottom-4 right-4 z-50 w-[min(360px,calc(100vw-2rem))] rounded-[15px] border border-[#dbe2ea] bg-white p-3 shadow-[0_8px_30px_rgba(17,24,39,0.18)] ${isExpanded ? 'max-h-[calc(100vh-2rem)] overflow-y-auto' : ''}`}>
      {isExpanded && item.image ? (
        <img src={item.image} alt="" className="mb-3 h-40 w-full rounded-[10px] object-cover" />
      ) : null}
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">{itemLabel}</p>
          <p className="truncate text-[15px] font-semibold">{itemTitle}</p>
          {episodeLabel && <p className="truncate text-[13px] text-[#6b7280]">{episodeLabel}</p>}
        </div>
        {canExpand ? (
          <button
            type="button"
            aria-label={isExpanded ? 'Close player details' : 'Open player details'}
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((expanded) => !expanded)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg text-[#6b7280] hover:bg-[#f3f4f6]"
          >
            {isExpanded ? '−' : '+'}
          </button>
        ) : null}
        <button
          type="button"
          aria-label={isPlaying ? `Pause ${itemLabel.toLowerCase()}` : `Play ${itemLabel.toLowerCase()}`}
          aria-pressed={isPlaying}
          onClick={togglePlaying}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(30,155,240,0.25)] bg-[rgba(30,155,240,0.09)] transition-colors hover:bg-[rgba(30,155,240,0.16)]"
        >
          {isPlaying ? <PauseIcon /> : <img src="/assets/play.svg" alt="" className="h-5 w-5" />}
        </button>
      </div>
      {isExpanded && canExpand ? (
        <div className="mt-3">
          <p className="text-[13px] leading-5 text-[#6b7280]">{item.description || 'Recorded episode'}</p>
          <input
            type="range"
            min="0"
            max={duration}
            step="1"
            value={Math.min(currentTime, duration)}
            disabled={!duration}
            aria-label="Seek through episode"
            onChange={(event) => seek(Number(event.target.value))}
            style={{
              background: `linear-gradient(to right, #1e9bf0 ${progressPercentage}%, #d1d5db ${progressPercentage}%)`,
            }}
            className="mt-3 h-1 w-full appearance-none rounded-full accent-[#1e9bf0]"
          />
          <div className="flex justify-between text-[11px] text-[#6b7280]">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      ) : null}
      {playbackError && <p className="mt-2 text-xs text-[#b91c1c]" role="alert">{playbackError}</p>}
    </aside>
  );
}
