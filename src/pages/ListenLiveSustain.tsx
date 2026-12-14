// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import LiveStreamButton from '../components/LiveStreamButton';
import { getCurrentSong, type CurrentSong } from '../services/songService';

const tracks = ['Title', 'Title', 'Title'];

export default function ListenLiveSustain() {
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

  const coverUrl = currentSong?.coverUrl?.trim();
  const artist = currentSong?.artist?.trim();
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
            {tracks.map((track, index) => (
              <div key={`${track}-${index}`} className="w-full rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]">
                <p className="block w-full text-left text-lg font-semibold">{track}</p>
                <p className="text-sm text-[#6b7280]">Artist</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Currently Playing</h2>
          <article className="rounded-[18px] border border-[#e5e7eb] bg-white p-6">
            <img
              src={coverUrl || '/assets/lcr-logo.png'}
              alt={coverUrl ? `${currentSong?.title || 'Current song'} cover` : 'LCR logo'}
              className={`mx-auto h-[309px] w-[309px] ${coverUrl ? 'object-cover' : 'object-contain'}`}
            />
            <div className="mt-5 text-left">
              <h3 className="text-xl font-semibold">{currentSong?.title || 'Cemetery Drive'}</h3>
              {artist && <p className="text-[#6b7280]">{artist}</p>}
            </div>
            <LiveStreamButton className="mx-auto mt-4" />
          </article>
          {songError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{songError}</p>}
        </div>
      </section>
    </main>
  );
}
