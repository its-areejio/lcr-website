// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { getRecentTracks, type RecentTrack } from '../services/songService';

export default function JustPlayed() {
  const [recentTracks, setRecentTracks] = useState<RecentTrack[]>([]);
  const [recentTracksError, setRecentTracksError] = useState('');

  useEffect(() => {
    let isMounted = true;

    getRecentTracks()
      .then((tracks) => {
        if (isMounted) {
          setRecentTracks(tracks);
          setRecentTracksError('');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load recently played tracks', error);
        if (isMounted) {
          setRecentTracksError('Recently played tracks are unavailable.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="w-full min-w-0">
      <h2 className="mb-4 text-left text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Just Played</h2>
      <div className="space-y-4">
        {recentTracks.map((track, index) => (
          <div key={`${track.title}-${index}`} className="w-full rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]">
            <p className="block w-full text-left text-lg font-semibold">{track.title}</p>
            {track.artist && <p className="text-sm text-[#6b7280]">{track.artist}</p>}
          </div>
        ))}
        {recentTracksError && <p className="text-sm text-[#6b7280]" role="status">{recentTracksError}</p>}
      </div>
    </div>
  );
}
