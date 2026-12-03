import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Download, Mail, User } from 'lucide-react';
import { PERSONAL_BRAND, PORTFOLIO_CONFIG, PROFILE_IMAGE_PATH } from '../data/portfolio';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const gridOpacity = useTransform(scrollYProgress, [0, 1], [0.75, 0.2]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden border-b border-[#27272A]"
    >
      {/* Subtle architectural grid & animated ambient green gradient */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: gridOpacity }}
        className="pointer-events-none absolute inset-0 bg-tech-grid"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.05, 0.09, 0.05],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-44 right-0 w-[680px] h-[680px] rounded-full bg-[#76FF03] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[480px] h-[480px] rounded-full bg-white/[0.025] blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Quiet unboxed availability & location indicator */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-wide text-[#A1A1AA] mb-5"
              >
                <span className="text-[#76FF03] font-semibold">{PERSONAL_BRAND.availability}</span>
                <span className="mx-2 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span>{PORTFOLIO_CONFIG.location}</span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs sm:text-sm tracking-[0.18em] text-white/80 mb-3"
              >
                {PERSONAL_BRAND.brandHeading}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance leading-[1.08]"
              >
                {PERSONAL_BRAND.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-lg sm:text-xl font-medium text-white/95 text-balance max-w-2xl"
              >
                &ldquo;{PERSONAL_BRAND.tagline}&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 text-sm sm:text-base font-medium text-[#76FF03]/90"
              >
                {PERSONAL_BRAND.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed max-w-[65ch]"
              >
                {PERSONAL_BRAND.heroDescription}
              </motion.p>
            </div>

            {/* Required 3 Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#76FF03] text-[#08090D] text-sm font-semibold hover:bg-[#8CFF33] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#111318] border border-[#27272A] text-white text-sm font-medium hover:border-white/35 hover:bg-[#161922] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
              >
                <Download className="w-4 h-4 text-[#76FF03]" />
                <span>Download My CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md border border-[#27272A] text-[#A1A1AA] text-sm font-medium hover:text-white hover:border-white/30 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: portraitY }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[340px] lg:h-full rounded-2xl overflow-hidden border border-[#27272A] bg-[#111318]">
              {!imageError ? (
                <img
                  src={PROFILE_IMAGE_PATH}
                  alt="Muhammad Mubashir — Software Engineering Student at SMIU Karachi"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center aspect-square lg:aspect-auto"
                />
              ) : (
                <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center bg-gradient-to-br from-[#111318] to-[#08090D] p-8 text-center">
                  <User className="w-12 h-12 text-[#76FF03]/70 mb-3" />
                  <p className="font-display text-lg font-semibold text-white">
                    {PERSONAL_BRAND.name}
                  </p>
                  <p className="text-sm text-[#A1A1AA] mt-1">{PORTFOLIO_CONFIG.brand}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#76FF03] tracking-wider">
                    BACHELOR OF SOFTWARE ENGINEERING
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {PORTFOLIO_CONFIG.university}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Architectural Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#27272A] rounded-xl bg-[#111318]/85 divide-y sm:divide-y-0 sm:divide-x divide-[#27272A]"
        >
          {PERSONAL_BRAND.heroSummaryStrip.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <p className="text-xs text-[#A1A1AA] font-medium">{item.label}</p>
              <p className="mt-1.5 text-sm sm:text-base font-semibold text-white tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
