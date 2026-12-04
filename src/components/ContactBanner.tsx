import { ArrowRight } from 'lucide-react';
import { CTA_BANNER_IMAGE } from '../data/portfolio';

interface ContactBannerProps {
  onStartProject: () => void;
}

export default function ContactBanner({ onStartProject }: ContactBannerProps) {
  return (
    <section
      id="contact"
      className="relative min-h-[460px] md:min-h-[540px] w-full flex items-center overflow-hidden bg-[#141414] border-t border-white/10"
    >
      <img
        src={CTA_BANNER_IMAGE}
        alt="Minimalist raw concrete architectural pavilion overlooking city skyline at sunset"
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0d0d0e]/92 via-[#0d0d0e]/60 to-[#0d0d0e]/15"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        <div className="max-w-lg">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6C6C6]">
            Ready to Create?
          </p>

          <h2
            className="mt-4 font-display font-light uppercase text-white tracking-[0.02em] leading-[0.95] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)' }}
          >
            LET&apos;S BUILD
            <br />
            SOMETHING
            <br />
            TIMELESS.
          </h2>

          <div className="mt-8">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-4 px-6 py-3.5 border border-white/50 text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:bg-white hover:text-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
