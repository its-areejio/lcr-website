// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import {
  getAllShows,
  getShowImage,
  getShowPagePath,
  getWeeklyShows,
  type ScheduledShow,
  type ShowDetails,
} from '../services/showService';

export default function OnShowSearch() {
  const [query, setQuery] = useState('');
  const [shows, setShows] = useState<ShowDetails[]>([]);
  const [weeklyShows, setWeeklyShows] = useState<ScheduledShow[]>([]);
  const [showsError, setShowsError] = useState('');
  const [scheduleError, setScheduleError] = useState('');
  const [showsLoading, setShowsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getAllShows()
      .then((showList) => {
        if (isMounted) {
          setShows(showList);
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load show information', error);
        if (isMounted) {
          setShowsError('Show information is unavailable.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setShowsLoading(false);
        }
      });

    getWeeklyShows()
      .then((schedule) => {
        if (isMounted) {
          setWeeklyShows(schedule);
          setScheduleError('');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load the weekly schedule', error);
        if (isMounted) {
          setScheduleError('Show times are unavailable.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = shows.filter(
    (show) => show.active && show.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="shows" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[236px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Our Shows</h1>
        <p className="mt-4 w-full max-w-[1000px] text-[16px] leading-[26px] text-[#6b7280]">
          From morning news, to weekend charts, to student-led weekly slots, we have plenty to prick your ears here at LCR. Have a look at all the shows we’ve got going on!<br />
          Fancy starting your own show? Email us at media@lsu.co.uk
        </p>
      </section>
      <section className="px-5 py-8 md:px-12 md:pt-[42px]">
        <h2 className="text-[24px] font-bold">Find a Show</h2>
        <label className="mt-3 flex h-12 items-center gap-3 rounded-lg border border-[#0049ac] bg-white px-4">
          <img src="/assets/search.svg" alt="" className="h-5 w-5" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search All Shows"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <div className="mt-10 flex flex-wrap gap-4">
          {showsLoading ? (
            <p className="py-8 text-sm text-[#6b7280]">Loading shows...</p>
          ) : showsError ? (
            <p className="py-8 text-sm text-[#6b7280]" role="status">{showsError}</p>
          ) : filtered.length > 0 ? (
            filtered.map((show) => {
              const slot = weeklyShows.find((scheduledShow) => scheduledShow.slug === show.slug);

              return (
                <a key={show.slug} href={getShowPagePath(show)} className="block w-full max-w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] transition-shadow hover:shadow-md">
                  <img src={getShowImage(show)} alt="" className="aspect-video w-full rounded-[10px] object-cover" />
                  <h3 className="mt-3 text-[14px] font-semibold">{show.title}</h3>
                  <p className="text-[12px] leading-[18px] text-[#6b7280]">{slot?.startTime}<br />{show.description}</p>
                </a>
              );
            })
          ) : (
            <p className="py-8 text-sm text-[#6b7280]">No shows found.</p>
          )}
        </div>
        {scheduleError && <p className="mt-3 text-sm text-[#6b7280]" role="status">{scheduleError}</p>}
      </section>
    </main>
  );
}
