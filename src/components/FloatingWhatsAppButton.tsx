import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsAppButton() {
  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Instant Build on WhatsApp"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-3.5 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-white/80 transition-all duration-150 hover:scale-105 hover:bg-emerald-500 active:scale-95 sm:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
      >
        <span className="relative flex h-5 w-5 items-center justify-center shrink-0">
          <span
            aria-hidden="true"
            className="animate-whatsapp-ring pointer-events-none absolute inset-0 rounded-full bg-white/45"
          />
          <WhatsAppIcon className="relative h-5 w-5" />
        </span>
        <span className="hidden sm:inline whitespace-nowrap">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
