import type { Reading } from "../../data/mockData";

type ReadingPromptNotesProps = {
  reading: Reading;
};

export function ReadingPromptNotes({ reading }: ReadingPromptNotesProps) {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <article className="rounded-[4px] border border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {reading.prompt.eyebrow}
        </p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.02] sm:text-5xl">
          {reading.prompt.title}
        </h2>
        <p className="mt-5 max-w-2xl leading-7 text-muted">
          {reading.prompt.description}
        </p>
      </article>

      <aside className="rounded-[4px] border border-border bg-surface p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {reading.meetingNotes.eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-[1.02]">
          {reading.meetingNotes.title}
        </h2>
        <ol className="mt-6 grid gap-4 text-sm leading-6 text-muted">
          {reading.meetingNotes.items.map((item, index) => (
            <li className="grid grid-cols-[28px_1fr] gap-3" key={item}>
              <span className="font-mono text-xs text-foreground/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </aside>
    </section>
  );
}
