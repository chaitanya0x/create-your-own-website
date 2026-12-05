import { MessageSquareQuote } from 'lucide-react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/siteContent';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-t border-slate-100 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#060A13]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
              Client Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl [text-wrap:balance]">
              Client Testimonials
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Verified reviews from our clients will be published here after project
              completion. Sample layout slots are shown below as placeholders.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Placeholder Cards · Ready for Verified Client Reviews
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLACEHOLDER_TESTIMONIALS.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-7 dark:border-slate-700 dark:bg-slate-900/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {slot.slotLabel}
                  </span>
                  <span>{slot.projectType}</span>
                </div>

                <MessageSquareQuote
                  aria-hidden="true"
                  className="mt-5 h-6 w-6 text-blue-600/70 dark:text-blue-400/80"
                />

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  &ldquo;{slot.placeholderQuote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Client Name (Placeholder)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {slot.placeholderRole}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
