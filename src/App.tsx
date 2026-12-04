import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import StudioAbout from './components/StudioAbout';
import JournalSection from './components/JournalSection';
import ContactBanner from './components/ContactBanner';
import Footer from './components/Footer';
import { InquiryModal, JournalModal, ProjectDetailModal } from './components/Modals';
import { JournalEntry, PROJECTS, ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('');

  const handleExploreProjects = () => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProjectById = (projectId: string) => {
    const match = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];
    setSelectedProject(match);
  };

  const handlePrevProject = () => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIdx]);
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  const handleInquireFromProject = (projectTitle: string) => {
    setSelectedProject(null);
    setInquirySubject(projectTitle);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans">
      <Navbar
        onOpenInquiry={() => {
          setInquirySubject('');
          setInquiryOpen(true);
        }}
      />

      <main>
        <Hero
          onExploreProjects={handleExploreProjects}
          onSelectProjectById={handleSelectProjectById}
        />

        <SelectedWork onSelectProject={setSelectedProject} />

        <StudioAbout />

        <JournalSection onSelectEntry={setSelectedJournal} />

        <ContactBanner
          onStartProject={() => {
            setInquirySubject('');
            setInquiryOpen(true);
          }}
        />
      </main>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onInquire={handleInquireFromProject}
      />

      <JournalModal
        entry={selectedJournal}
        onClose={() => setSelectedJournal(null)}
      />

      <InquiryModal
        open={inquiryOpen}
        defaultSubject={inquirySubject}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
