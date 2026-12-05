import { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/siteContent';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (revealed) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <section
      ref={sectionRef}
      id="our-process"
      className="bg-gradient-to-b from-slate-50 to-white py-20 sm:py-24 dark:border-t dark:border-slate-800/80 dark:from-[#060A13] dark:to-[#080E1C]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            How It Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl [text-wrap:balance]">
            Get Your Business Online in 4 Simple Steps
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            A clear, transparent workflow from your first message to launching your live
            business website.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop horizontal gradient connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-200 via-indigo-300 to-blue-200 dark:from-blue-900 dark:via-indigo-800 dark:to-blue-900"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                style={{
                  transitionDelay: `${idx * 75}ms`,
                }}
                className={`relative flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-500 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-blue-500/50 motion-reduce:transition-none ${
                  revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1221] to-blue-950 font-mono text-sm font-semibold text-white tabular-nums ring-4 ring-white shadow-sm dark:from-blue-600 dark:to-indigo-600 dark:ring-[#060A13]">
                    {item.step}
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
                    Step {idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
