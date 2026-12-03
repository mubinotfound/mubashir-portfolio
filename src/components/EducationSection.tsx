import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28 border-b border-[#27272A]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">02 · EDUCATION</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Academic Timeline
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Formal academic progression from secondary science education through my Bachelor of
            Software Engineering degree at SMIU.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[15px] top-2 bottom-2 w-px bg-[#27272A]"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((item, idx) => (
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
                    idx === 0
                      ? 'bg-[#76FF03] border-[#76FF03]'
                      : 'bg-[#111318] border-white/35'
                  }`}
                />

                <div className="rounded-xl border border-[#27272A] bg-[#111318] p-6 sm:p-8 hover:border-white/25 transition-colors duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA] mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-medium text-[#76FF03] tabular-nums">
                        {item.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-white/90 font-medium">{item.highlight}</span>
                    </div>
                    <span>{item.location}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-white/75 mt-1 shrink-0" />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-white/85">
                        {item.institution}
                      </p>
                      <p className="mt-3 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed max-w-[68ch]">
                        {item.details}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
