import { Home, PackageCheck, PhoneCall, Truck } from 'lucide-react';
import { trustItems } from '../data/business';

const icons = [Home, PackageCheck, Truck, PhoneCall] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Service highlights"
      className="border-y border-navy/10 bg-sage/45"
    >
      <div className="container-site">
        <ul className="grid grid-cols-2 divide-navy/10 lg:grid-cols-4 lg:divide-x">
          {trustItems.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li
                key={item}
                className={`flex items-center justify-center gap-2.5 px-4 py-5 text-center text-[0.78rem] font-semibold tracking-[0.04em] text-navy sm:text-[0.86rem] ${
                  index < 2 ? 'border-b border-navy/10 lg:border-b-0' : ''
                } ${index % 2 === 0 ? 'border-r border-navy/10 lg:border-r-0' : ''}`}
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-navy/8 text-amber">
                  <Icon size={15} strokeWidth={2} aria-hidden />
                </span>
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
