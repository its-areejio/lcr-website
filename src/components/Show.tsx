// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import { usePlayer } from './PlayerContext';
import { getShowEpisodes, type ShowEpisode } from '../services/episodeService';
import { getShowBySlug, getShowImage, type ShowDetails } from '../services/showService';

export default function Show() {
  const { slug } = useParams();
  const { item: episodeToPlay, isPlaying, selectItem, togglePlaying } = usePlayer();
  const [show, setShow] = useState<ShowDetails | null>(null);
  const [showLoading, setShowLoading] = useState(true);
  const [showError, setShowError] = useState('');
  const [pastEpisodes, setPastEpisodes] = useState<ShowEpisode[] | null>(null);
  const [episodesError, setEpisodesError] = useState('');
  const pageTitle = show?.title || slug;
  const pageDescription = show?.description?.trim();

  useEffect(() => {
    if (!slug) {
      setShow(null);
      setShowLoading(false);
      setShowError('Show information is unavailable.');
      return;
    }

    let isMounted = true;
    setShow(null);
    setShowLoading(true);
    setShowError('');

    getShowBySlug(slug)
      .then((showDetails) => {
        if (isMounted) {
          setShow(showDetails);
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load show information', error);
        if (isMounted) {
          setShowError('Show information is unavailable.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setShowLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!show) {
      return;
    }

    let isMounted = true;
    setPastEpisodes(null);
    setEpisodesError('');

    getShowEpisodes(show.slug)
      .then((episodes) => {
        if (isMounted) {
          setPastEpisodes(episodes);
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load episodes for this show', error);
        if (isMounted) {
          setPastEpisodes([]);
          setEpisodesError('Episodes for this show are unavailable.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, [show?.slug]);

  if (!show) {
    if (showLoading) {
      return (
        <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
          <SiteHeader active="shows" />
          <p className="px-5 py-8 text-sm text-[#6b7280]">Loading show...</p>
        </main>
      );
    }

    return (
      <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
        <SiteHeader active="shows" />
        <p className="px-5 py-8 text-sm text-[#6b7280]" role="status">{showError}</p>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen bg-[#f3f4f6] text-[#111827]"
      data-episode-to-play={episodeToPlay ? `Episode ${episodeToPlay.number}` : ''}
    >
      <SiteHeader active="shows" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[236px] md:px-11 md:py-[42px]">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold leading-10 md:mt-[19px] md:text-[32px]">
          {pageTitle}
        </h1>
        {pageDescription && (
          <p className="mt-3 w-full max-w-[760px] text-[16px] leading-[22px] text-[#6b7280] md:mt-[7px] md:text-[20px] md:leading-[24px]">
            {pageDescription}
          </p>
        )}
      </section>
      <section className="mx-auto grid w-full grid-cols-1 gap-10 px-5 py-8 md:px-11 lg:max-w-[1440px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12 lg:pt-[68px]">
        <div>
          <img
            src={getShowImage(show)}
            alt={pageTitle}
            className="aspect-video w-full rounded-[10px] border border-[#e5e7eb] object-cover"
          />
        </div>
        <div className="lg:pt-3">
          <h2 className="mb-[15px] text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">
            Past Episodes
          </h2>
          <div className="space-y-[15px]">
            {pastEpisodes === null && <p className="text-sm text-[#6b7280]">Loading episodes...</p>}
            {episodesError && <p className="text-sm text-[#6b7280]" role="status">{episodesError}</p>}
            {pastEpisodes?.length === 0 && !episodesError && (
              <p className="text-sm text-[#6b7280]">No episodes are available.</p>
            )}
            {pastEpisodes?.map((episode) => (
              <div
                key={episode.id}
                className={`flex min-h-[56px] items-center rounded-[15px] bg-white transition-shadow hover:shadow-md ${
                  episodeToPlay?.slug === episode.id
                    ? 'border-2 border-[#1e9bf0]'
                    : 'border border-[#e5e7eb]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    selectItem({
                      ...episode,
                      slug: episode.id,
                      showName: show.title,
                      image: getShowImage(show),
                      description: episode.description || show.description,
                    });
                  }}
                  aria-pressed={episodeToPlay?.slug === episode.id}
                  className="flex min-w-0 flex-1 items-center px-5 py-[18px] text-left"
                >
                  <div className="space-y-1">
                    <p className="text-[17px] font-semibold leading-none">Episode {episode.number}</p>
                    <p className="text-[14px] leading-none text-[#6b7280]">
                      {new Date(episode.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        timeZone: 'UTC',
                      })}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  aria-label={
                    episodeToPlay?.slug === episode.id && isPlaying
                      ? `Pause episode ${episode.number}`
                      : `Play episode ${episode.number}`
                  }
                  aria-pressed={episodeToPlay?.slug === episode.id && isPlaying}
                  onClick={() => {
                    if (episodeToPlay?.slug !== episode.id) {
                      selectItem(
                        {
                          ...episode,
                          slug: episode.id,
                          showName: show.title,
                          image: getShowImage(show),
                          description: episode.description || show.description,
                        },
                        true,
                      );
                    } else {
                      togglePlaying();
                    }
                  }}
                  className="mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(30,155,240,0.25)] bg-[rgba(30,155,240,0.09)] transition-colors hover:bg-[rgba(30,155,240,0.16)]"
                >
                  {episodeToPlay?.slug === episode.id && isPlaying ? (
                    <span className="flex gap-1" aria-hidden="true">
                      <span className="h-4 w-1 rounded-full bg-[#1e9bf0]" />
                      <span className="h-4 w-1 rounded-full bg-[#1e9bf0]" />
                    </span>
                  ) : (
                    <img src="/assets/play.svg" alt="" className="h-5 w-5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
