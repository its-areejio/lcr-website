// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import LiveStreamButton from '../components/LiveStreamButton';
import { getShowImage, getShowPagePath, regularShows } from '../data/currentShows';
import { getRecentEpisodes, type RecentEpisode } from '../services/episodeService';
import { getCurrentSong, type CurrentSong } from '../services/songService';

const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'Europe/London' }).format(new Date());
const todaysShows = regularShows
  .filter((show) => show['scheduled-day'] === today)
  .sort((first, second) => (first['scheduled-time'] || '').localeCompare(second['scheduled-time'] || ''));

export default function HomePage() {
  const [currentSong, setCurrentSong] = useState<CurrentSong | null>(null);
  const [songError, setSongError] = useState('');
  const [recentEpisodes, setRecentEpisodes] = useState<RecentEpisode[]>([]);
  const [episodeError, setEpisodeError] = useState('');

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

  useEffect(() => {
    let isMounted = true;

    getRecentEpisodes()
      .then((episodes) => {
        if (isMounted) {
          setRecentEpisodes(episodes);
          setEpisodeError('');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load recent episodes', error);
        if (isMounted) {
          setEpisodeError('Recent episodes are unavailable.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const coverUrl = currentSong?.coverUrl?.trim();
  const artist = currentSong?.artist?.trim();

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="home" />
      <section>
        <img
          src="/assets/banner.svg"
          alt="Banner"
          className="block h-auto w-full"
        />
      </section>
      <section className="px-6 py-8 md:px-12">
        <div className="grid gap-8 md:grid-cols-[390px_325px_1fr]">
          <div className="space-y-5">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Live Right Now</h2>
            <div className="rounded-[18px] border border-[#e5e7eb] bg-white p-5 transition-shadow hover:shadow-md">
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
            {songError && <p className="text-sm text-[#6b7280]" role="status">{songError}</p>}
          </div>
          <div className="space-y-4">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Today's Shows</h2>
            <div className="max-h-[560px] space-y-4 overflow-y-auto pr-2">
              {todaysShows.length > 0 ? (
                todaysShows.map((show) => (
                  <a key={show.slug} href={getShowPagePath(show)} className="block transition-opacity hover:opacity-80">
                    <img src={getShowImage(show)} alt="" className="h-[218px] w-full rounded-xl object-cover" />
                    <div><h2 className="font-bold">{show.title}</h2><p className="text-sm text-[#6b7280]">{show['scheduled-time']}<br />{show.description}</p></div>
                  </a>
                ))
              ) : (
                <p className="text-sm text-[#6b7280]">No shows scheduled today.</p>
              )}
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Relive the Magic</h2>
            {recentEpisodes.map((episode) => {
              const content = (
                <>
                  <h2 className="font-bold">{episode.title}</h2>
                  <p className="text-sm text-[#6b7280]">
                    Episode {episode.number} · {new Date(episode.publishTime).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </p>
                </>
              );
              const className = "block rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]";

              return episode.showSlug ? (
                <a key={episode.id} href={`/shows/${episode.showSlug}`} className={`${className} transition-shadow hover:shadow-md`}>
                  {content}
                </a>
              ) : (
                <article key={episode.id} className={className}>
                  {content}
                </article>
              );
            })}
            {episodeError && <p className="text-sm text-[#6b7280]" role="status">{episodeError}</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
