import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export function ContactSection() {
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const cleanWhatsapp = PORTFOLIO_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  const hasWhatsapp = cleanWhatsapp.length > 0;

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setNotice(`${label}: ${value}`);
    }
  };

  const handleWhatsappPlaceholder = () => {
    setNotice(
      'Direct WhatsApp link is configurable and kept private until you add your WhatsApp number to whatsappNumber in src/data/portfolio.ts.'
    );
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">09 · CONTACT</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Open for Internships, Collaborations &amp; Opportunities
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed">
              Reach out directly for Software Engineering, AI &amp; Machine Learning, Data
              Analytics, Cybersecurity, IT, or Cloud internship opportunities.
            </p>

            <div className="mt-8 rounded-xl border border-[#27272A] bg-[#111318] divide-y divide-[#27272A]">
              <div className="p-4 sm:px-5 flex items-center justify-between gap-4">
                <span className="text-xs text-[#A1A1AA]">Name</span>
                <span className="text-sm font-medium text-white">{PORTFOLIO_CONFIG.name}</span>
              </div>
              <div className="p-4 sm:px-5 flex items-center justify-between gap-4">
                <span className="text-xs text-[#A1A1AA]">Location</span>
                <span className="text-sm font-medium text-white">{PORTFOLIO_CONFIG.location}</span>
              </div>
              <div className="p-4 sm:px-5 flex items-center justify-between gap-4">
                <span className="text-xs text-[#A1A1AA]">Email</span>
                <div className="flex items-center gap-2 min-w-0">
                  <a
                    href={`mailto:${PORTFOLIO_CONFIG.email}`}
                    className="text-sm font-medium text-[#76FF03] hover:underline underline-offset-4 truncate"
                  >
                    {PORTFOLIO_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PORTFOLIO_CONFIG.email)}
                    aria-label="Copy email address"
                    className="p-1.5 rounded border border-[#27272A] text-[#A1A1AA] hover:text-white hover:border-white/30 transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-[#76FF03]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Verified Contact Channels & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-[#27272A] bg-[#111318] p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-white">
              Direct Contact Channels
            </h3>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">
              Connect via email, LinkedIn, or GitHub below. WhatsApp remains configurable and
              private until explicitly published.
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-lg border border-[#27272A] bg-[#08090D] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#A1A1AA]">Professional Email</span>
                <span className="text-xs sm:text-sm font-mono text-white/90">
                  {PORTFOLIO_CONFIG.email}
                </span>
              </div>

              <div className="rounded-lg border border-[#27272A] bg-[#08090D] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#A1A1AA]">LinkedIn</span>
                <span className="text-xs sm:text-sm font-mono text-white/90 truncate">
                  {PORTFOLIO_CONFIG.linkedinUrl}
                </span>
              </div>

              <div className="rounded-lg border border-[#27272A] bg-[#08090D] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#A1A1AA]">GitHub</span>
                <span className="text-xs sm:text-sm font-mono text-white/90 truncate">
                  {PORTFOLIO_CONFIG.githubUrl}
                </span>
              </div>

              <div className="rounded-lg border border-[#27272A] bg-[#08090D] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#A1A1AA]">WhatsApp</span>
                <span className="text-xs sm:text-sm font-mono text-[#A1A1AA]">
                  {hasWhatsapp
                    ? 'Direct WhatsApp link active'
                    : 'Private (Configurable in portfolio.ts)'}
                </span>
              </div>
            </div>

            {/* 4 Functional Contact Buttons */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}?subject=Internship%20/%20Portfolio%20Inquiry`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#76FF03] text-[#08090D] text-sm font-semibold hover:bg-[#8CFF33] transition-colors duration-150 whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
              </a>

              <a
                href={PORTFOLIO_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#08090D] border border-[#27272A] text-white text-sm font-medium hover:border-[#76FF03] transition-colors duration-150 whitespace-nowrap"
              >
                <Linkedin className="w-4 h-4 text-[#76FF03]" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
              </a>

              <a
                href={PORTFOLIO_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#08090D] border border-[#27272A] text-white text-sm font-medium hover:border-[#76FF03] transition-colors duration-150 whitespace-nowrap"
              >
                <Github className="w-4 h-4 text-[#76FF03]" />
                <span>View GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
              </a>

              {hasWhatsapp ? (
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#08090D] border border-[#27272A] text-white text-sm font-medium hover:border-[#76FF03] transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#76FF03]" />
                  <span>WhatsApp Me</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleWhatsappPlaceholder}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#08090D] border border-[#27272A] text-white text-sm font-medium hover:border-[#76FF03]/60 transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#76FF03]" />
                  <span>WhatsApp Me</span>
                </button>
              )}
            </div>

            {notice && (
              <div
                role="status"
                className="mt-5 rounded-lg border border-[#76FF03]/30 bg-[#08090D] px-4 py-3 text-xs text-[#A1A1AA] leading-relaxed"
              >
                {notice}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
