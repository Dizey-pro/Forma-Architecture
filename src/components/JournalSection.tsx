import { ArrowRight } from 'lucide-react';
import { JOURNAL_ENTRIES, JournalEntry } from '../data/portfolio';

interface JournalSectionProps {
  onSelectEntry: (entry: JournalEntry) => void;
}

export default function JournalSection({ onSelectEntry }: JournalSectionProps) {
  return (
    <section
      id="journal"
      className="bg-[#111111] border-t border-white/8 py-20 md:py-24 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E9E9E]">
              Essays &amp; Research
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-light tracking-[0.04em] uppercase text-white">
              Studio Journal
            </h2>
          </div>
          <p className="text-xs text-[#9E9E9E] max-w-sm leading-relaxed">
            Critical notes on daylight, passive thermal mass, and monolithic form across
            our ongoing built research.
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {JOURNAL_ENTRIES.map((entry) => (
            <article key={entry.id} className="group py-7">
              <button
                type="button"
                onClick={() => onSelectEntry(entry)}
                className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center cursor-pointer"
              >
                <div className="lg:col-span-3 flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#9E9E9E] tabular-nums">
                  <span>{entry.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.category}</span>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl font-light tracking-[0.03em] uppercase text-white group-hover:text-white/80 transition-colors">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A8A8A8] max-w-2xl">
                    {entry.excerpt}
                  </p>
                </div>

                <div className="lg:col-span-3 flex items-center lg:justify-end gap-3 text-[11px] font-medium tracking-[0.2em] uppercase text-white/80 group-hover:text-white">
                  <span className="text-[#8E8E8E] font-normal tracking-[0.14em] tabular-nums">
                    {entry.readTime}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
