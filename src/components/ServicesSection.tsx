import { ArrowUpRight, Boxes, MapPin, PackageOpen, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

type ServicesSectionProps = {
  limit?: number;
  showViewAll?: boolean;
};

const serviceIcons: Record<string, typeof MapPin> = {
  'local-moving': MapPin,
  'long-distance': Route,
  'packing-unpacking': PackageOpen,
  'loading-unloading': Boxes,
};

export function ServicesSection({
  limit,
  showViewAll = true,
}: ServicesSectionProps) {
  const items = limit ? services.slice(0, limit) : services;
  const featured = items.filter((s) => s.featured && s.image);
  const rest = items.filter((s) => !(s.featured && s.image));

  return (
    <section className="bg-cream py-20 lg:py-28" id="services">
      <div className="container-site">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-display text-3xl text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Everything You Need for a Smoother Move.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              Practical moving solutions for homes, offices, and door-to-door
              relocation across Hyderabad.
            </p>
          </div>
        </Reveal>

        {featured.length > 0 && (
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {featured.map((service, index) => (
              <Reveal key={service.id} delay={index * 80}>
                <article className="group relative overflow-hidden rounded-lg border border-navy/10 bg-navy shadow-[0_18px_40px_-24px_rgba(15,30,51,0.35)]">
                  <div className="aspect-[16/11] overflow-hidden">
                    <img
                      src={service.image}
                      alt={`${service.title} — packing and moving service in Hyderabad`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                      width={800}
                      height={550}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <span className="inline-block rounded bg-gold/20 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.16em] text-gold uppercase">
                      {service.number} · Core Service
                    </span>
                    <h3 className="mt-3 font-display text-2xl text-cream sm:text-[1.75rem]">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/85">
                      {service.description}
                    </p>
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-gold uppercase underline-offset-4 transition-colors hover:text-cream hover:underline"
                    >
                      Discuss Your Move
                      <ArrowUpRight size={14} aria-hidden />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {rest.map((service, index) => {
            const Icon = serviceIcons[service.id] ?? Boxes;
            return (
              <Reveal key={service.id} delay={index * 45}>
                <article className="group flex h-full flex-col justify-between rounded-lg border border-navy/10 bg-white/80 p-6 transition-[border-color,box-shadow] duration-200 hover:border-amber/35 hover:shadow-[0_14px_30px_-20px_rgba(15,30,51,0.25)]">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-sage text-navy transition-colors group-hover:bg-amber/15 group-hover:text-amber">
                        <Icon size={18} strokeWidth={2} aria-hidden />
                      </span>
                      <span className="font-display text-lg font-bold text-amber/80">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-semibold tracking-[0.12em] text-navy uppercase transition-colors hover:text-amber"
                  >
                    Discuss Your Move
                    <ArrowUpRight size={14} aria-hidden />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        {showViewAll && (
          <Reveal>
            <div className="mt-10 flex justify-start">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-navy uppercase underline-offset-4 hover:text-amber hover:underline"
              >
                View All Services
                <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
