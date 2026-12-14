// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import { usePlayer } from '../components/PlayerContext';
import { getCurrentSong, type CurrentSong } from '../services/songService';

const tracks = ['Title', 'Title', 'Title'];

export default function ListenLiveSustain() {
  const { item, isPlaying, selectItem, togglePlaying } = usePlayer();
  const [currentSong, setCurrentSong] = useState<CurrentSong | null>(null);
  const [songError, setSongError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCurrentSong = () => {
      getCurrentSong()
        .then((song) => {
          if (isMounted) {
            setCurrentSong(song);
            setSongError('');
          }
        })
        .catch((error: unknown) => {
          console.error('Unable to load the current song', error);
          if (isMounted) {
            setSongError('Live track data is unavailable; showing placeholder data.');
          }
        });
    };

    loadCurrentSong();
    const refreshInterval = window.setInterval(loadCurrentSong, 30000);

    return () => {
      isMounted = false;
      window.clearInterval(refreshInterval);
    };
  }, []);

  const liveTrack = {
    kind: 'live',
    title: currentSong?.title || 'Cemetery Drive',
    subtitle: currentSong?.artist || 'My Chemical Romance',
  };
  const isLivePlaying = item?.kind === 'live' && isPlaying;

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="listen" />
      <section className="bg-[#e5e7eb] px-5 py-8 md:h-[170px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Now Playing</h1>
      </section>
      <section className="grid gap-10 px-5 py-8 md:grid-cols-[560px_406px] md:justify-center md:justify-items-center md:gap-16 md:pt-[116px]">
        <div className="w-full min-w-0">
          <h2 className="mb-4 text-left text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Just Played</h2>
          <div className="space-y-4">
            {tracks.map((track, index) => (
              <div key={`${track}-${index}`} className="w-full rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]">
                <p className="block w-full text-left text-lg font-semibold">{track}</p>
                <p className="text-sm text-[#6b7280]">Artist</p>
              </div>
            ))}
          </div>
          <h2 className="mb-4 mt-12 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Next Up</h2>
          <div className="space-y-4">
            {tracks.map((track, index) => (
              <div key={`next-${track}-${index}`} className="w-full rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]">
                <p className="block w-full text-left text-lg font-semibold">{track}</p>
                <p className="text-sm text-[#6b7280]">Artist</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Currently Playing</h2>
          <article className="rounded-[18px] border border-[#e5e7eb] bg-white p-6">
            <img src={currentSong?.coverUrl || '/assets/cemetery-drive.png'} alt="" className="mx-auto h-[309px] w-[309px] object-cover" />
            <div className="mt-5 text-left">
              <h3 className="text-xl font-semibold">{currentSong?.title || 'Cemetery Drive'}</h3>
              <p className="text-[#6b7280]">{currentSong?.artist || 'My Chemical Romance'}</p>
            </div>
            <div className="mt-6 h-1 rounded bg-[#e5e7eb]"><div className="h-1 w-2/3 rounded bg-[#1e9bf0]" /></div>
            <div className="mt-1 flex justify-between text-xs text-[#6b7280]"><span>1:45</span><span>3:22</span></div>
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                aria-label={isLivePlaying ? 'Pause current track' : 'Play current track'}
                aria-pressed={isLivePlaying}
                onClick={() => {
                  if (item?.kind === 'live') {
                    togglePlaying();
                  } else {
                    selectItem(liveTrack, true);
                  }
                }}
                className="flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[rgba(30,155,240,0.25)] bg-[rgba(30,155,240,0.09)] transition-colors hover:bg-[rgba(30,155,240,0.16)]"
              >
                {isLivePlaying ? (
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="h-6 w-1 rounded-full bg-[#1e9bf0]" />
                    <span className="h-6 w-1 rounded-full bg-[#1e9bf0]" />
                  </span>
                ) : (
                  <img src="/assets/play.svg" alt="" className="h-6 w-6" />
                )}
              </button>
            </div>
          </article>
          {songError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{songError}</p>}
        </div>
      </section>
    </main>
  );
}
