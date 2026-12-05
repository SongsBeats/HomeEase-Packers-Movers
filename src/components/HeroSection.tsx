import { Clock, MapPin, Phone, Truck } from 'lucide-react';
import { business } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16 xl:gap-18 xl:py-20">
        <div className="min-w-0 lg:col-span-6">
          <p className="mb-5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-amber/25 bg-amber/10 px-3 py-1 text-[0.62rem] font-semibold tracking-[0.1em] text-amber uppercase sm:gap-2 sm:px-3.5 sm:text-[0.68rem] sm:tracking-[0.14em]">
            <Truck size={13} className="shrink-0" aria-hidden />
            <span>Packers &amp; Movers · Nagole</span>
          </p>

          <h1 className="font-display text-[2.1rem] leading-[1.08] text-balance text-navy sm:text-[2.95rem] lg:text-[3.35rem] xl:text-[3.6rem]">
            Relocate With Ease. Packed With Care.
          </h1>

          <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-charcoal/80 sm:text-[1.08rem]">
            Reliable home shifting, office relocation, packing, and transport
            services across Hyderabad — handled directly by{' '}
            <strong className="font-semibold text-navy">{business.name}</strong>.
          </p>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Button to="/contact#quote" size="md">
              Request a Quote
            </Button>
            <Button href={business.phoneTel} variant="callGradient" size="md">
              <Phone size={15} aria-hidden />
              Call {business.phoneDisplay}
            </Button>
            <Button
              href={buildWhatsAppUrl(
                'Hello, I would like to enquire about packing and moving services with HomeEase Packers & Movers.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="md"
            >
              <WhatsAppIcon size={17} />
              WhatsApp
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-start gap-x-6 gap-y-2 border-t border-navy/10 pt-5 text-xs font-medium text-charcoal/70">
            <span className="inline-flex items-start gap-1.5">
              <MapPin size={14} className="mt-0.5 shrink-0 text-amber" aria-hidden />
              <span>{business.address.line1}, {business.address.line2}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock size={14} className="shrink-0 text-amber" aria-hidden />
              Open Daily · 6:00 AM – 10:00 PM
            </span>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="relative overflow-hidden rounded-lg border border-navy/10 bg-sage/40 shadow-[0_24px_54px_-28px_rgba(15,30,51,0.45)]">
            <div className="aspect-[4/3]">
              <img
                src="/images/hero-moving.jpg"
                alt="HomeEase Packers & Movers crew loading packed boxes and wrapped furniture into a moving truck"
                className="h-full w-full object-cover object-[center_65%]"
                width={1200}
                height={900}
                fetchPriority="high"
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-navy/10 bg-navy px-4 py-3.5 text-cream sm:px-5">
              <div className="min-w-0">
                <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-gold uppercase">
                  Bandlaguda · Nagole Dispatch
                </p>
                <p className="text-xs leading-snug font-medium text-cream/90">
                  Home · Office · Door-to-Door Moving
                </p>
              </div>
              <span className="shrink-0 rounded bg-gold/15 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-gold uppercase">
                Hyderabad
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
