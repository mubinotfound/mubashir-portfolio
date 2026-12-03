import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, FileText, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PERSONAL_BRAND,
  PORTFOLIO_CONFIG,
  PROFESSIONAL_SKILLS_GAINED,
  SKILL_CATEGORIES,
  VERIFIED_PROJECTS,
} from '../data/portfolio';

interface ResumeSectionProps {
  resumeModalOpen: boolean;
  onOpenResumeModal: () => void;
  onCloseResumeModal: () => void;
  onDownloadResume: () => void;
  checkingPdf: boolean;
  pdfMissingNotice: boolean;
}

export function ResumeSection({
  resumeModalOpen,
  onOpenResumeModal,
  onCloseResumeModal,
  onDownloadResume,
  checkingPdf,
  pdfMissingNotice,
}: ResumeSectionProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'projects'>('overview');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseResumeModal();
    };
    if (resumeModalOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resumeModalOpen, onCloseResumeModal]);

  const academicCvProjects = VERIFIED_PROJECTS.filter((p) => p.featured);

  return (
    <section id="resume" className="py-20 sm:py-28 border-b border-[#27272A]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">08 · RESUME</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Curriculum Vitae Overview
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA]">
              Structured overview aligned with my real CV, education, work experience, verified
              projects, certifications, and key strengths.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDownloadResume}
              disabled={checkingPdf}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#76FF03] text-[#08090D] text-sm font-semibold hover:bg-[#8CFF33] disabled:opacity-70 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
            >
              <Download className="w-4 h-4" />
              <span>{checkingPdf ? 'Checking Resume PDF...' : 'Download My Resume'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md border border-[#27272A] bg-[#111318] text-white text-sm font-medium hover:border-white/35 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
            >
              <FileText className="w-4 h-4 text-[#76FF03]" />
              <span>View Full Resume</span>
            </button>
          </div>
        </div>

        {/* Structured Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#27272A] bg-[#111318] overflow-hidden"
        >
          {/* Resume Header & Tabs */}
          <div className="p-6 sm:p-8 border-b border-[#27272A] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                {PORTFOLIO_CONFIG.name}
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                {PORTFOLIO_CONFIG.title} · {PORTFOLIO_CONFIG.location} ·{' '}
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.email}`}
                  className="text-white hover:text-[#76FF03] underline underline-offset-4"
                >
                  {PORTFOLIO_CONFIG.email}
                </a>{' '}
                ·{' '}
                <a
                  href={PORTFOLIO_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#76FF03] underline underline-offset-4"
                >
                  github.com/{PORTFOLIO_CONFIG.githubUsername}
                </a>
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Resume sections"
              className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#08090D] border border-[#27272A] self-start md:self-auto"
            >
              {[
                { id: 'overview', label: 'Summary & Skills' },
                { id: 'experience', label: 'Education & Work' },
                { id: 'projects', label: 'Projects & Certs' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-3 py-2 min-h-[38px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#76FF03] ${
                    activeTab === tab.id
                      ? 'bg-[#111318] text-[#76FF03] border border-[#27272A]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
                      PROFESSIONAL SUMMARY
                    </h4>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {PERSONAL_BRAND.summaryParagraphs[0]} {PERSONAL_BRAND.summaryParagraphs[1]}
                    </p>
                    <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                      {PERSONAL_BRAND.summaryParagraphs[2]}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#27272A]">
                    <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
                      KEY STRENGTHS
                    </h4>
                    <p className="text-sm text-white/90 leading-relaxed">
                      {PROFESSIONAL_SKILLS_GAINED.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#27272A]">
                    <h4 className="text-xs font-mono tracking-wider text-white/75 mb-2">
                      ORIGINAL PDF CV FILE
                    </h4>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      Upload your original CV PDF as{' '}
                      <code className="font-mono text-white/90">
                        public{PORTFOLIO_CONFIG.resumePdfPath}
                      </code>{' '}
                      so &ldquo;Download My Resume&rdquo; serves your exact original document.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-[#27272A] lg:pl-8">
                  <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-4">
                    TECHNICAL SKILLS
                  </h4>
                  <div className="space-y-4">
                    {SKILL_CATEGORIES.map((category) => (
                      <div
                        key={category.id}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-3 border-b border-white/[0.06] last:border-b-0"
                      >
                        <span className="sm:col-span-4 text-xs font-semibold text-white">
                          {category.name}
                        </span>
                        <span className="sm:col-span-8 text-xs sm:text-sm text-[#A1A1AA]">
                          {category.items.join(' · ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-4">
                    EDUCATION
                  </h4>
                  <div className="space-y-5">
                    {EDUCATION_TIMELINE.map((edu) => (
                      <div
                        key={edu.id}
                        className="pb-5 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-white">{edu.degree}</p>
                          <span className="text-xs font-mono text-[#76FF03] tabular-nums">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-xs text-white/85 mt-0.5">
                          {edu.institution}, {edu.location}
                        </p>
                        <p className="text-xs text-[#A1A1AA] mt-1">{edu.highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:border-l lg:border-[#27272A] lg:pl-8">
                  <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-4">
                    PROFESSIONAL EXPERIENCE
                  </h4>
                  <div className="space-y-5">
                    {EXPERIENCE_TIMELINE.map((exp) => (
                      <div
                        key={exp.id}
                        className="pb-5 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-white">
                            {exp.role} — {exp.company}
                          </p>
                          <span className="text-xs font-mono text-[#76FF03] tabular-nums">
                            {exp.duration}
                          </span>
                        </div>
                        <ul className="mt-2 space-y-1 text-xs text-[#A1A1AA]">
                          {exp.responsibilities.map((r) => (
                            <li key={r}>· {r}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-4">
                    FEATURED ACADEMIC &amp; TECHNICAL PROJECTS
                  </h4>
                  <div className="space-y-4">
                    {academicCvProjects.map((proj) => (
                      <div
                        key={proj.id}
                        className="pb-4 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-white">{proj.title}</p>
                          <span className="text-xs text-[#A1A1AA]">{proj.status}</span>
                        </div>
                        <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#27272A] lg:pl-8">
                  <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-4">
                    CERTIFICATIONS
                  </h4>
                  <div className="space-y-4">
                    {CERTIFICATIONS_LIST.map((cert) => (
                      <div
                        key={cert.id}
                        className="pb-4 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                      >
                        <p className="text-sm font-semibold text-white">{cert.title}</p>
                        <p className="text-xs text-white/80 mt-0.5">{cert.provider}</p>
                        <p className="text-xs font-mono text-[#A1A1AA] mt-0.5 tabular-nums">
                          {cert.date}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Full Resume Modal / Print-Ready View */}
      <AnimatePresence>
        {resumeModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onCloseResumeModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="print-only-sheet relative w-full max-w-3xl rounded-2xl border border-[#27272A] bg-[#111318] p-6 sm:p-10 my-auto max-h-[90vh] overflow-y-auto"
            >
              <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#27272A]">
                <div>
                  <h3 id="resume-modal-title" className="font-display text-xl font-bold text-white">
                    Full Curriculum Vitae View
                  </h3>
                  {pdfMissingNotice && (
                    <p className="mt-1 text-xs text-[#76FF03]">
                      Original PDF file not yet uploaded to public{PORTFOLIO_CONFIG.resumePdfPath}
                      . You can print/save this verified CV summary or upload your PDF file directly.
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md bg-[#76FF03] text-[#08090D] text-xs font-semibold hover:bg-[#8CFF33] transition-colors duration-150"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save as PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={onCloseResumeModal}
                    aria-label="Close resume modal"
                    className="w-10 h-10 rounded-md border border-[#27272A] bg-[#08090D] text-white flex items-center justify-center hover:border-[#76FF03] hover:text-[#76FF03] transition-colors duration-150"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-6 space-y-6 text-sm">
                <div className="border-b border-[#27272A] pb-4">
                  <h4 className="font-display text-2xl font-bold text-white print:text-black">
                    {PORTFOLIO_CONFIG.name}
                  </h4>
                  <p className="text-xs text-[#A1A1AA] print:text-neutral-700 mt-1">
                    {PERSONAL_BRAND.mainHeadline}
                  </p>
                  <p className="text-xs text-[#A1A1AA] print:text-neutral-700 mt-1">
                    {PORTFOLIO_CONFIG.location} · {PORTFOLIO_CONFIG.email} ·{' '}
                    {PORTFOLIO_CONFIG.githubUrl} · {PORTFOLIO_CONFIG.linkedinUrl}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-mono tracking-wider text-[#76FF03] print:text-black font-semibold mb-2">
                    EDUCATION
                  </h5>
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.id} className="mb-2.5">
                      <p className="font-semibold text-white print:text-black">
                        {edu.degree} — {edu.institution}, {edu.location} ({edu.period})
                      </p>
                      <p className="text-xs text-[#A1A1AA] print:text-neutral-700">
                        {edu.highlight}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="text-xs font-mono tracking-wider text-[#76FF03] print:text-black font-semibold mb-2">
                    PROFESSIONAL EXPERIENCE
                  </h5>
                  {EXPERIENCE_TIMELINE.map((exp) => (
                    <div key={exp.id} className="mb-3">
                      <p className="font-semibold text-white print:text-black">
                        {exp.role} — {exp.company}, {exp.location} ({exp.duration})
                      </p>
                      <ul className="mt-1 space-y-0.5 text-xs text-[#A1A1AA] print:text-neutral-700">
                        {exp.responsibilities.map((r) => (
                          <li key={r}>• {r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="text-xs font-mono tracking-wider text-[#76FF03] print:text-black font-semibold mb-2">
                    TECHNICAL SKILLS &amp; KEY STRENGTHS
                  </h5>
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-xs text-[#A1A1AA] print:text-neutral-700 mb-1">
                      <strong className="text-white print:text-black">{cat.name}:</strong>{' '}
                      {cat.items.join(', ')}
                    </p>
                  ))}
                  <p className="text-xs text-[#A1A1AA] print:text-neutral-700 mt-2">
                    <strong className="text-white print:text-black">Key Strengths:</strong>{' '}
                    {PROFESSIONAL_SKILLS_GAINED.join(', ')}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-mono tracking-wider text-[#76FF03] print:text-black font-semibold mb-2">
                    CERTIFICATIONS
                  </h5>
                  {CERTIFICATIONS_LIST.map((cert) => (
                    <p key={cert.id} className="text-xs text-[#A1A1AA] print:text-neutral-700 mb-1">
                      <strong className="text-white print:text-black">{cert.title}</strong> —{' '}
                      {cert.provider} ({cert.date})
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
