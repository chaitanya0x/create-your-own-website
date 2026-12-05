import {
  Wallet,
  Cpu,
  Globe,
  Smartphone,
  Palette,
  Headphones,
} from 'lucide-react';
import { ADVANTAGES, type AdvantageItem } from '../data/siteContent';

function AdvantageIcon({ name }: { name: AdvantageItem['iconName'] }) {
  const iconClass = 'h-5 w-5';
  switch (name) {
    case 'wallet':
      return <Wallet className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
    case 'smartphone':
      return <Smartphone className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'headphones':
      return <Headphones className={iconClass} />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B1221] via-[#0D172B] to-[#0B1221] py-20 text-white dark:border-t dark:border-slate-800/80 sm:py-24"
    >
      {/* Subtle architectural indigo/blue accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-600/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-indigo-600/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-400">
              Why Instant Build
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Why Businesses Choose Instant Build
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            We focus on clarity, dependable functionality, transparent pricing, and real
            human support from concept to launch.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl border border-slate-800/90 bg-gradient-to-b from-slate-900/85 to-slate-900/45 p-7 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:from-slate-900 hover:to-slate-900/80"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/25 to-indigo-600/20 text-blue-400 border border-blue-500/25 transition-colors group-hover:border-blue-400/50 group-hover:text-blue-300">
                <AdvantageIcon name={item.iconName} />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold tracking-wide text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
