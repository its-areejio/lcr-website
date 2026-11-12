// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useMemo, useState } from 'react';
import SiteHeader from '../components/SiteHeader';

type Show = {
  title: string;
  time: string;
  description: string;
  image?: string;
  desktopOnly?: boolean;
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

const shows: Show[] = [
  {
    title: 'The Underground Tapedeck',
    time: '14:00',
    description:
      'Its all 70s & 80s! Rewinding back to the best decades for music. The Underground Tapedeck is your interchange for music and everything TFL!',
    image: '/assets/underground-tapedeck.png',
  },
  {
    title: 'Film Club',
    time: '17:00',
    description:
      "The first rule of film club is you don't talk about film club. Join Archie and Eliona as they don't talk about films!",
    image: '/assets/film-club.png',
  },
  {
    title: 'On Track',
    time: '19:00',
    description:
      'Join Sarah Bourne every Monday evening to get On Track, with a mix of top tunes, sports chat, and the latest highlights from Loughborough and beyond!',
    image: '/assets/on-track.png',
    desktopOnly: true,
  },
];

export default function OurShows() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [query, setQuery] = useState('');

  const filteredShows = useMemo(
    () => shows.filter((show) => show.title.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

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

          <div className="mt-5 space-y-4 md:mt-0 md:flex md:h-[425px] md:justify-between md:space-y-0 md:bg-[rgba(77,186,247,0.3)] md:px-[53px] md:pt-[23px]">
            {selectedDay === 'Monday' ? (
              <>
                {filteredShows.map((show) => (
                  <article
                    key={show.title}
                    className={`mx-auto w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] md:mx-0 md:h-[341px] ${
                      show.desktopOnly ? 'hidden md:block' : ''
                    }`}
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
                  </article>
                ))}
                {filteredShows.length === 0 && <p className="py-8 text-center text-sm text-[#6b7280]">No shows found.</p>}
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
