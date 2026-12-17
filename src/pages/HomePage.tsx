// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import LiveNow from '../components/LiveNow';
import { getRecentEpisodes, type RecentEpisode } from '../services/episodeService';
import {
  getShowImage,
  getShowPagePath,
  getTodayShows,
  type ScheduledShow,
} from '../services/showService';

export default function HomePage() {
  const [recentEpisodes, setRecentEpisodes] = useState<RecentEpisode[]>([]);
  const [episodeError, setEpisodeError] = useState('');
  const [todaysShows, setTodaysShows] = useState<ScheduledShow[]>([]);
  const [showsError, setShowsError] = useState('');
  const [showsLoading, setShowsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getTodayShows()
      .then((shows) => {
        if (isMounted) {
          setTodaysShows(shows);
          setShowsError('');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load today’s shows', error);
        if (isMounted) {
          setShowsError('Today’s shows are unavailable.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setShowsLoading(false);
        }
      });

    return () => {
      isMounted = false;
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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1.3fr_1fr]">
          <div className="space-y-5">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Live Right Now</h2>
            <LiveNow showWhenLive imageSrc="/assets/player-photo.jpeg" />
          </div>
          <div className="space-y-4">
            <h2 className="text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Today's Shows</h2>
            <div className="max-h-[560px] space-y-4 overflow-y-auto pr-2">
              {todaysShows.length > 0 ? (
                todaysShows.map((show) => (
                  <a key={show.slug} href={getShowPagePath(show)} className="block transition-opacity hover:opacity-80">
                    <img src={getShowImage(show)} alt="" className="aspect-video w-full rounded-xl object-cover" />
                    <div><h2 className="font-bold">{show.title}</h2><p className="text-sm text-[#6b7280]">{show.startTime}<br />{show.description}</p></div>
                  </a>
                ))
              ) : showsError ? (
                <p className="text-sm text-[#6b7280]" role="status">{showsError}</p>
              ) : showsLoading ? (
                <p className="text-sm text-[#6b7280]">Loading today’s shows...</p>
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
                    {new Date(episode.publishTime).toLocaleDateString('en-US', {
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
