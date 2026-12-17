// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { Navigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import JustPlayed from '../components/JustPlayed';
import LiveStreamButton from '../components/LiveStreamButton';
import { useLiveShow } from '../services/showService';

export default function ListenLiveShow() {
  const { liveStatus, showName, showDetails, error: loadError } = useLiveShow();
  const title = showDetails?.title || showName || 'Current show details unavailable';
  const description = showDetails?.description?.trim();
  const image = showDetails?.image?.trim();

  if (liveStatus === false) {
    return <Navigate to="/listen-live/sustain" replace />;
  }

  return (
    <main className="min-h-screen bg-[#f3f4f6] text-[#111827]">
      <SiteHeader active="listen" />
      <section className="flex flex-col justify-center bg-[#e5e7eb] px-5 py-8 text-left md:min-h-[170px] md:px-12 md:py-12">
        <p className="text-[12px] font-bold tracking-[1px] text-[#1e9bf0]">#LCRISMASSIVE</p>
        <h1 className="mt-4 text-[28px] font-bold md:text-[32px]">Now Playing</h1>
      </section>
      <section className="mx-auto grid w-full grid-cols-1 gap-10 px-5 py-8 md:px-12 lg:max-w-[1200px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-start lg:gap-16 lg:pt-12">
        <JustPlayed />
        <div className="w-full min-w-0">
          <h2 className="mb-4 text-[20px] font-bold uppercase tracking-[1px] text-[#1e9bf0]">Currently Playing</h2>
          <article className="rounded-[18px] border border-[#e5e7eb] bg-white p-5">
            <img
              src={image || '/assets/lcr-logo.png'}
              alt={image ? `${title} artwork` : 'LCR logo'}
              className={`aspect-video w-full rounded-[18px] ${image ? 'object-cover' : 'object-contain'}`}
            />
            <div className="mt-3">
              <h3 className="text-[19px] font-bold">{title}</h3>
              {description && <p className="mt-2 text-sm text-[#6b7280]">{description}</p>}
              {loadError && <p className="mt-2 text-sm text-[#6b7280]" role="status">{loadError}</p>}
            </div>
            <LiveStreamButton className="mx-auto mt-5" />
          </article>
        </div>
      </section>
    </main>
  );
}
