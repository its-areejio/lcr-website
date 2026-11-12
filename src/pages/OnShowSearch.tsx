// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useState } from 'react';
import SiteHeader from '../components/SiteHeader';

const shows = [
  {
    title: 'The Underground Tapedeck',
    time: '14:00',
    image: '/assets/underground-tapedeck.png',
    description: 'Its all 70s & 80s! Rewinding back to the best decades for music. The Underground Tapedeck is your interchange for music and everything TFL!',
  },
  {
    title: 'Under the Microscope',
    time: '17:00',
    image: '/assets/under-the-microscope.png',
    description: 'Feel like you keep listening to the same things over and over again? Join Areej every Tuesday as they take you through the world’s lesser-known musicians.',
  },
];

export default function OnShowSearch() {
  const [query, setQuery] = useState('');
  const filtered = shows.filter((show) => show.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="shows" />
      <section className="bg-[#e5e7eb] px-5 py-8 md:h-[236px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Our Shows</h1>
        <p className="mt-4 max-w-[1000px] text-[16px] leading-[26px] text-[#6b7280]">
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
          {filtered.map((show) => (
            <article key={show.title} className="w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px]">
              <img src={show.image} alt="" className="h-[180px] w-[268px] rounded-[10px] object-cover" />
              <h3 className="mt-3 text-[14px] font-semibold">{show.title}</h3>
              <p className="text-[12px] leading-[18px] text-[#6b7280]">{show.time}<br />{show.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
