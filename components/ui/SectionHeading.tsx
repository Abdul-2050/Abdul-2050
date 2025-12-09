type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export const SectionHeading = ({ eyebrow, title, subtitle }: SectionHeadingProps) => (
  <div className="text-center">
    {eyebrow && <p className="text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>}
    <h2 className="mt-2 text-3xl font-heading font-semibold tracking-tight md:text-4xl">{title}</h2>
    {subtitle && <p className="mx-auto mt-3 max-w-2xl text-base text-muted">{subtitle}</p>}
  </div>
);
