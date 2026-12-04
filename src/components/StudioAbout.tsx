import { DISCIPLINES, LOGO_WHITE, STUDIO_METRICS } from '../data/portfolio';

export default function StudioAbout() {
  return (
    <section
      id="about"
      className="bg-[#141414] border-t border-white/8 py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Practice Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E9E9E]">
                About the Practice
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-light tracking-[0.03em] uppercase text-white leading-[1.02] text-balance">
                Light, Mass &amp; Quiet Permanence.
              </h2>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <img
                src={LOGO_WHITE}
                alt="FORMA Studio monogram"
                className="w-10 h-10 object-contain shrink-0"
              />
              <p className="text-xs leading-relaxed text-[#A3A3A3] max-w-xs">
                Founded as an interdisciplinary architectural atelier operating across
                Lahore, Islamabad, and Dubai.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[14px] leading-[1.75] text-[#CCCCCC]">
              <p>
                FORMA Architects approaches every commission as a disciplined study of
                climate, structure, and proportion. Rather than imposing decorative
                gestures, our buildings rely on raw concrete cantilevers, local stone,
                and calibrated apertures that let daylight define the interior volume.
              </p>
              <p>
                From intimate urban sanctuaries to civic cultural pavilions, we oversee
                every phase from masterplan feasibility and structural detailing through
                custom joinery and landscape integration.
              </p>
            </div>

            {/* 4-Column Practice Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-3xl md:text-4xl font-light text-white tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#9E9E9E]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Studio Disciplines (#studio anchor) */}
        <div id="studio" className="pt-16 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E9E9E]">
                Studio Approach
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-light tracking-[0.04em] uppercase text-white">
                Core Disciplines
              </h3>
            </div>
            <p className="text-xs text-[#9E9E9E] max-w-md leading-relaxed">
              Integrated architectural delivery combining structural engineering clarity
              with tactile material craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DISCIPLINES.map((item) => (
              <div
                key={item.index}
                className="p-6 bg-[#181818] border border-white/10 flex flex-col justify-between gap-6"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#8A8A8A] tabular-nums">
                  {item.index}.
                </span>
                <div>
                  <h4 className="font-display text-xl font-light tracking-[0.03em] uppercase text-white">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-[13px] leading-[1.7] text-[#B5B5B5]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
