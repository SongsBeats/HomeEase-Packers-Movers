import { processSteps } from '../data/business';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

export function ProcessSection() {
  return (
    <section className="bg-sage/45 py-20 lg:py-28">
      <div className="container-site">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel>A Simple Process</SectionLabel>
            <h2 className="font-display text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">
              From First Call to Moving Day.
            </h2>
          </div>
        </Reveal>

        <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute top-[2.5rem] right-10 left-10 hidden border-t border-dashed border-navy/25 lg:block"
            aria-hidden
          />

          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 70}>
              <li className="relative flex h-full flex-col rounded-lg border border-navy/10 bg-cream p-6 shadow-[0_10px_28px_-22px_rgba(15,30,51,0.3)]">
                <div className="mb-5 flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy font-display text-base font-bold text-gold">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 border-t border-dashed border-navy/20 lg:hidden" aria-hidden />
                </div>
                <h3 className="font-display text-xl text-navy">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
