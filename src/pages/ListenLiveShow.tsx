// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import SiteHeader from '../components/SiteHeader';
import ListenLiveToggle from '../components/ListenLiveToggle';

export default function ListenLiveShow() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="listen" />
      <section className="bg-[#e5e7eb] px-5 py-8 md:h-[170px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Now Playing</h1>
      </section>
      <div className="flex justify-center px-5 pt-6 md:pt-8">
        <ListenLiveToggle active="show" />
      </div>
      <section className="grid gap-10 px-5 py-8 md:grid-cols-[560px_406px] md:justify-center md:justify-items-center md:gap-16 md:pt-[116px]">
        <article>
          <img src="/assets/on-track.png" alt="" className="h-auto w-full rounded-[10px] object-cover" />
          <h2 className="mt-5 text-[25px] font-semibold">On Track</h2>
          <p className="mt-1 text-[20px] leading-[18px] text-[#6b7280]">
            19:00<br />
            Join Sarah Bourne every Monday evening to get On Track, with a mix of top tunes, sports chat, and the latest highlights from Loughborough and beyond!
          </p>
        </article>
        <div>
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Just Played</h2>
          <article className="rounded-[18px] border border-[#e5e7eb] bg-white p-6">
            <img src="/assets/cemetery-drive.png" alt="" className="mx-auto h-[309px] w-[309px] object-cover" />
            <div className="mt-5"><h3 className="text-xl font-semibold">Cemetery Drive</h3><p className="text-[#6b7280]">My Chemical Romance</p></div>
            <div className="mt-6 h-1 rounded bg-[#e5e7eb]"><div className="h-1 w-2/3 rounded bg-[#1e9bf0]" /></div>
            <div className="mt-1 flex justify-between text-xs text-[#6b7280]"><span>1:45</span><span>3:22</span></div>
          </article>
        </div>
      </section>
    </main>
  );
}
