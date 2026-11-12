// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { Link } from 'react-router-dom';

export default function SiteHeader({ active }: { active: 'home' | 'about' | 'shows' | 'x-label' | 'listen' }) {
  return (
    <header className="bg-[#1e9bf0] text-white">
      <div className="flex h-16 items-center gap-2.5 px-5 md:h-[60px] md:px-12">
        <img src="/assets/lcr-logo.png" alt="" className="h-7 w-7 object-cover" />
        <Link to="/" className="flex-1 text-[14px] font-semibold md:text-[15px]">
          Loughborough Campus Radio
        </Link>
      </div>
      <nav className="flex h-11 items-start justify-between border-b border-[#0049ac] px-5 md:absolute md:right-12 md:top-0 md:h-[60px] md:w-[498px] md:items-center md:border-0 md:px-0">
        <Link
          to="/about"
          className={`flex h-11 items-center text-[13px] md:h-auto md:text-[20px] ${
            active === 'about' ? 'font-bold' : 'font-normal'
          }`}
        >
          About Us
        </Link>
        <Link
          to="/shows"
          className={`flex h-11 items-center text-[13px] md:h-auto md:text-[20px] ${
            active === 'shows' ? 'font-bold' : 'font-normal'
          }`}
        >
          Our Shows
        </Link>
        <Link
          to="/x-label"
          className={`flex h-11 items-center text-[13px] md:h-auto md:text-[20px] ${
            active === 'x-label' ? 'font-bold' : 'font-normal'
          }`}
        >
          X LABEL
        </Link>
        <Link
          to="/listen-live"
          className={`flex h-11 w-[70px] items-center text-[13px] leading-[15px] text-[#0049ac] md:h-auto md:w-auto md:text-[20px] ${
            active === 'listen' ? 'font-extrabold' : 'font-bold'
          }`}
        >
          Listen Live
        </Link>
      </nav>
    </header>
  );
}
