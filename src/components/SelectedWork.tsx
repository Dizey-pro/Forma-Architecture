import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Residential', 'Urban', 'Cultural'];

export default function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const visibleProjects = PROJECTS.filter((project) => {
    if (!showAll && activeCategory === 'All') {
      return project.featured;
    }
    if (activeCategory === 'All') return true;
    return project.category === activeCategory;
  });

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      const all: Record<string, boolean> = {};
      visibleProjects.forEach((p) => {
        all[p.id] = true;
      });
      setRevealedIds(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-project-id');
            if (id) {
              setRevealedIds((prev) => ({ ...prev, [id]: true }));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.12 }
    );

    visibleProjects.forEach((project) => {
      const el = cardRefs.current[project.id];
      if (el && !revealedIds[project.id]) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [visibleProjects, revealedIds]);

  return (
    <section
      id="projects"
      className="bg-[#111111] py-20 md:py-28 border-t border-white/8 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E9E9E]">
              Portfolio Archive
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-light tracking-[0.04em] uppercase text-white">
              Selected Work
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-4 md:gap-6">
            {/* Clean Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by typology"
              className="flex items-center gap-1 p-1 bg-[#181818] border border-white/10"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      if (category !== 'All') setShowAll(true);
                    }}
                    className={`px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#111111]'
                        : 'text-[#BDBDBD] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAll((prev) => !prev);
                setActiveCategory('All');
              }}
              className="group inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-white/85 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{showAll ? 'Show Featured (03)' : 'View All Projects'}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* 3-Column Architectural Grid with Scroll Reveal */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {visibleProjects.map((project, idx) => {
            const hasFailed = failedImages[project.id];
            const isRevealed = Boolean(revealedIds[project.id]);
            return (
              <article
                key={project.id}
                data-project-id={project.id}
                ref={(el) => {
                  cardRefs.current[project.id] = el;
                }}
                style={{ transitionDelay: `${Math.min(idx * 70, 210)}ms` }}
                className={`group flex flex-col transition-all duration-500 ease-out ${
                  isRevealed
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="relative w-full aspect-[4/3] overflow-hidden bg-[#181818] border border-white/10 cursor-pointer text-left"
                >
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1C1C1C] to-[#121212] p-6 text-center">
                      <Building2 className="w-7 h-7 text-white/40" />
                      <span className="font-display text-lg tracking-wider uppercase text-white/75">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300"
                  />
                </button>

                <div className="mt-5 flex flex-col flex-1">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#8A8A8A] tabular-nums">
                    {project.index}
                  </span>

                  <h3 className="mt-1.5 font-display text-2xl font-light tracking-[0.04em] uppercase text-white">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left hover:text-white/80 transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-[11px] font-normal tracking-[0.16em] uppercase text-[#A3A3A3] tabular-nums">
                    {project.year} <span className="mx-1.5 text-[#555555]">/</span>{' '}
                    {project.location}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/8">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase text-white/85 hover:text-white transition-colors duration-150 cursor-pointer"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
