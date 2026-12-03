import { motion } from 'motion/react';
import {
  ABOUT_EXISTING_FOUNDATIONS,
  ABOUT_EXPLORING_AREAS,
  PERSONAL_BRAND,
} from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#27272A]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column: Professional Summary & Journey */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">01 · ABOUT ME</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Software Engineering Foundation &amp; Practical Exploration
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed">
              {PERSONAL_BRAND.summaryParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Clear Distinction Between Existing Foundations vs Exploring Areas */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Card 1: Existing Experience & Academic Foundations */}
            <div className="rounded-xl border border-[#27272A] bg-[#111318] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#27272A]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Existing Skills &amp; Academic Foundations
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    Verified coursework, projects, and workplace practice
                  </p>
                </div>
                <span className="text-xs font-mono text-[#76FF03]">CURRENT BASELINE</span>
              </div>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {ABOUT_EXISTING_FOUNDATIONS.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-white/90 leading-relaxed flex items-start gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#76FF03] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: Career & Learning Areas Being Explored */}
            <div className="rounded-xl border border-[#27272A] bg-[#111318] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#27272A]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Career Interests &amp; Active Exploration
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    Domains I am actively studying and preparing to grow into
                  </p>
                </div>
                <span className="text-xs font-mono text-[#A1A1AA] tabular-nums">
                  {ABOUT_EXPLORING_AREAS.length} INTERESTS
                </span>
              </div>

              <div className="mt-4 divide-y divide-white/[0.06]">
                {ABOUT_EXPLORING_AREAS.map((area, idx) => (
                  <div
                    key={area.name}
                    className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#76FF03] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-white">{area.name}</span>
                    </div>
                    <span className="text-xs sm:text-[13px] text-[#A1A1AA] sm:text-right">
                      {area.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
