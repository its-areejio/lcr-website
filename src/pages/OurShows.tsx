// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useMemo, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import shows from '../data/shows.json';

type Show = {
  title: string;
  time: string;
  description: string;
  image?: string;
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const compactTabSizes = [
  'md:w-[100px]',
  'md:w-[100px]',
  'md:w-[120px]',
  'md:w-[100px]',
  'md:w-[80px]',
  'md:w-[100px]',
  'md:w-[90px]',
];

export default function OurShows() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [query, setQuery] = useState('');

  const searchResults = useMemo(
    () => shows.filter((show) => show.title.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  const scheduledShows = shows.filter((show) => show.day === selectedDay);

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <div className="mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-[#f3f4f6] md:max-w-[1440px]">
        <SiteHeader active="shows" />

        <section id="about" className="space-y-4 bg-[#e5e7eb] px-5 py-8 md:h-[236px] md:space-y-0 md:px-12 md:py-12">
          <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
          <h1 className="text-[28px] font-bold leading-9 md:mt-[19px] md:text-[32px] md:leading-10">Our Shows</h1>
          <div className="text-[16px] leading-[26px] text-[#6b7280] md:mt-[7px] md:max-w-[1000px]">
            <p>From morning news, to weekend charts, to student-led weekly slots, we have plenty to prick your ears here at LCR. Have a look at all the shows we’ve got going on!</p>
            <p>Fancy starting your own show? Email us at media@lsu.co.uk</p>
          </div>
        </section>

        <section id="shows" className="px-5 pb-12 pt-8 md:px-12 md:pb-7 md:pt-[42px]">
          <div className="space-y-3">
            <h2 className="text-[24px] font-bold leading-normal">Find a Show</h2>
            <label className="flex h-12 items-center gap-3 rounded-lg border border-[#0049ac] bg-white px-4">
              <img src="/assets/search.svg" alt="" className="h-5 w-5" />
              <input
                type="search"
                aria-label="Search all shows"
                placeholder="Search All Shows"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[14px] text-[#6b7280] outline-none placeholder:text-[#6b7280]"
              />
            </label>
          </div>

          {query.trim() && (
            <div className="mt-8 space-y-4 md:mt-[38px]" aria-live="polite">
              <h2 className="text-[24px] font-bold leading-normal">Search Results</h2>
              <div className="grid gap-4 md:grid-cols-3">
                {searchResults.map((show) => (
                  <a
                    key={`search-${show.title}`}
                    href={`/shows/${show.slug}`}
                    className="block w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] transition-shadow hover:shadow-md md:w-full"
                  >
                    <img
                      src={show.image}
                      alt=""
                      className="h-[180px] w-full rounded-[10px] border border-[#e5e7eb] object-cover"
                    />
                    <div className="mt-3 space-y-0.5 text-[12px] leading-[18px] text-[#6b7280]">
                      <h3 className="text-[14px] font-semibold leading-normal text-[#111827]">{show.title}</h3>
                      <p>{show.time}</p>
                      <p>{show.description}</p>
                    </div>
                  </a>
                ))}
                {searchResults.length === 0 && <p className="py-8 text-center text-sm text-[#6b7280]">No shows found.</p>}
              </div>
            </div>
          )}

          <div className="mt-8 space-y-4 md:mt-[38px]">
            <h2 className="text-[24px] font-bold leading-normal">Weekly Schedule</h2>
            <div className="grid grid-cols-2 gap-2 md:flex md:h-12 md:gap-1 md:border-b-[6px] md:border-[#0049ac] md:shadow-[0px_2px_6px_0px_rgba(14,154,235,0.4)]">
              {days.map((day, index) => (
                <button
                  type="button"
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`h-12 rounded-lg border text-[14px] md:h-[38px] md:rounded-t-lg md:rounded-b-none ${
                    selectedDay === day
                      ? 'border-[#1e9bf0] bg-[#0e9aeb] font-semibold text-white'
                      : 'border-[#0049ac] bg-white font-medium text-[#1e9bf0]'
                  } ${day === 'Sunday' ? 'col-span-2' : ''} ${
                    selectedDay === day ? 'md:w-[140px] md:h-[42px]' : compactTabSizes[index]
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-4 md:mt-0 md:flex md:min-h-[425px] md:items-start md:justify-between md:space-y-0 md:bg-[rgba(77,186,247,0.3)] md:px-[53px] md:pt-[23px]">
            {scheduledShows.length > 0 ? (
              <>
                {scheduledShows.map((show) => (
                  <a
                    key={show.title}
                    href={`/shows/${show.slug}`}
                    className="mx-auto block w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] transition-shadow hover:shadow-md md:mx-0"
                  >
                    <img
                      src={show.image}
                      alt=""
                      className={`h-[180px] w-[268px] rounded-[10px] border border-[#e5e7eb] object-cover ${show.imageClassName ?? ''}`}
                    />
                    <div className="mt-3 space-y-0.5 text-[12px] leading-[18px] text-[#6b7280]">
                      <h3 className="text-[14px] font-semibold leading-normal text-[#111827]">{show.title}</h3>
                      <p>{show.time}</p>
                      <p>{show.description}</p>
                    </div>
                  </a>
                ))}
              </>
            ) : (
              <p className="flex w-full items-center justify-center py-8 text-center text-sm text-[#6b7280] md:h-full">
                No regularly scheduled programming, why not start your own?
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
