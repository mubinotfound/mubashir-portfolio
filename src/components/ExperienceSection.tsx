import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROFESSIONAL_SKILLS_GAINED } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-b border-[#27272A]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
            03 · PROFESSIONAL EXPERIENCE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Work Experience &amp; Transferable Skills
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Hands-on professional experience in client communication, lead qualification, quality
            compliance, and operational documentation.
          </p>
        </motion.div>

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[15px] top-2 bottom-2 w-px bg-[#27272A]"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-10 top-6 w-3.5 h-3.5 rounded-sm border ${
                    item.isCurrent
                      ? 'bg-[#76FF03] border-[#76FF03]'
                      : 'bg-[#111318] border-white/35'
                  }`}
                />

                <div className="rounded-xl border border-[#27272A] bg-[#111318] p-6 sm:p-8 hover:border-white/25 transition-colors duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                    <div className="flex flex-wrap items-center gap-2 text-[#A1A1AA]">
                      <span className="font-mono text-white/75">{item.positionNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-mono tabular-nums ${
                          item.isCurrent ? 'font-medium text-[#76FF03]' : 'text-white/85'
                        }`}
                      >
                        {item.duration}
                      </span>
                    </div>
                    <span className="text-[#A1A1AA]">{item.location}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-white/75 mt-1 shrink-0" />
                    <div className="w-full">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-white/85">
                        {item.company}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 border-t border-[#27272A] pt-5">
                        {item.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="text-sm text-[#A1A1AA] leading-relaxed flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 bg-[#76FF03]/85 shrink-0"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Professional Skills Gained */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-xl border border-[#27272A] bg-[#111318] p-6 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#27272A]">
            <h3 className="font-display text-base sm:text-lg font-semibold text-white">
              Professional Skills Gained
            </h3>
            <span className="text-xs font-mono text-[#76FF03]">WORKPLACE COMPETENCIES</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {PROFESSIONAL_SKILLS_GAINED.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center px-3 py-1.5 rounded-md border border-[#27272A] bg-[#08090D] text-xs sm:text-[13px] font-medium text-white/90"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
