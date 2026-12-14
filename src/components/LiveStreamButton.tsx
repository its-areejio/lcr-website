// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { LIVE_STREAM_ITEM, usePlayer } from './PlayerContext';

export default function LiveStreamButton({ className = '' }) {
  const { item, isPlaying, selectItem, togglePlaying } = usePlayer();
  const isSelected = item?.audioUrl === LIVE_STREAM_ITEM.audioUrl;
  const isStreamPlaying = isSelected && isPlaying;

  return (
    <button
      type="button"
      aria-label={isStreamPlaying ? 'Pause live broadcast' : 'Play live broadcast'}
      aria-pressed={isStreamPlaying}
      onClick={() => {
        if (isSelected) {
          togglePlaying();
        } else {
          selectItem(LIVE_STREAM_ITEM, true);
        }
      }}
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(30,155,240,0.25)] bg-[rgba(30,155,240,0.09)] transition-colors hover:bg-[rgba(30,155,240,0.16)] ${className}`}
    >
      {isStreamPlaying ? (
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-5 w-1 rounded-full bg-[#1e9bf0]" />
          <span className="h-5 w-1 rounded-full bg-[#1e9bf0]" />
        </span>
      ) : (
        <img src="/assets/play.svg" alt="" className="h-5 w-5" />
      )}
    </button>
  );
}
