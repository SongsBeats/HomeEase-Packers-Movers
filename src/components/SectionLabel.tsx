type SectionLabelProps = {
  children: string;
  tone?: 'dark' | 'light' | 'cream';
};

export function SectionLabel({ children, tone = 'dark' }: SectionLabelProps) {
  const color =
    tone === 'light'
      ? 'text-cream/70'
      : tone === 'cream'
        ? 'text-navy/70'
        : 'text-amber';

  return (
    <p
      className={`mb-4 text-[0.7rem] font-medium tracking-[0.22em] uppercase ${color}`}
    >
      {children}
    </p>
  );
}
