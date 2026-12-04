import { STUDIO_EMAIL } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative bg-[#0B0B0B] border-t border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left: Copyright */}
        <div className="text-[10px] tracking-[0.18em] uppercase text-[#8E8E8E] leading-relaxed">
          <p>© 2026 FORMA ARCHITECTS</p>
          <p>ALL RIGHTS RESERVED.</p>
        </div>

        {/* Center: Social Links + Subtle Architectural Blueprint Line Graphic */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase text-[#BDBDBD]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <span className="text-[#454545]" aria-hidden="true">
              |
            </span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-[#454545]" aria-hidden="true">
              |
            </span>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Pinterest
            </a>
          </div>

          {/* Subtle architectural CAD elevation linework accent */}
          <svg
            width="96"
            height="36"
            viewBox="0 0 96 36"
            fill="none"
            aria-hidden="true"
            className="hidden lg:block text-white/15"
          >
            <path
              d="M2 34H94M14 34V12H54V34M22 12V4H46V12M54 20H82V34M34 12V34M68 20V34M10 18H90"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </svg>
        </div>

        {/* Right: Studio Email */}
        <a
          href={`mailto:${STUDIO_EMAIL}`}
          className="text-[10px] tracking-[0.2em] uppercase text-[#BDBDBD] hover:text-white transition-colors"
        >
          {STUDIO_EMAIL}
        </a>
      </div>
    </footer>
  );
}
