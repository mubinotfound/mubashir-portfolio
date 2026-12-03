import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Compass } from 'lucide-react';
import { CAREER_INTERESTS, CERTIFICATIONS_LIST } from '../data/portfolio';

export function CertificationsAndGoalsSection() {
  const [selectedInterestId, setSelectedInterestId] = useState<string>(CAREER_INTERESTS[0].id);

  const activeInterest =
    CAREER_INTERESTS.find((item) => item.id === selectedInterestId) || CAREER_INTERESTS[0];

  return (
    <>
      {/* Section 06: Certifications */}
      <section id="certifications" className="py-20 sm:py-28 border-b border-[#27272A]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-12"
          >
            <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
              06 · CERTIFICATIONS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Verified Coursework &amp; Certificates
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA]">
              Completed foundational certifications in Large Language Models, Machine Learning, and
              Python programming.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS_LIST.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-[#27272A] bg-[#111318] p-6 sm:p-7 flex flex-col justify-between hover:border-white/25 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA] mb-4">
                    <span className="font-mono text-[#76FF03]">{cert.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-white/85">{cert.date}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#76FF03] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm font-medium text-white/85">
                        {cert.provider}
                      </p>
                      <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">{cert.focus}</p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07: Career Interests — "Where I'm Heading Next" */}
      <section id="career-interests" className="py-20 sm:py-28 border-b border-[#27272A]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
                07 · CAREER INTERESTS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Where I&apos;m Heading Next
              </h2>
              <p className="mt-3 text-base text-[#A1A1AA]">
                Active learning interests and long-term career goals I am pursuing alongside my
                Software Engineering degree — presented transparently as growth areas, not
                established expertise.
              </p>
            </motion.div>

            {/* Interactive Spotlight Readout */}
            <div className="rounded-xl border border-[#27272A] bg-[#111318] px-5 py-4 max-w-md">
              <p className="text-[11px] font-mono text-[#76FF03] tracking-wider">
                ACTIVE EXPLORATION FOCUS · {activeInterest.domain.toUpperCase()}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{activeInterest.title}</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">{activeInterest.explorationFocus}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAREER_INTERESTS.map((interest, idx) => {
              const isSelected = interest.id === selectedInterestId;
              return (
                <motion.button
                  key={interest.id}
                  type="button"
                  onClick={() => setSelectedInterestId(interest.id)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`text-left rounded-xl border p-6 flex flex-col justify-between transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#76FF03] ${
                    isSelected
                      ? 'border-[#76FF03] bg-[#111318]'
                      : 'border-[#27272A] bg-[#111318] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono text-[#76FF03]">{interest.domain}</span>
                      <Compass
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#76FF03]' : 'text-white/45'
                        }`}
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {interest.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-white/[0.06] text-xs text-[#A1A1AA]">
                    Learning Interest &amp; Career Goal
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
