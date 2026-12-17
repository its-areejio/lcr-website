// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import SiteHeader from '../components/SiteHeader';
import LiveNow from '../components/LiveNow';
import JustPlayed from '../components/JustPlayed';

export default function ListenLiveSustain() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="listen" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[170px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Now Playing</h1>
      </section>
      <section className="mx-auto grid w-full grid-cols-1 gap-10 px-5 py-8 md:px-12 lg:max-w-[1200px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:pt-[116px]">
        <JustPlayed />
        <div className="w-full min-w-0">
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Currently Playing</h2>
          <LiveNow />
        </div>
      </section>
    </main>
  );
}
