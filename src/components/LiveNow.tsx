// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { Link } from 'react-router-dom';
import LiveStreamButton from './LiveStreamButton';
import { usePlayer } from './PlayerContext';
import { useLiveShow } from '../services/showService';

export default function LiveNow({ showWhenLive = false, imageSrc } = {}) {
  const { liveSong: currentSong, liveSongError: songError } = usePlayer();
  const {
    isLive,
    showName: liveShowName,
    showDetails: liveShowDetails,
    error: showError,
  } = useLiveShow(showWhenLive);

  const coverUrl = isLive
    ? liveShowDetails?.image?.trim()
    : currentSong?.coverUrl?.trim();
  const title = isLive
    ? liveShowDetails?.title || liveShowName || 'Current show details unavailable'
    : currentSong?.title || 'Loading...';
  const subtitle = isLive
    ? liveShowDetails?.description?.trim()
    : currentSong?.artist?.trim();
  const displayImage = imageSrc || coverUrl;

  return (
    <>
      <div className="w-full rounded-[18px] border border-[#e5e7eb] bg-white p-5 transition-shadow hover:shadow-md">
        <Link to="/listen-live" className="block">
          <img
            src={displayImage || '/assets/lcr-logo.png'}
            alt={imageSrc ? 'Live Right Now player' : displayImage ? `${title} image` : 'LCR logo'}
            className={`aspect-square w-full rounded-[18px] ${displayImage ? 'object-cover' : 'object-contain'}`}
          />
          <div className="mt-5">
            <h2 className="text-[19px] font-bold">{title}</h2>
            {subtitle && <p className="text-[15px] text-[#6b7280]">{subtitle}</p>}
          </div>
        </Link>
        <LiveStreamButton className="mx-auto mt-5" />
      </div>
      {showError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{showError}</p>}
      {!isLive && songError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{songError}</p>}
    </>
  );
}
