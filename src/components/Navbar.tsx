import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_CONFIG } from '../data/portfolio';

export function Navbar() {
  const [activeHref, setActiveHref] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = [...NAV_ITEMS.map((item) => item.href.slice(1)), 'contact'];
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveHref(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#08090D]/92 backdrop-blur-md border-b border-[#27272A]'
          : 'bg-[#08090D]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76FF03]"
        >
          {PORTFOLIO_CONFIG.logoText}
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76FF03] ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#76FF03]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden xl:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#08090D] bg-[#76FF03] rounded-md hover:bg-[#8CFF33] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#27272A] bg-[#111318] text-white hover:border-white/30 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76FF03]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden border-b border-[#27272A] bg-[#08090D]/98 backdrop-blur-lg max-h-[82vh] overflow-y-auto"
          >
            <div className="mx-auto max-w-[1280px] px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`min-h-[44px] px-3 flex items-center justify-between rounded-md text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#111318] text-[#76FF03]'
                        : 'text-[#A1A1AA] hover:text-white hover:bg-[#111318]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="sm:col-span-2 mt-2 min-h-[44px] px-4 flex items-center justify-center rounded-md bg-[#76FF03] text-[#08090D] text-sm font-semibold hover:bg-[#8CFF33] transition-colors duration-150"
              >
                Contact Me
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
