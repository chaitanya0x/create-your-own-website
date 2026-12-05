import {
  Building2,
  ShoppingBag,
  Briefcase,
  UtensilsCrossed,
  Rocket,
  Code2,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (websiteType: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5';
  switch (name) {
    case 'building':
      return <Building2 className={iconClass} />;
    case 'shopping-bag':
      return <ShoppingBag className={iconClass} />;
    case 'briefcase':
      return <Briefcase className={iconClass} />;
    case 'utensils':
      return <UtensilsCrossed className={iconClass} />;
    case 'rocket':
      return <Rocket className={iconClass} />;
    case 'code':
      return <Code2 className={iconClass} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-t border-slate-100 bg-white py-20 dark:border-slate-800/80 dark:bg-[#060A13] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            Our Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl [text-wrap:balance]">
            What We Build For Your Business
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Every business has different goals. We design and engineer websites tailored to your
            industry, customers, and budget.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50/70 to-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_14px_34px_-14px_rgba(37,99,235,0.22)] dark:border-slate-800 dark:from-slate-900/90 dark:to-[#0B1221] dark:hover:border-blue-500/60 dark:hover:shadow-[0_14px_34px_-14px_rgba(59,130,246,0.28)]"
            >
              {/* Subtle top highlight on hover */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 shadow-xs transition-all duration-200 group-hover:border-blue-600 group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white dark:border-blue-800/50 dark:from-blue-950 dark:to-indigo-950 dark:text-blue-400">
                    <ServiceIcon name={service.iconName} />
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.websiteTypeValue)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-indigo-700 dark:text-blue-400 dark:hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xs"
                >
                  <span>Request This Website</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
