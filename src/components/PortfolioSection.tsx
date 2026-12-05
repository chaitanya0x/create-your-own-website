import { useState } from 'react';
import { Monitor, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_DEMOS,
  type PortfolioCategory,
  type PortfolioDemoItem,
} from '../data/siteContent';

interface PortfolioSectionProps {
  onSelectProjectType: (websiteType: string) => void;
}

function DemoMockupImage({ item }: { item: PortfolioDemoItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${item.accentGradient} p-6 text-center text-white`}
      >
        <Monitor className="h-10 w-10 text-blue-300" />
        <p className="mt-3 font-display text-base font-semibold">{item.title}</p>
        <p className="mt-1 text-xs text-slate-300">Demo Project Preview</p>
      </div>
    );
  }

  return (
    <img
      src={item.imagePath}
      alt={item.imageAlt}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function PortfolioSection({ onSelectProjectType }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');

  const visibleDemos =
    selectedCategory === 'All'
      ? PORTFOLIO_DEMOS
      : PORTFOLIO_DEMOS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="border-t border-slate-100 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#080E1C]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
              Our Work &amp; Demo Concepts
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl [text-wrap:balance]">
              Websites That Bring Ideas to Life
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Explore sample design architectures we build across industries. All previews
              below are labeled as Demo Projects illustrating our layout and UX standards.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter demo websites by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selectedCategory === category
                    ? 'bg-[#0B1221] text-white dark:bg-blue-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleDemos.map((demo) => (
            <article
              key={demo.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <DemoMockupImage item={demo} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  {/* Unboxed typographic metadata */}
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Demo Project
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{demo.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {demo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {demo.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {demo.highlights.map((highlight, idx) => (
                      <span key={highlight} className="inline-flex items-center gap-3">
                        {idx > 0 && <span aria-hidden="true">/</span>}
                        <span>{highlight}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href="#contact"
                    onClick={() => onSelectProjectType(demo.category)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <span>Build a Similar {demo.category}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
