import { useState } from 'react';
import { Globe, Smartphone, ShieldCheck, Layers } from 'lucide-react';

interface PreviewTheme {
  id: 'business' | 'restaurant' | 'store';
  label: string;
  domain: string;
  brand: string;
  headline: string;
  cta: string;
  accentBg: string;
  heroGradient: string;
  cards: [string, string, string];
}

const PREVIEW_THEMES: PreviewTheme[] = [
  {
    id: 'business',
    label: 'Business',
    domain: 'yourbusiness.com',
    brand: 'Northstar Advisory',
    headline: 'Trusted Financial & Tax Guidance',
    cta: 'Book Consultation',
    accentBg: 'bg-blue-600',
    heroGradient: 'from-[#0B1221] via-slate-900 to-blue-950',
    cards: ['Tax Strategy', 'Audit Prep', 'Payroll Setup'],
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    domain: 'cedarbistro.com',
    brand: 'Cedar Kitchen',
    headline: 'Seasonal Dishes & Table Bookings',
    cta: 'Reserve Table',
    accentBg: 'bg-indigo-600',
    heroGradient: 'from-[#0B1221] via-indigo-950 to-slate-900',
    cards: ['Dinner Menu', 'Chef Specials', 'Private Dining'],
  },
  {
    id: 'store',
    label: 'E-Commerce',
    domain: 'oakandlinen.com',
    brand: 'Oak & Linen',
    headline: 'Handcrafted Home Goods Online',
    cta: 'Shop Collection',
    accentBg: 'bg-blue-700',
    heroGradient: 'from-slate-950 via-[#0B1221] to-indigo-950',
    cards: ['Ceramics', 'Tableware', 'Express Cart'],
  },
];

export function HeroDeviceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PREVIEW_THEMES[activeIndex];

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Subtle architectural backdrop gradient */}
      <div
        aria-hidden="true"
        className="animate-gradient-shift absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-indigo-500/12 to-slate-200/40 dark:from-blue-600/20 dark:via-indigo-500/15 dark:to-slate-900/20 blur-2xl"
      />

      {/* Interactive preview selector strip */}
      <div className="relative mb-4 flex flex-col gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 backdrop-blur-md shadow-xs dark:border-slate-800 dark:bg-slate-900/90 sm:flex-row sm:items-center sm:justify-between sm:py-2">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">
          Synchronized Device Preview
        </span>
        <div className="flex items-center justify-between gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 sm:justify-start">
          {PREVIEW_THEMES.map((theme, idx) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`flex-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-none ${
                idx === activeIndex
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>

      {/* Laptop + Mobile synchronized visual */}
      <div className="relative pb-6 sm:pb-8">
        {/* Laptop Mockup */}
        <div className="relative rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-900 to-[#0B1221] p-2.5 shadow-2xl shadow-slate-900/20 dark:shadow-black/50 sm:p-3.5">
          {/* Laptop Browser Top Bar */}
          <div className="mb-2.5 flex items-center justify-between rounded-lg bg-slate-900/90 px-3 py-2 border border-slate-800">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-slate-950 px-3 py-1 text-[11px] font-mono text-slate-300 border border-slate-800">
              <Globe className="h-3 w-3 text-blue-400" />
              <span>https://{current.domain}</span>
            </div>
            <div className="w-10" aria-hidden="true" />
          </div>

          {/* Laptop Website Viewport */}
          <div className="overflow-hidden rounded-xl bg-white">
            {/* Simulated site navbar */}
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-5">
              <span className="font-display text-xs font-bold tracking-tight text-slate-900 sm:text-sm">
                {current.brand}
              </span>
              <div className="hidden sm:flex items-center gap-4 text-[11px] font-medium text-slate-500">
                <span>Home</span>
                <span>Services</span>
                <span>About</span>
                <span>Contact</span>
              </div>
              <span
                className={`rounded-md ${current.accentBg} px-2.5 py-1 text-[10px] font-semibold text-white whitespace-nowrap`}
              >
                {current.cta}
              </span>
            </div>

            {/* Simulated site hero */}
            <div
              className={`bg-gradient-to-br ${current.heroGradient} px-4 py-6 text-white sm:px-6 sm:py-8`}
            >
              <p className="text-[10px] font-medium uppercase tracking-wider text-blue-300">
                Custom Website Architecture
              </p>
              <p className="mt-1.5 max-w-xs font-display text-base font-bold leading-snug text-white sm:text-lg">
                {current.headline}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span
                  className={`inline-block rounded-md ${current.accentBg} px-3 py-1.5 text-[11px] font-semibold text-white`}
                >
                  {current.cta}
                </span>
                <span className="inline-block rounded-md border border-slate-700 px-3 py-1.5 text-[11px] font-medium text-slate-200">
                  Learn More
                </span>
              </div>
            </div>

            {/* Simulated site feature row */}
            <div className="grid grid-cols-3 gap-2.5 bg-slate-50 p-3.5 sm:gap-3 sm:p-4">
              {current.cards.map((cardTitle, i) => (
                <div
                  key={cardTitle}
                  className="rounded-lg border border-slate-200/80 bg-white p-2.5 sm:p-3"
                >
                  <div className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <Layers className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-[11px] font-semibold text-slate-900 truncate">
                    {cardTitle}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">Module 0{i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Smartphone Mockup */}
        <div className="animate-float-slow absolute -bottom-1 right-2 w-40 rounded-2xl border-2 border-slate-700 bg-[#0B1221] p-1.5 shadow-2xl sm:right-4 sm:w-48 sm:p-2">
          <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-slate-700" aria-hidden="true" />
          <div className="overflow-hidden rounded-xl bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 px-2.5 py-2">
              <span className="font-display text-[10px] font-bold text-slate-900 truncate">
                {current.brand}
              </span>
              <span className="h-1.5 w-3 rounded-xs bg-slate-300" aria-hidden="true" />
            </div>
            <div className={`bg-gradient-to-br ${current.heroGradient} px-2.5 py-3 text-white`}>
              <p className="font-display text-[11px] font-bold leading-tight">
                {current.headline}
              </p>
              <span
                className={`mt-2 inline-block rounded ${current.accentBg} px-2 py-1 text-[9px] font-semibold text-white`}
              >
                {current.cta}
              </span>
            </div>
            <div className="space-y-1.5 bg-slate-50 p-2">
              {current.cards.slice(0, 2).map((cardTitle) => (
                <div
                  key={cardTitle}
                  className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-2 py-1.5"
                >
                  <span className="text-[9px] font-semibold text-slate-800 truncate">
                    {cardTitle}
                  </span>
                  <span className="text-[9px] text-blue-600 font-medium">View</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Clean non-overlapping device feature strip below showcase */}
      <div className="relative mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-xs backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            <Smartphone className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              Mobile &amp; Desktop Sync
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Responsive across every screen
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-xs backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              Domain Benefits Included
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Eligible package terms
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
