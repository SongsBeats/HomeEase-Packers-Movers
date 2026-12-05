import { Phone } from 'lucide-react';
import { business, whatsappDefaultMessage } from '../data/business';
import { useKeyboardOpen } from '../hooks/useKeyboardOpen';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MobileActionBar() {
  const keyboardOpen = useKeyboardOpen();

  if (keyboardOpen) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-1.5 border-t border-navy/10 bg-cream/95 px-2 py-2 shadow-[0_-8px_24px_-12px_rgba(15,30,51,0.25)] backdrop-blur-md sm:gap-2 sm:px-3 md:pointer-events-none md:inset-x-auto md:right-6 md:bottom-5 md:flex md:w-auto md:flex-col md:items-end md:gap-2 md:border-t-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none"
      style={{
        paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <a
        href={business.phoneTel}
        className="flex min-w-0 items-center justify-start gap-1.5 rounded-md bg-navy py-2 pr-2 pl-1.5 ring-1 ring-white/15 shadow-[0_10px_22px_-10px_rgba(15,30,51,0.7)] transition-colors hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:gap-2 sm:pr-2.5 sm:pl-2 md:pointer-events-auto md:w-[12.25rem] md:gap-2.5 md:py-2.5 md:pr-3 md:pl-2.5"
        aria-label={`Call Now ${business.phoneDisplay}`}
      >
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gold/20 text-gold sm:h-8 sm:w-8 md:h-9 md:w-9">
          <Phone size={14} strokeWidth={2} aria-hidden />
        </span>
        <span className="min-w-0 text-left">
          <span className="block text-[0.52rem] font-semibold tracking-[0.08em] text-cream/75 uppercase sm:text-[0.55rem] md:text-[0.58rem] md:tracking-[0.12em]">
            Call Now
          </span>
          <span className="mt-0.5 block text-[0.66rem] font-semibold whitespace-nowrap tabular-nums leading-none text-cream min-[360px]:text-[0.72rem] sm:text-[0.78rem] md:text-[0.8rem]">
            {business.phoneDisplay}
          </span>
        </span>
      </a>

      <a
        href={buildWhatsAppUrl(whatsappDefaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-w-0 items-center justify-start gap-1.5 rounded-md bg-whatsapp py-2 pr-2 pl-1.5 ring-1 ring-white/20 shadow-[0_10px_22px_-10px_rgba(37,211,102,0.7)] transition-colors hover:bg-whatsapp-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp sm:gap-2 sm:pr-2.5 sm:pl-2 md:pointer-events-auto md:w-[12.25rem] md:gap-2.5 md:py-2.5 md:pr-3 md:pl-2.5"
        aria-label={`WhatsApp ${business.phoneDisplay}`}
      >
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/15 text-white sm:h-8 sm:w-8 md:h-9 md:w-9">
          <WhatsAppIcon size={17} />
        </span>
        <span className="min-w-0 text-left">
          <span className="block text-[0.52rem] font-semibold tracking-[0.08em] text-white/85 uppercase sm:text-[0.55rem] md:text-[0.58rem] md:tracking-[0.12em]">
            WhatsApp
          </span>
          <span className="mt-0.5 block text-[0.66rem] font-semibold whitespace-nowrap tabular-nums leading-none text-white min-[360px]:text-[0.72rem] sm:text-[0.78rem] md:text-[0.8rem]">
            {business.phoneDisplay}
          </span>
        </span>
      </a>
    </div>
  );
}
