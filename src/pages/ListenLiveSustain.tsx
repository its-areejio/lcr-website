// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import LiveNow from '../components/LiveNow';
import { getRecentTracks, type RecentTrack } from '../services/songService';

export default function ListenLiveSustain() {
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
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="listen" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[170px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Now Playing</h1>
      </section>
      <section className="grid gap-10 px-5 py-8 md:grid-cols-[560px_406px] md:justify-center md:justify-items-center md:gap-16 md:pt-[116px]">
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
        <div>
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Currently Playing</h2>
          <LiveNow />
        </div>
      </section>
    </main>
  );
}
