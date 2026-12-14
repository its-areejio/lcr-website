// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useParams } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import articles from '../data/articles.json';

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((entry) => entry.slug === slug);

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="articles" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">{article?.title || slug}</h1>
      </section>
    </main>
  );
}
