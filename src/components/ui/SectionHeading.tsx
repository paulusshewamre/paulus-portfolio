interface SectionHeadingProps {
  index: string;
  title: string;
  id?: string;
}

export function SectionHeading({ index, title, id }: SectionHeadingProps) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--accent-primary)] tabular-nums">
        {index}
      </p>
      <h2
        id={id}
        className="mt-2 font-display text-[clamp(1.625rem,2.2vw+0.75rem,2.25rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)]"
      >
        {title}
      </h2>
    </div>
  );
}
