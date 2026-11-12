// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useParams } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import { usePlayer } from './PlayerContext';
import shows from '../data/shows.json';
import episodes from '../data/episodes.json';

export default function Show() {
  const { slug } = useParams();
  const { item: episodeToPlay, isPlaying, selectItem, togglePlaying } = usePlayer();
  const show = shows.find((entry) => entry.slug === slug);
  const relatedEpisode = episodes.find((episode) => episode.showSlug === slug);
  const pastEpisodes = [
    ...[...episodes].sort((first, second) => first.number - second.number),
    ...Array.from({ length: Math.max(0, 4 - episodes.length) }, (_, index) => ({
      title: 'Episode #',
      number: Math.max(...episodes.map((episode) => episode.number), 0) + index + 1,
      subtitle: 'Date',
      slug: `placeholder-${index + 1}`,
    })),
  ].slice(0, 4);

  return (
    <main
      className="min-h-screen bg-[#f3f4f6] text-[#111827]"
      data-episode-to-play={episodeToPlay ? `Episode ${episodeToPlay.number}` : ''}
    >
      <SiteHeader active="shows" />
      <section className="bg-[#e5e7eb] px-5 py-8 md:h-[236px] md:px-11 md:py-[82px]">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold leading-10 md:mt-[19px] md:text-[32px]">
          {show?.title || relatedEpisode?.title || slug}
        </h1>
        <p className="mt-3 max-w-[760px] text-[16px] leading-[22px] text-[#6b7280] md:mt-[7px] md:text-[20px] md:leading-[18px]">
          {show?.description || 'Show Description'}
        </p>
      </section>
      <section className="grid gap-10 px-5 py-8 md:grid-cols-[minmax(0,711px)_455px] md:gap-[49px] md:px-11 md:pt-[68px]">
        <div>
          {show?.image ? (
            <img
              src={show.image}
              alt={show.title}
              className="h-[240px] w-full rounded-[10px] border border-[#e5e7eb] object-cover md:h-[392px]"
            />
          ) : (
            <div className="h-[240px] w-full rounded-[10px] border border-[#e5e7eb] bg-[#f3f4f6] md:h-[392px]" />
          )}
        </div>
        <div className="md:pt-3">
          <h2 className="mb-[15px] text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">
            Past Episodes
          </h2>
          <div className="space-y-[15px]">
            {pastEpisodes.map((episode) => (
              <div
                key={episode.slug}
                className={`flex min-h-[56px] items-center rounded-[15px] bg-white transition-shadow hover:shadow-md ${
                  episodeToPlay?.slug === episode.slug
                    ? 'border-2 border-[#1e9bf0]'
                    : 'border border-[#e5e7eb]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    selectItem({
                      ...episode,
                      showName: show?.title,
                      image: show?.image,
                      description: show?.description,
                    });
                  }}
                  aria-pressed={episodeToPlay?.slug === episode.slug}
                  className="flex min-w-0 flex-1 items-center px-5 py-[18px] text-left"
                >
                  <div className="space-y-1">
                    <p className="text-[17px] font-semibold leading-none">Episode {episode.number}</p>
                    <p className="text-[14px] leading-none text-[#6b7280]">DATE</p>
                  </div>
                </button>
                <button
                  type="button"
                  aria-label={
                    episodeToPlay?.slug === episode.slug && isPlaying
                      ? `Pause episode ${episode.number}`
                      : `Play episode ${episode.number}`
                  }
                  aria-pressed={episodeToPlay?.slug === episode.slug && isPlaying}
                  onClick={() => {
                    if (episodeToPlay?.slug !== episode.slug) {
                      selectItem(
                        {
                          ...episode,
                          showName: show?.title,
                          image: show?.image,
                          description: show?.description,
                        },
                        true,
                      );
                    } else {
                      togglePlaying();
                    }
                  }}
                  className="mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(30,155,240,0.25)] bg-[rgba(30,155,240,0.09)] transition-colors hover:bg-[rgba(30,155,240,0.16)]"
                >
                  {episodeToPlay?.slug === episode.slug && isPlaying ? (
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
