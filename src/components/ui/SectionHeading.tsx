type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-sans text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-7 text-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}
