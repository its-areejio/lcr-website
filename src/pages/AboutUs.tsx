// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import SiteHeader from '../components/SiteHeader';

const team = [
  { name: 'Karlotta Hamburg', role: 'Deputy Station manager - News', image: '/assets/karlotta.png' },
  { name: 'Areej Akhtar', role: 'Deputy station manager - Music', image: '/assets/areej.png' },
];

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="about" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-6 text-left md:min-h-[236px] md:px-12 md:py-8">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold leading-9 md:mt-4 md:text-[32px] md:leading-10">
          Your Soundtrack to Loughborough
        </h1>
        <p className="mt-4 w-full max-w-[1306px] text-[16px] leading-[26px] text-[#6b7280]">
          We’re Loughborough Campus Radio, the student-run station bringing you the beats, vibes and voices of Loughborough! From chart-toppers and indie gems to live campus updates and shows by students, for students – we keep you tuned in to everything happening on and off campus. Our DJs, hosts, and music lovers work hard to keep every broadcast fresh, fun and totally in sync with student life. So turn up the volume, enjoy the shows, and share our station with your friends!
        </p>
      </section>
      <section className="mx-auto max-w-[1369px] space-y-6 px-5 py-8 md:px-8">
        <div className="rounded-2xl bg-[#4dbaf7] p-6 text-white md:flex md:h-[175px] md:items-center md:gap-12">
          <img src="/assets/andrew-dallas.png" alt="" className="h-28 w-28 rounded-full object-cover" />
          <div className="mt-5 md:mt-0">
            <h2 className="text-[24px] font-bold leading-8">Andrew Dallas | Station Manager</h2>
            <p className="mt-3 text-[16px] text-white/80">SM INTRO</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {team.map((member) => (
            <article key={member.name} className="rounded-[14px] border border-[#e5e7eb] bg-white p-5">
              <div className="flex items-center gap-4">
                <img src={member.image} alt="" className="h-[72px] w-[72px] rounded-full object-cover" />
                <div>
                  <h2 className="text-[18px] font-semibold">{member.name}</h2>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.8px] text-[#1e9bf0]">{member.role}</p>
                </div>
              </div>
              <p className="mt-3 pl-[88px] text-[14px] leading-[22px] text-[#6b7280]">SUBCOM INTROS</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
