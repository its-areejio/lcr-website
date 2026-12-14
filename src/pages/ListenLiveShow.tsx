// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import { usePlayer } from '../components/PlayerContext';
import { getRecentTracks, type RecentTrack } from '../services/songService';

export default function ListenLiveShow() {
  const { item, isPlaying, selectItem, togglePlaying } = usePlayer();
  const [recentTrack, setRecentTrack] = useState<RecentTrack | null>(null);
  const [recentTrackError, setRecentTrackError] = useState('');
  const liveItem = {
    kind: 'live',
    title: 'On Track',
    subtitle: 'Listen Live',
  };
  const isLivePlaying = item?.kind === 'live' && item.title === liveItem.title && isPlaying;

  useEffect(() => {
    let isMounted = true;

    getRecentTracks()
      .then((tracks) => {
        if (isMounted) {
          setRecentTrack(tracks[0] || null);
          setRecentTrackError('');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load recently played tracks', error);
        if (isMounted) {
          setRecentTrackError('Recently played track information is unavailable.');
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
        <article>
          <img src="/assets/on-track.png" alt="" className="h-auto w-full rounded-[10px] object-cover" />
          <h2 className="mt-5 text-[25px] font-semibold">On Track</h2>
          <p className="mt-1 text-[20px] leading-[18px] text-[#6b7280]">
            19:00<br />
            Join Sarah Bourne every Monday evening to get On Track, with a mix of top tunes, sports chat, and the latest highlights from Loughborough and beyond!
          </p>
          <button
            type="button"
            aria-label={isLivePlaying ? 'Pause live show' : 'Play live show'}
            aria-pressed={isLivePlaying}
            onClick={() => {
              if (isLivePlaying) {
                togglePlaying();
              } else {
                selectItem(liveItem, true);
              }
            }}
            className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(30,155,240,0.25)] bg-[rgba(30,155,240,0.09)] transition-colors hover:bg-[rgba(30,155,240,0.16)]"
          >
            {isLivePlaying ? (
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-5 w-1 rounded-full bg-[#1e9bf0]" />
                <span className="h-5 w-1 rounded-full bg-[#1e9bf0]" />
              </span>
            ) : (
              <img src="/assets/play.svg" alt="" className="h-6 w-6" />
            )}
          </button>
        </article>
        <div>
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Just Played</h2>
          <article className="rounded-[18px] border border-[#e5e7eb] bg-white p-6">
            <img src="/assets/lcr-logo.png" alt="" className="mx-auto h-[309px] w-[309px] object-contain" />
            <div className="mt-5">
              <h3 className="text-xl font-semibold">{recentTrack?.title || 'No recent track available'}</h3>
              {recentTrack?.artist && <p className="text-[#6b7280]">{recentTrack.artist}</p>}
              {recentTrackError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{recentTrackError}</p>}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
