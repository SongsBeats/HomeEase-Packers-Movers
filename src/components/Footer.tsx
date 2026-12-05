import { Link } from 'react-router-dom';
import { business, navLinks, serviceAreas, services } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BusinessHours } from './BusinessHours';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-cream">
      <div className="container-site pt-16 pb-32 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-start gap-3">
              <img
                src="/logo.svg"
                alt=""
                width={48}
                height={48}
                className="mt-0.5 h-12 w-12 shrink-0 rounded-[0.6rem] ring-1 ring-gold/25"
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="font-display text-2xl leading-snug text-cream">
                  {business.shortName}
                </p>
                <p className="mt-1 text-[0.65rem] font-semibold tracking-[0.2em] text-gold uppercase">
                  {business.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
              Practical packing and relocation support for homes and offices in
              Hyderabad, based in Bandlaguda, Nagole.
            </p>
            <address className="mt-6 space-y-2 text-sm not-italic text-cream/80">
              <p className="font-medium text-cream">{business.name}</p>
              <p>{business.address.full}</p>
              <a
                href={business.phoneTel}
                className="block whitespace-nowrap transition-colors hover:text-cream"
              >
                Call Now: {business.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello, I would like to enquire about packing and moving services.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-cream"
              >
                <WhatsAppIcon size={18} className="text-whatsapp" />
                WhatsApp Us
              </a>
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-cream"
              >
                Get Directions
              </a>
            </address>
            <BusinessHours tone="dark" className="mt-5" />
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-[0.65rem] font-semibold tracking-[0.18em] text-gold uppercase">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-cream/80">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy"
                  className="transition-colors hover:text-cream"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-4 text-[0.65rem] font-semibold tracking-[0.18em] text-gold uppercase">
              Services
            </p>
            <ul className="space-y-2.5 text-sm text-cream/80">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-cream"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-4 text-[0.65rem] font-semibold tracking-[0.18em] text-gold uppercase">
              Service Areas
            </p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm text-cream/80">
              {serviceAreas.map((area) => (
                <li key={area}>
                  <Link
                    to="/service-areas"
                    className="transition-colors hover:text-cream"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Based in Bandlaguda, Nagole, Hyderabad</p>
          <a
            href="https://vgrow.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
            aria-label="Managed by vgrow.ai"
          >
            <span>Managed by</span>
            <img
              src="/images/vgrow-logo.png"
              alt="vgrow.ai"
              width={84}
              height={18}
              className="h-[22px] w-auto rounded bg-cream px-2 py-0.5"
              loading="lazy"
              decoding="async"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
