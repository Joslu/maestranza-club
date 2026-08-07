import type { Reading } from "../../data/mockData";

type CurrentReadingProps = {
  reading: Reading;
  compact?: boolean;
};

export function CurrentReading({ reading, compact = false }: CurrentReadingProps) {
  const articleClass = compact
    ? "grid gap-5 rounded-[4px] border border-border bg-surface p-4 sm:p-5 md:grid-cols-[160px_1fr] md:items-start"
    : "grid gap-7 rounded-[4px] border border-border bg-surface p-5 sm:p-7 md:grid-cols-[220px_1fr] md:items-start";
  const coverClass = compact
    ? "aspect-[2/3] w-28 overflow-hidden border border-foreground bg-surface-muted sm:w-36 md:w-full"
    : "aspect-[2/3] w-40 overflow-hidden border border-foreground bg-surface-muted sm:w-52 md:w-full";

  return (
    <article className={articleClass}>
      <div className={coverClass}>
        {reading.coverUrl ? (
          <img
            alt={`Portada referencial de ${reading.title}`}
            className="h-full w-full object-cover"
            src={reading.coverUrl}
          />
        ) : (
          <div className="flex h-full flex-col justify-between border border-border bg-surface px-4 py-5">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">Lectura</span>
            <div>
              <p className="font-serif text-2xl leading-7">{reading.title}</p>
              <p className="mt-3 text-sm text-muted">{reading.author}</p>
            </div>
          </div>
        )}
      </div>
      <div className={compact ? "max-w-2xl md:text-right" : "max-w-3xl"}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Libro actual
        </p>
        <h3 className={compact ? "mt-3 font-serif text-4xl leading-[1.02] sm:text-5xl" : "mt-3 font-serif text-4xl leading-[1.05] sm:text-5xl"}>
          {reading.title}
        </h3>
        <p className={compact ? "mt-1 text-base text-muted" : "mt-2 text-lg text-muted"}>{reading.author}</p>
        <p className={compact ? "mt-4 font-serif text-lg leading-7 text-muted" : "mt-5 font-serif text-xl leading-8 text-muted sm:text-2xl"}>
          {reading.description}
        </p>
      </div>
    </article>
  );
}
