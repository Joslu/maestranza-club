type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "default" | "inverse";
};

export function SectionHeading({ eyebrow, title, description, tone = "default" }: SectionHeadingProps) {
  const isInverse = tone === "inverse";
  const eyebrowClass = isInverse ? "text-background/70" : "text-accent";
  const titleClass = isInverse ? "text-background" : "text-foreground";
  const descriptionClass = isInverse ? "text-background/70" : "text-muted";

  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.16em] ${eyebrowClass}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`font-sans text-4xl font-semibold leading-[1.05] sm:text-5xl ${titleClass}`}>
        {title}
      </h2>
      {description ? <p className={`mt-5 text-base leading-7 sm:text-lg ${descriptionClass}`}>{description}</p> : null}
    </div>
  );
}
