// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { Link } from 'react-router-dom';
import LiveStreamButton from './LiveStreamButton';
import { usePlayer } from './PlayerContext';

export default function LiveNow() {
  const { liveSong: currentSong, liveSongError: songError } = usePlayer();

  const coverUrl = currentSong?.coverUrl?.trim();
  const artist = currentSong?.artist?.trim();

  return (
    <>
      <div className="w-full rounded-[18px] border border-[#e5e7eb] bg-white p-5 transition-shadow hover:shadow-md">
        <Link to="/listen-live" className="block">
          <img
            src={coverUrl || '/assets/lcr-logo.png'}
            alt={coverUrl ? `${currentSong?.title || 'Current song'} cover` : 'LCR logo'}
            className={`h-[335px] w-full rounded-[18px] ${coverUrl ? 'object-cover' : 'object-contain'}`}
          />
          <div className="mt-5">
            <h2 className="text-[19px] font-bold">{currentSong?.title || 'Loading...'}</h2>
            {artist && <p className="text-[15px] text-[#6b7280]">{artist}</p>}
          </div>
        </Link>
        <LiveStreamButton className="mx-auto mt-5" />
      </div>
      {songError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{songError}</p>}
    </>
  );
}
