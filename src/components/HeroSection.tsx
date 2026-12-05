import { Check, ArrowRight, Mail } from 'lucide-react';
import { HeroDeviceShowcase } from './HeroDeviceShowcase';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACT_EMAIL, buildWhatsAppUrl } from '../utils/whatsapp';

const HERO_BENEFITS = [
  'Affordable Pricing',
  'Fully Functional Websites',
  'Mobile Responsive',
  'Domain Benefits Included',
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-12 pb-20 dark:from-[#060A13] dark:via-[#080E1C] dark:to-[#0B1221] sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural grid with radial fade mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:26px_26px] opacity-45 dark:opacity-25 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
      />
      {/* Soft top-right ambient cobalt/indigo glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[520px] rounded-full bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-transparent blur-3xl dark:from-blue-600/20 dark:via-indigo-600/15"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition & Actions */}
          <div className="lg:col-span-6">
            <p className="inline-block rounded-md bg-blue-600/10 px-3 py-1.5 text-sm font-extrabold tracking-wide text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 sm:text-base">
              Web Development for Growing Businesses
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight [text-wrap:balance]">
              <span className="bg-gradient-to-r from-[#0B1221] via-blue-700 to-indigo-600 bg-clip-text text-transparent dark:from-white dark:via-blue-300 dark:to-indigo-300">
                Your Business Deserves a Website. Let&apos;s Build It.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              We create powerful, professional and fully functional websites for businesses at
              prices that make sense. Take your business online with Instant Build.
            </p>

            {/* Benefit highlights */}
            <ul
              aria-label="Key benefits"
              className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2"
            >
              {HERO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 ring-1 ring-blue-600/15 dark:bg-blue-500/15 dark:text-blue-400 dark:ring-blue-400/25">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-150 hover:from-blue-700 hover:to-indigo-700 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Get Your Website</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
              >
                Explore Our Services
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/25 bg-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-800 transition-all duration-150 hover:bg-emerald-100 dark:border-emerald-700/60 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website Development Enquiry - Instant Build')}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-600/20 bg-blue-50/70 px-4 py-3.5 text-sm font-semibold text-blue-700 transition-all duration-150 hover:bg-blue-100/80 dark:border-blue-700/60 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Mail Us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Synchronized Multi-Device Animated Showcase */}
          <div className="lg:col-span-6">
            <HeroDeviceShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
