import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsAndGoalsSection } from './components/CertificationsAndGoalsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PORTFOLIO_CONFIG } from './data/portfolio';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [checkingPdf, setCheckingPdf] = useState(false);
  const [pdfMissingNotice, setPdfMissingNotice] = useState(false);

  const handleDownloadResume = async () => {
    setCheckingPdf(true);
    setPdfMissingNotice(false);
    try {
      const response = await fetch(PORTFOLIO_CONFIG.resumePdfPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = PORTFOLIO_CONFIG.resumePdfPath;
        link.download = 'Muhammad_Mubashir_CV.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
      setPdfMissingNotice(true);
      setResumeModalOpen(true);
    } catch {
      setPdfMissingNotice(true);
      setResumeModalOpen(true);
    } finally {
      setCheckingPdf(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090D] text-white flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection onDownloadResume={handleDownloadResume} />
          <AboutSection />
          <EducationSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsAndGoalsSection />
          <ResumeSection
            resumeModalOpen={resumeModalOpen}
            onOpenResumeModal={() => {
              setPdfMissingNotice(false);
              setResumeModalOpen(true);
            }}
            onCloseResumeModal={() => setResumeModalOpen(false)}
            onDownloadResume={handleDownloadResume}
            checkingPdf={checkingPdf}
            pdfMissingNotice={pdfMissingNotice}
          />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
