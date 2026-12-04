import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/portfolio';

interface HeroProps {
  onExploreProjects: () => void;
  onSelectProjectById: (projectId: string) => void;
}

export default function Hero({ onExploreProjects, onSelectProjectById }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];
  const totalLabel = String(HERO_SLIDES.length).padStart(2, '0');

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex items-center overflow-hidden bg-[#111111]"
    >
      {/* Background Architectural Slide Photography */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== activeIndex}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-center transition-transform duration-[1800ms] ease-out ${
              idx === activeIndex ? 'scale-100' : 'scale-105'
            }`}
          />
        </div>
      ))}

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0d0d0e]/90 via-[#0d0d0e]/50 to-[#0d0d0e]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/35"
      />

      {/* Left Editorial Typography Block */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-24 pb-20 flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="max-w-xl">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#C6C6C6]">
            {currentSlide.kicker}
          </p>

          <h1
            className="mt-4 font-display font-light uppercase text-white tracking-[0.02em] leading-[0.94] text-balance"
            style={{ fontSize: 'clamp(3.25rem, 7.2vw, 5.75rem)' }}
          >
            {currentSlide.titleLine1}
            <br />
            {currentSlide.titleLine2}
          </h1>

          <div className="w-12 h-px bg-white/45 my-6" aria-hidden="true" />

          <p className="text-[13px] md:text-sm font-normal leading-[1.75] text-[#D4D4D4] max-w-sm">
            {currentSlide.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreProjects}
              className="group inline-flex items-center gap-4 px-6 py-3.5 border border-white/50 text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:bg-white hover:text-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onSelectProjectById(currentSlide.projectId)}
              className="px-4 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase text-white/75 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Case Study
            </button>
          </div>
        </div>

        {/* Bottom-Right Vertical Slide Counter matching mockup */}
        <div className="self-end flex items-center gap-3">
          <div className="flex flex-col items-center border border-white/25 bg-black/35 backdrop-blur-sm px-3.5 py-3">
            <span className="font-sans text-xs font-medium tracking-widest text-white tabular-nums">
              {currentSlide.index}
            </span>
            <span className="w-4 h-px bg-white/35 my-2" aria-hidden="true" />
            <span className="font-sans text-xs font-normal tracking-widest text-white/55 tabular-nums">
              {totalLabel}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured project slide"
              className="w-10 h-10 flex items-center justify-center border border-white/25 bg-black/35 text-white/80 hover:bg-white hover:text-[#111111] transition-colors duration-150 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured project slide"
              className="w-10 h-10 flex items-center justify-center border border-white/25 bg-black/35 text-white/80 hover:bg-white hover:text-[#111111] transition-colors duration-150 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
