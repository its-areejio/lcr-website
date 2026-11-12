// Type checking is disabled in this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { Link } from 'react-router-dom';

export default function ListenLiveToggle({ active }: { active: 'sustain' | 'show' }) {
  return (
    <div
      className="inline-flex rounded-lg border border-[#d1d5db] bg-white p-1"
      aria-label="Listen Live view"
      role="group"
    >
      <Link
        to="/listen-live/sustain"
        className={`rounded-md px-4 py-2 text-sm font-semibold ${
          active === 'sustain' ? 'bg-[#1e9bf0] text-white' : 'text-[#6b7280]'
        }`}
        aria-current={active === 'sustain' ? 'page' : undefined}
      >
        Sustain
      </Link>
      <Link
        to="/listen-live/show"
        className={`rounded-md px-4 py-2 text-sm font-semibold ${
          active === 'show' ? 'bg-[#1e9bf0] text-white' : 'text-[#6b7280]'
        }`}
        aria-current={active === 'show' ? 'page' : undefined}
      >
        Show
      </Link>
    </div>
  );
}
