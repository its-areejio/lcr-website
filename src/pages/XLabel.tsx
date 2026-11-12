// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import SiteHeader from '../components/SiteHeader';

const articleSiteUrl = '';

const articles = Array.from({ length: 8 }, (_, index) => ({
  slug: `article-${index + 1}`,
  title: 'TITLE',
  description: 'Description',
}));

export default function XLabel() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="x-label" />
      <section className="bg-[#e5e7eb] px-5 py-8 md:h-[236px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold leading-9 md:text-[32px] md:leading-10">From LABEL with Love</h1>
        <div className="mt-4 max-w-[1268px] text-[16px] leading-[26px] text-[#6b7280]">
          <p>Music is more than just listening - here at LSU Media we want to give you the voice to talk about what you’re listening to, opinions on new releases and concerts you’ve been to recently. Partnered with our LABEL magazine, have a look at some articles our members have written about all things music!</p>
          <p>Want to add to the library? WRITE FOR LABEL!</p>
        </div>
      </section>
      <section className="grid gap-4 px-5 py-9 md:grid-cols-2 md:justify-center md:gap-5 md:px-12 md:py-[45px] xl:grid-cols-3 min-[1400px]:grid-cols-[repeat(4,301px)] min-[1400px]:justify-start">
        {articles.map((article) => (
          <a
            key={article.slug}
            href={`${articleSiteUrl}/${article.slug}`}
            className="mx-auto block h-[341px] w-full max-w-[301px] rounded-[14px] border border-[#e5e7eb] bg-white p-[13px] transition-shadow hover:shadow-md"
          >
            <div className="h-[180px] w-full rounded-[10px] border border-[#e5e7eb] bg-[#f3f4f6]" />
            <div className="mt-3 space-y-0.5 text-[12px] leading-[18px]">
              <h2 className="font-semibold text-[#111827]">{article.title}</h2>
              <p className="text-[#6b7280]">{article.description}</p>
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
