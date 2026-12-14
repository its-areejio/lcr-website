// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { Link } from 'react-router-dom';

export default function SiteHeader({ active }: { active: 'home' | 'about' | 'shows' | 'articles' | 'listen' }) {
  const navLinkClass = (label: 'about' | 'shows' | 'articles' | 'listen') =>
    `flex h-11 items-center text-[13px] font-bold md:h-auto md:text-[20px] ${
      active === label
        ? 'relative z-10 -rotate-[1deg] bg-[#0049ac] px-2.5 py-1.5 shadow-[8px_8px_0_#000]'
        : ''
    }`;

  return (
    <header className="bg-[#1e9bf0] text-white">
      <div className="flex h-16 items-center gap-2.5 px-5 md:h-[60px] md:px-12">
        <Link to="/" aria-label="Go to homepage">
          <img src="/assets/lcr-logo.png" alt="" className="h-7 w-7 object-cover" />
        </Link>
        <Link to="/" className="flex-1 text-[14px] font-semibold md:text-[15px]">
          Loughborough Campus Radio
        </Link>
      </div>
      <nav className="flex h-11 items-start justify-between border-b border-[#0049ac] px-5 md:absolute md:right-12 md:top-0 md:h-[60px] md:w-[498px] md:items-center md:border-0 md:px-0">
        <Link
          to="/about"
          className={navLinkClass('about')}
        >
          About Us
        </Link>
        <Link
          to="/shows"
          className={navLinkClass('shows')}
        >
          Our Shows
        </Link>
        <Link
          to="/articles"
          className={navLinkClass('articles')}
        >
          Articles
        </Link>
        <Link
          to="/listen-live"
          className={navLinkClass('listen')}
        >
          Listen Live
        </Link>
      </nav>
    </header>
  );
}
