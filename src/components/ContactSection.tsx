import { useState, useEffect, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { WEBSITE_TYPE_OPTIONS } from '../data/siteContent';
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  buildContactEnquiryUrl,
  buildMailtoEnquiryUrl,
  buildWhatsAppUrl,
  type ContactEnquiryPayload,
} from '../utils/whatsapp';
import { validateContactEnquiry, type ContactFormErrors } from '../utils/validation';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  preselectedWebsiteType: string;
}

const INITIAL_FORM_STATE: ContactEnquiryPayload = {
  customerName: '',
  businessName: '',
  email: '',
  phone: '',
  websiteType: 'Business Website',
  projectDescription: '',
};

export function ContactSection({ preselectedWebsiteType }: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactEnquiryPayload>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<ContactEnquiryPayload | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (preselectedWebsiteType) {
      setFormData((prev) => ({ ...prev, websiteType: preselectedWebsiteType }));
      setPreparedEnquiry(null);
    }
  }, [preselectedWebsiteType]);

  const handleFieldChange = (field: keyof ContactEnquiryPayload, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactEnquiry(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setPreparedEnquiry({ ...formData });
  };

  const handleEditEnquiry = () => {
    setPreparedEnquiry(null);
  };

  const handleResetAll = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setPreparedEnquiry(null);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-gradient-to-b from-slate-50 via-slate-50 to-white py-20 sm:py-24 dark:border-slate-800 dark:from-[#080E1C] dark:via-[#060A13] dark:to-[#060A13]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
              Start Your Project
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl [text-wrap:balance]">
              Let&apos;s Build Something Amazing Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Have an idea for your business website? Tell us what you need. We&apos;ll help
              you bring it online via WhatsApp or email.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                    Business Name
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                    Instant Build
                  </p>
                </div>
                <span className="shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white px-2 py-1 shadow-xs dark:border-slate-700">
                  <img
                    src="/assets/aistudio/instant_build_26737806.jpeg"
                    alt="Instant Build logo"
                    className="h-9 w-auto object-contain"
                  />
                </span>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-150 hover:border-emerald-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white tabular-nums">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Open Chat
                </span>
              </a>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-150 hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website Enquiry - Instant Build')}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website Enquiry - Instant Build')}`}
                    className="rounded-md bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:bg-blue-500/20 dark:text-blue-300 dark:hover:bg-blue-500/30"
                  >
                    Mail
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#0B1221] via-slate-900 to-blue-950 p-6 text-white shadow-lg dark:border dark:border-slate-800">
              <h3 className="font-display text-base font-bold">
                Connect directly via WhatsApp or Email
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Message us on WhatsApp for instant chat, or send us a detailed project email
                at {CONTACT_EMAIL}.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website Development Enquiry - Instant Build')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/35 bg-blue-600/20 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Mail className="h-4 w-4 text-blue-300" />
                  <span>Mail Us Now</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form & WhatsApp / Email Dispatch */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-gradient-to-b from-slate-200 to-slate-200/70 p-[1px] shadow-lg shadow-slate-200/60 dark:from-slate-800 dark:to-slate-800/60 dark:shadow-none">
              <div className="rounded-2xl bg-white p-6 sm:p-8 dark:bg-slate-900">
                {preparedEnquiry ? (
                  <div className="space-y-6" data-testid="enquiry-ready-panel">
                    <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-800 dark:bg-emerald-950/50">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                          Your Enquiry Details Are Ready to Send
                        </h3>
                        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                          Choose your preferred channel below to send your pre-filled project
                          brief directly to Instant Build via WhatsApp ({WHATSAPP_NUMBER_DISPLAY}
                          ) or Email ({CONTACT_EMAIL}).
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950">
                      <div>
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Customer Name
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-950 dark:text-white">
                          {preparedEnquiry.customerName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Business Name
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-950 dark:text-white">
                          {preparedEnquiry.businessName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Email Address
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-950 dark:text-white">
                          {preparedEnquiry.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Phone Number
                        </dt>
                        <dd className="mt-0.5 font-mono font-semibold text-slate-950 dark:text-white">
                          {preparedEnquiry.phone}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Website Type
                        </dt>
                        <dd className="mt-0.5 font-semibold text-blue-700 dark:text-blue-400">
                          {preparedEnquiry.websiteType}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Project Description
                        </dt>
                        <dd className="mt-0.5 text-slate-800 dark:text-slate-200 whitespace-pre-line">
                          {preparedEnquiry.projectDescription}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={buildContactEnquiryUrl(preparedEnquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Send Enquiry on WhatsApp</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>

                      <a
                        href={buildMailtoEnquiryUrl(preparedEnquiry)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send Enquiry via Email</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                      <button
                        type="button"
                        onClick={handleEditEnquiry}
                        className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Edit Enquiry Details
                      </button>
                      <button
                        type="button"
                        onClick={handleResetAll}
                        className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Start New Enquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                        Request a Website Consultation
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        Fill out your project details below to send your enquiry via WhatsApp
                        or email ({CONTACT_EMAIL}).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customerName"
                          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                        >
                          Customer Name <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="customerName"
                          name="customerName"
                          type="text"
                          required
                          value={formData.customerName}
                          onChange={(e) => handleFieldChange('customerName', e.target.value)}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.customerName)}
                          aria-describedby={
                            errors.customerName ? 'customerName-error' : undefined
                          }
                          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                            errors.customerName
                              ? 'border-red-500 focus:ring-red-500/20'
                              : 'border-slate-300 dark:border-slate-700 focus:border-blue-600 focus:ring-blue-600/20'
                          }`}
                        />
                        {errors.customerName && (
                          <p
                            id="customerName-error"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                          >
                            {errors.customerName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="businessName"
                          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                        >
                          Business Name <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="businessName"
                          name="businessName"
                          type="text"
                          required
                          value={formData.businessName}
                          onChange={(e) => handleFieldChange('businessName', e.target.value)}
                          placeholder="Company, shop, or brand name"
                          aria-invalid={Boolean(errors.businessName)}
                          aria-describedby={
                            errors.businessName ? 'businessName-error' : undefined
                          }
                          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                            errors.businessName
                              ? 'border-red-500 focus:ring-red-500/20'
                              : 'border-slate-300 dark:border-slate-700 focus:border-blue-600 focus:ring-blue-600/20'
                          }`}
                        />
                        {errors.businessName && (
                          <p
                            id="businessName-error"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                          >
                            {errors.businessName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                        >
                          Email Address <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="you@yourbusiness.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                            errors.email
                              ? 'border-red-500 focus:ring-red-500/20'
                              : 'border-slate-300 dark:border-slate-700 focus:border-blue-600 focus:ring-blue-600/20'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                        >
                          Phone Number <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                            errors.phone
                              ? 'border-red-500 focus:ring-red-500/20'
                              : 'border-slate-300 dark:border-slate-700 focus:border-blue-600 focus:ring-blue-600/20'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="phone-error"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="websiteType"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        Website Type <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <select
                        id="websiteType"
                        name="websiteType"
                        required
                        value={formData.websiteType}
                        onChange={(e) => handleFieldChange('websiteType', e.target.value)}
                        aria-invalid={Boolean(errors.websiteType)}
                        aria-describedby={
                          errors.websiteType ? 'websiteType-error' : undefined
                        }
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white ${
                          errors.websiteType
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 dark:border-slate-700 focus:border-blue-600 focus:ring-blue-600/20'
                        }`}
                      >
                        {WEBSITE_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.websiteType && (
                        <p
                          id="websiteType-error"
                          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          {errors.websiteType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectDescription"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        Project Description{' '}
                        <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <textarea
                        id="projectDescription"
                        name="projectDescription"
                        rows={4}
                        required
                        value={formData.projectDescription}
                        onChange={(e) =>
                          handleFieldChange('projectDescription', e.target.value)
                        }
                        placeholder="Tell us about your business, pages or features you need (e.g., menu, product catalog, booking form), and your target timeline."
                        aria-invalid={Boolean(errors.projectDescription)}
                        aria-describedby={
                          errors.projectDescription ? 'projectDescription-error' : undefined
                        }
                        className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 ${
                          errors.projectDescription
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 dark:border-slate-700 focus:border-blue-600 focus:ring-blue-600/20'
                        }`}
                      />
                      {errors.projectDescription && (
                        <p
                          id="projectDescription-error"
                          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          {errors.projectDescription}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-150 hover:from-blue-700 hover:to-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <span>Send Enquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
