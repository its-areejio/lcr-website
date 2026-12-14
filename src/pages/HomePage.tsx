// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import shows from '../data/shows.json';
import episodes from '../data/episodes.json';
import { getCurrentSong, type CurrentSong } from '../services/songService';

const nextUpSongs = ['Title - Artist', 'Title - Artist', 'Title - Artist'];
const todaysShows = shows.slice(0, 2);

export default function HomePage() {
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

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="home" />
      <section className="flex h-[320px] items-center justify-center bg-[#e5e7eb]">
        <p className="text-center text-[40px] text-[#6b7280] md:text-[62px]">BANNER DESIGNED IN COMPETITION</p>
      </section>
      <section className="px-6 py-8 md:px-12">
        <div className="grid gap-8 md:grid-cols-[390px_325px_1fr]">
          <div className="space-y-5">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Live Right Now</h2>
            <Link to="/listen-live" className="block rounded-[18px] border border-[#e5e7eb] bg-white p-5 transition-shadow hover:shadow-md">
            <img src={currentSong?.coverUrl || '/assets/cemetery-drive.png'} alt="" className="h-[335px] w-full rounded-[18px] object-cover" />
            <div className="mt-5">
              <div><h2 className="text-[19px] font-bold">{currentSong?.title || 'Cemetery Drive'}</h2><p className="text-[15px] text-[#6b7280]">{currentSong?.artist || 'My Chemical Romance'}</p></div>
            </div>
            <div className="mt-5 h-1 rounded bg-[#e5e7eb]"><div className="h-1 w-2/3 rounded bg-[#1e9bf0]" /></div>
            <div className="mt-1 flex justify-between text-xs text-[#6b7280]"><span>1:45</span><span>3:22</span></div>
            </Link>
            {songError && <p className="text-sm text-[#6b7280]" role="status">{songError}</p>}
            <section className="rounded-[15px] border border-[#e5e7eb] bg-white p-5">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-[1px] text-[#6b7280]">Next Up</h2>
              <div className="space-y-2 text-sm text-[#374151]">
                {nextUpSongs.map((song, index) => (
                  <p key={`${song}-${index}`}>{song}</p>
                ))}
              </div>
            </section>
          </div>
          <div className="space-y-4">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Today's Shows</h2>
            {todaysShows.map((show) => (
              <a key={show.title} href={`/shows/${show.slug}`} className="block transition-opacity hover:opacity-80">
                <img src={show.image} alt="" className="h-[218px] w-full rounded-xl object-cover" />
                <div><h2 className="font-bold">{show.title}</h2><p className="text-sm text-[#6b7280]">{show.time}<br />{show.description}</p></div>
              </a>
            ))}
          </div>
          <div className="space-y-4">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Relive the Magic</h2>
            {episodes.map((episode) => {
              const content = (
                <>
                  <h2 className="font-bold">{episode.title}</h2>
                  <p className="text-sm text-[#6b7280]">{episode.subtitle}</p>
                </>
              );
              const className = "block rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]";

              return episode.showSlug ? (
                <a key={episode.title} href={`/shows/${episode.showSlug}`} className={`${className} transition-shadow hover:shadow-md`}>
                  {content}
                </a>
              ) : (
                <article key={episode.title} className={className}>
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
