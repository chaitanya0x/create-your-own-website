import { Check, Mail } from 'lucide-react';
import { PRICING_TIERS } from '../data/siteContent';
import {
  CONTACT_EMAIL,
  buildPackageQuoteUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-t border-slate-100 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#060A13]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            Packages &amp; Quotations
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl [text-wrap:balance]">
            Professional Websites. Affordable Prices.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Choose the package tier that fits your stage of growth. Request an instant quote
            tailored to your exact business requirements.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            const emailSubject = `Quote Request: ${tier.name} Website Package`;
            const emailBody = `Hello Instant Build,\n\nI would like to request a quote for the ${tier.name} website package. Please share details and package terms.\n\nThank you!`;

            const cardInner = (
              <div
                className={`flex h-full flex-col justify-between rounded-2xl p-8 transition-all duration-200 ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-[#0D172B] via-[#0B1221] to-[#0B1221] text-white'
                    : 'border border-slate-200 bg-slate-50/70 text-slate-950 hover:border-blue-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:text-white dark:hover:border-blue-500/50 dark:hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {tier.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-xs font-semibold text-blue-400">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-sm ${
                      isHighlighted
                        ? 'text-slate-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div
                    className={`my-6 border-t ${
                      isHighlighted
                        ? 'border-slate-800'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />

                  <p
                    className={`text-xs font-semibold tracking-wide ${
                      isHighlighted
                        ? 'text-blue-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Included in {tier.name}
                  </p>

                  <ul className="mt-4 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                            isHighlighted
                              ? 'bg-blue-600/25 text-blue-400'
                              : 'bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span
                          className={
                            isHighlighted
                              ? 'text-slate-200'
                              : 'text-slate-700 dark:text-slate-200'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5 pt-6 border-t border-slate-200/70 dark:border-slate-800">
                  <a
                    href={buildPackageQuoteUrl(tier.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      isHighlighted
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-indigo-500 focus-visible:ring-blue-500 focus-visible:ring-offset-[#0B1221]'
                        : 'bg-[#0B1221] text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:ring-slate-900 dark:focus-visible:ring-blue-500'
                    }`}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Get a Quote</span>
                  </a>

                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                      isHighlighted
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Or email for quote</span>
                  </a>
                </div>
              </div>
            );

            if (isHighlighted) {
              return (
                <div
                  key={tier.id}
                  className="rounded-2xl bg-gradient-to-b from-blue-500 via-indigo-500 to-blue-700 p-[1.5px] shadow-2xl shadow-blue-950/15 lg:-translate-y-1.5"
                >
                  {cardInner}
                </div>
              );
            }

            return (
              <div key={tier.id} className="h-full">
                {cardInner}
              </div>
            );
          })}
        </div>

        {/* Custom Quotation Banner */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 p-6 sm:flex-row sm:items-center sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:via-[#0B1221] dark:to-slate-900">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Need something customized? Contact us for a personalized quotation.
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Share your requirements directly on WhatsApp or email us at {CONTACT_EMAIL} for a
              tailored scope and timeline.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(
                "Hello Instant Build! I need a customized website solution and would like a personalized quotation for my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Request Custom Quote</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Custom Website Quotation Request')}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
