import { PERSONAL_BRAND, PORTFOLIO_CONFIG } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const cleanWhatsapp = PORTFOLIO_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <footer className="no-print border-t border-[#27272A] bg-[#08090D] py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-display text-base font-semibold text-white">
              {PORTFOLIO_CONFIG.name} | {PORTFOLIO_CONFIG.brand}
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
              {PERSONAL_BRAND.finalStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#A1A1AA] shrink-0">
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#76FF03] transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#76FF03] transition-colors duration-150"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="hover:text-[#76FF03] transition-colors duration-150"
            >
              Email
            </a>
            {cleanWhatsapp && (
              <a
                href={`https://wa.me/${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#76FF03] transition-colors duration-150"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <p className="tabular-nums">
            &copy; {currentYear} {PORTFOLIO_CONFIG.name} ({PORTFOLIO_CONFIG.portfolioBrand}). All
            rights reserved.
          </p>
          <p>{PORTFOLIO_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
}
