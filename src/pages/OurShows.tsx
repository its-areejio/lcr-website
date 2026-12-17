// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useMemo, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import {
  activeShows,
  getShowImage,
  getShowPagePath,
  regularShows,
  specialShows,
} from '../data/currentShows';

const scheduleTabs = [
  { value: 'Monday', label: 'Monday' },
  { value: 'Tuesday', label: 'Tuesday' },
  { value: 'Wednesday', label: 'Wednesday' },
  { value: 'Thursday', label: 'Thursday' },
  { value: 'Friday', label: 'Friday' },
  { value: 'Saturday', label: 'Saturday' },
  { value: 'Sunday', label: 'Sunday' },
  { value: 'Special', label: 'Special Broadcasts' },
];

export default function OurShows() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [query, setQuery] = useState('');

  const searchResults = useMemo(
    () => activeShows.filter((show) => show.title.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  const scheduledShows = selectedDay === 'Special'
    ? specialShows
    : regularShows
      .filter((show) => show['scheduled-day'] === selectedDay)
      .sort((first, second) => (first['scheduled-time'] || '').localeCompare(second['scheduled-time'] || ''));

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <div className="mx-auto min-h-screen w-full max-w-[1440px] overflow-hidden bg-[#f3f4f6]">
        <SiteHeader active="shows" />

        <section id="about" className="flex flex-col justify-center space-y-4 bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[236px] md:space-y-0 md:px-12 md:py-12">
          <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
          <h1 className="text-[28px] font-bold leading-9 md:mt-[19px] md:text-[32px] md:leading-10">Our Shows</h1>
          <div className="w-full text-[16px] leading-[26px] text-[#6b7280] md:mt-[7px] md:max-w-[1000px]">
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
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((show) => (
                  <a
                    key={`search-${show.slug}`}
                    href={getShowPagePath(show)}
                    className="block w-full max-w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] transition-shadow hover:shadow-md sm:max-w-none"
                  >
                    <img
                      src={getShowImage(show)}
                      alt=""
                      className="aspect-video w-full rounded-[10px] border border-[#e5e7eb] object-cover"
                    />
                    <div className="mt-3 space-y-0.5 text-[12px] leading-[18px] text-[#6b7280]">
                      <h3 className="text-[14px] font-semibold leading-normal text-[#111827]">{show.title}</h3>
                      <p>{show['scheduled-time'] || show['scheduled-day']}</p>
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
            <div className="grid grid-cols-2 gap-2 md:flex md:h-12 md:flex-nowrap md:gap-1 md:overflow-x-auto md:border-b-[6px] md:border-[#0049ac] md:shadow-[0px_2px_6px_0px_rgba(14,154,235,0.4)]">
              {scheduleTabs.map(({ value, label }) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setSelectedDay(value)}
                  className={`h-12 rounded-lg border text-[14px] md:h-[38px] md:rounded-t-lg md:rounded-b-none ${
                    selectedDay === value
                      ? 'border-[#1e9bf0] bg-[#0e9aeb] font-semibold text-white'
                      : 'border-[#0049ac] bg-white font-medium text-[#1e9bf0]'
                  } ${
                    value === 'Special'
                      ? 'md:w-[170px]'
                      : selectedDay === value
                        ? 'md:w-[140px]'
                        : 'md:w-[100px]'
                  } ${
                    selectedDay === value ? 'md:h-[42px]' : ''
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="-mx-5 mt-5 overflow-x-auto px-5 md:mx-0 md:mt-0 md:bg-[rgba(77,186,247,0.3)] md:px-0">
            <div className="flex min-h-[425px] w-max min-w-full items-start gap-4 py-5 md:px-[53px] md:pt-[23px]">
              {scheduledShows.length > 0 ? (
                scheduledShows.map((show) => (
                  <a
                    key={show.slug}
                    href={getShowPagePath(show)}
                    className="block w-[calc(100vw_-_2.5rem)] max-w-[301px] shrink-0 rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] transition-shadow hover:shadow-md"
                  >
                    <img
                      src={getShowImage(show)}
                      alt=""
                      className="aspect-video w-full rounded-[10px] border border-[#e5e7eb] object-cover"
                    />
                    <div className="mt-3 space-y-0.5 text-[12px] leading-[18px] text-[#6b7280]">
                      <h3 className="text-[14px] font-semibold leading-normal text-[#111827]">{show.title}</h3>
                      <p>{show['scheduled-time'] || show['scheduled-day']}</p>
                      <p>{show.description}</p>
                    </div>
                  </a>
                ))
              ) : (
                <p className="flex min-h-[300px] w-full min-w-0 items-center justify-center py-8 text-center text-sm text-[#6b7280]">
                  {selectedDay === 'Special'
                    ? 'No special broadcasts are currently listed.'
                    : 'No regularly scheduled programming, why not start your own?'}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
