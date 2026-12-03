import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-white/[0.06]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
              04 · TECHNICAL SKILLS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Core Technologies &amp; Exploration Stack
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA]">
              Categorized tools, languages, and frameworks practiced across academic projects and
              independent experimentation.
            </p>
          </motion.div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#111318] border border-[#27272A]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#76FF03] ${
                selectedCategory === 'all'
                  ? 'bg-[#76FF03] text-[#08090D] font-semibold'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#76FF03] ${
                  selectedCategory === category.id
                    ? 'bg-[#76FF03] text-[#08090D] font-semibold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Technology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl border border-[#27272A] bg-[#111318] p-6 flex flex-col justify-between hover:border-white/[0.16] transition-colors duration-200"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-white/[0.06]">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">{category.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-[#76FF03] tabular-nums shrink-0">
                    {String(category.items.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Crisp Architectural Technology Badges (Non-pill rectangular tiles) */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/[0.09] bg-[#08090D] text-xs sm:text-[13px] font-medium text-white/90 hover:border-[#76FF03]/50 hover:text-white transition-colors duration-150"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
