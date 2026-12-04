import { useEffect, useState, FormEvent } from 'react';
import { X, ArrowLeft, ArrowRight, Check, Mail } from 'lucide-react';
import { JournalEntry, ProjectItem, STUDIO_EMAIL } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (projectTitle: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onPrev,
  onNext,
  onInquire,
}: ProjectModalProps) {
  const [activeViewIdx, setActiveViewIdx] = useState(0);

  useEffect(() => {
    setActiveViewIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const activeView = project.gallery[activeViewIdx] ?? project.gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-[#141414] border border-white/15 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#9E9E9E] tabular-nums">
            <span>Case Study {project.index}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="w-10 h-10 flex items-center justify-center border border-white/15 text-white/80 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="w-10 h-10 flex items-center justify-center border border-white/15 text-white/80 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Media Gallery + Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 bg-[#0B0B0B] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[280px] overflow-hidden">
              <img
                src={activeView ? activeView.image : project.image}
                alt={activeView ? `${project.title} — ${activeView.label}` : project.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  activeView?.cropClass ?? 'object-center'
                }`}
              />
              {activeView && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-6 py-4">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-white/75">
                    {activeView.label}
                  </p>
                  <p className="mt-1 text-xs text-[#D4D4D4]">{activeView.caption}</p>
                </div>
              )}
            </div>

            {/* Additional Gallery Photographs Strip */}
            <div className="p-4 bg-[#111111] border-t border-white/10 grid grid-cols-3 gap-3">
              {project.gallery.map((view, idx) => {
                const isSelected = idx === activeViewIdx;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveViewIdx(idx)}
                    aria-label={`View ${view.label}`}
                    aria-pressed={isSelected}
                    className={`group relative overflow-hidden border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-white'
                        : 'border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#181818]">
                      <img
                        src={view.image}
                        alt={view.label}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          view.cropClass ?? 'object-center'
                        }`}
                      />
                    </div>
                    <div className="px-2.5 py-1.5 bg-[#141414]">
                      <span className="block text-[10px] tracking-[0.14em] uppercase text-white/90 truncate">
                        0{idx + 1}. {view.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-3xl md:text-4xl font-light tracking-[0.04em] uppercase text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-[#9E9E9E] tabular-nums">
                  {project.year} / {project.location}
                </p>
              </div>

              <div>
                <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#8E8E8E]">
                  Architectural Concept
                </h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-white/95">
                  {project.concept}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#8E8E8E]">
                  Project Overview
                </h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-[#D4D4D4]">
                  {project.summary}
                </p>
                <div className="mt-3 space-y-3 text-[13px] leading-[1.7] text-[#B3B3B3]">
                  {project.narrative.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Specification Grid */}
            <div className="pt-5 border-t border-white/10 space-y-4">
              <dl className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                    Floor Area
                  </dt>
                  <dd className="mt-1 text-white tabular-nums">{project.area}</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                    Commission
                  </dt>
                  <dd className="mt-1 text-white">{project.client}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[10px] tracking-[0.18em] uppercase text-[#8A8A8A]">
                    Material Palette
                  </dt>
                  <dd className="mt-1 text-[#CCCCCC]">{project.materiality}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onInquire(project.title)}
                className="w-full py-3.5 border border-white/45 text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
              >
                Request Similar Commission
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface JournalModalProps {
  entry: JournalEntry | null;
  onClose: () => void;
}

export function JournalModal({ entry, onClose }: JournalModalProps) {
  useEffect(() => {
    if (!entry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="journal-modal-title"
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#141414] border border-white/15 p-6 md:p-10 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#9E9E9E] tabular-nums">
            {entry.date} <span className="mx-1.5">·</span> {entry.category}{' '}
            <span className="mx-1.5">·</span> {entry.readTime}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close essay"
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2
          id="journal-modal-title"
          className="mt-6 font-display text-3xl md:text-4xl font-light tracking-[0.03em] uppercase text-white leading-tight text-balance"
        >
          {entry.title}
        </h2>

        <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-[#CCCCCC]">
          {entry.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

interface InquiryModalProps {
  open: boolean;
  defaultSubject?: string;
  onClose: () => void;
}

export function InquiryModal({
  open,
  defaultSubject = '',
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [typology, setTypology] = useState('Private Residence');
  const [location, setLocation] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultSubject) {
      setBrief(`Inquiry regarding a commission inspired by ${defaultSubject}.`);
    }
  }, [defaultSubject]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setLocation('');
    setBrief('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl bg-[#141414] border border-white/15 p-6 md:p-10 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#9E9E9E]">
              Commission Brief
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1.5 font-display text-3xl font-light tracking-[0.04em] uppercase text-white"
            >
              Start a Project
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close inquiry modal"
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-5">
            <div className="mx-auto w-12 h-12 border border-white/30 flex items-center justify-center text-white">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-display text-2xl font-light uppercase tracking-wider text-white">
              Brief Received
            </h3>
            <p className="text-sm text-[#BDBDBD] max-w-md mx-auto leading-relaxed">
              Thank you, {name || 'Client'}. Your project outline has been prepared. You
              can also send drawings or site documents directly to{' '}
              <a
                href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                  `Project Inquiry — ${typology} (${location || 'New Site'})`
                )}&body=${encodeURIComponent(brief)}`}
                className="text-white underline underline-offset-4"
              >
                {STUDIO_EMAIL}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-6 py-3 border border-white/45 text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#9E9E9E] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ayesha Khan"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-white/60 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#9E9E9E] mb-2"
                >
                  Email Address
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-white/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-typology"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#9E9E9E] mb-2"
                >
                  Project Typology
                </label>
                <select
                  id="inq-typology"
                  value={typology}
                  onChange={(e) => setTypology(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-white/60 focus:outline-none"
                >
                  <option value="Private Residence">Private Residence</option>
                  <option value="Urban House">Urban House</option>
                  <option value="Cultural / Civic Space">Cultural / Civic Space</option>
                  <option value="Masterplan / Pavilion">Masterplan / Pavilion</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="inq-location"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#9E9E9E] mb-2"
                >
                  Site Location
                </label>
                <input
                  id="inq-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Lahore / Islamabad / Dubai"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-white/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inq-brief"
                className="block text-[10px] tracking-[0.18em] uppercase text-[#9E9E9E] mb-2"
              >
                Architectural Scope &amp; Timeline
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share site dimensions, target floor area, and desired schedule..."
                className="w-full bg-[#1C1C1C] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-white/60 focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#A3A3A3] hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Direct: {STUDIO_EMAIL}</span>
              </a>

              <button
                type="submit"
                className="px-6 py-3.5 border border-white/50 bg-white text-[#111111] text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-transparent hover:text-white transition-colors cursor-pointer"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
