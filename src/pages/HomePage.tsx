import SiteHeader from '../components/SiteHeader';

const recentShows = [
  ['Loughfessional', 'Episode 6 · November 4'],
  ['LCR Cribz', 'Episode 1 · November 3'],
  ['On Track', 'Episode 7 · November 2'],
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="home" />
      <section className="flex h-[320px] items-center justify-center bg-[#e5e7eb]">
        <p className="text-center text-[40px] text-[#6b7280] md:text-[62px]">BANNER DESIGNED IN COMPETITION</p>
      </section>
      <section className="px-6 py-8 md:px-12">
        <div className="grid gap-8 md:grid-cols-[390px_325px_1fr]">
          <article className="rounded-[18px] border border-[#e5e7eb] bg-white p-5">
            <img src="/assets/cemetery-drive.png" alt="" className="h-[335px] w-full rounded-[18px] object-cover" />
            <div className="mt-5 flex items-center justify-between">
              <div><h2 className="text-[19px] font-bold">Cemetery Drive</h2><p className="text-[15px] text-[#6b7280]">My Chemical Romance</p></div>
              <span className="rounded bg-[#1e9bf0] px-2.5 py-1 text-xs font-bold text-white">SUSTAIN</span>
            </div>
            <div className="mt-5 h-1 rounded bg-[#e5e7eb]"><div className="h-1 w-2/3 rounded bg-[#1e9bf0]" /></div>
            <div className="mt-1 flex justify-between text-xs text-[#6b7280]"><span>1:45</span><span>3:22</span></div>
            <div className="mt-5 flex gap-4 bg-[#f9fafb] p-3 text-sm text-[#374151]"><span className="font-bold">Next Up<br /><span className="font-normal">Title - Artist</span></span><span>Title - Artist</span><span>Title - Artist</span></div>
          </article>
          <div className="space-y-4">
            <img src="/assets/underground-tapedeck.png" alt="" className="h-[218px] w-full rounded-xl object-cover" />
            <div><h2 className="font-bold">The Underground Tapedeck</h2><p className="text-sm text-[#6b7280]">14:00<br />Its all 70s & 80s! Rewinding back to the best decades for music.</p></div>
            <img src="/assets/film-club.png" alt="" className="h-[203px] w-full rounded-xl object-cover" />
          </div>
          <div className="space-y-4">
            {recentShows.map(([title, subtitle]) => (
              <article key={title} className="rounded-[15px] border border-[#e5e7eb] bg-white px-5 py-[18px]">
                <h2 className="font-bold">{title}</h2><p className="text-sm text-[#6b7280]">{subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
