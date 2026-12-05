import { Mail, Phone, ExternalLink } from 'lucide-react';
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#why-choose-us' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_PROFILES = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sai-chaitanya-2b32b1352?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    label: 'X / Twitter',
    href: 'https://x.com/chaitu_xz',
  },
  {
    label: 'Instagram',
    href: null,
  },
];

export function Footer() {
  return (
    <footer className="bg-[#0B1221] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label="Instant Build home"
              className="inline-block rounded-xl bg-white p-2 shadow-sm transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <img
                src="/assets/aistudio/instant_build_26737806.jpeg"
                alt="Instant Build — Design. Develop. Grow."
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Building Digital Experiences for Growing Businesses.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website Enquiry - Instant Build')}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-blue-500 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span>Mail Us</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="tabular-nums">
                    WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website Enquiry - Instant Build')}`}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white break-all"
                >
                  <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social Profiles */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Social Profiles
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOCIAL_PROFILES.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-xs"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-2 text-slate-400">
                      <span>{item.label}</span>
                      <span className="text-xs text-slate-500">Configure URL</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 Instant Build. All Rights Reserved.</p>
          <p>Modern, functional websites for growing businesses.</p>
        </div>
      </div>
    </footer>
  );
}
