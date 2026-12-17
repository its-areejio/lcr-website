// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import SiteHeader from '../components/SiteHeader';
import articles from '../data/articles.json';

export default function Articles() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="articles" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[236px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold leading-9 md:text-[32px] md:leading-10">From LABEL with Love</h1>
        <div className="mt-4 w-full max-w-[1268px] text-[16px] leading-[26px] text-[#6b7280]">
          <p>Music is more than just listening - here at LSU Media we want to give you the voice to talk about what you’re listening to, opinions on new releases and concerts you’ve been to recently. Partnered with our LABEL magazine, have a look at some articles our members have written about all things music!</p>
          <p>Want to add to the library? Write for LABEL!</p>
        </div>
      </section>
      <section className="grid grid-cols-1 gap-3 px-5 py-9 sm:grid-cols-2 lg:grid-cols-4 md:py-[45px]">
        {articles.map((article) => (
          <a
            key={article.slug}
            href={`/articles/${article.slug}`}
            className="mx-0 block min-h-[200px] w-full max-w-none rounded-[10px] border border-[#e5e7eb] bg-white p-2 transition-shadow hover:shadow-md"
          >
            <div className="aspect-video w-full rounded-[7px] border border-[#e5e7eb] bg-[#f3f4f6]" />
            <div className="mt-2 space-y-0.5 text-[10px] leading-[14px]">
              <h2 className="text-[10px] font-semibold leading-normal text-[#111827]">{article.title}</h2>
              <p className="text-[#6b7280]">{article.description}</p>
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
