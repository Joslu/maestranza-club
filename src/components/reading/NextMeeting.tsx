import type { Reading } from "../../data/mockData";

type NextMeetingProps = {
  reading: Reading;
};

export function NextMeeting({ reading }: NextMeetingProps) {
  return (
    <section className="flex h-full flex-col rounded-[4px] border border-border bg-surface p-5 sm:p-7" aria-labelledby="proxima-reunion">
      <div className="text-right">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Próximo encuentro</p>
        <h2 id="proxima-reunion" className="mt-3 font-serif text-4xl leading-[1.02] sm:text-5xl">
          {reading.meetingAt}
        </h2>
      </div>
      <div className="mt-5 grid gap-3 text-base text-muted sm:grid-cols-3 xl:mt-auto xl:grid-cols-1">
        <p><span aria-hidden="true" className="mr-1 opacity-70">🕓</span>{reading.meetingAt}</p>
        <p><span aria-hidden="true" className="mr-1 opacity-70">📍</span>{reading.location}</p>
        <p><span aria-hidden="true" className="mr-1 opacity-70">☕</span>Un libro por ciclo</p>
      </div>
    </section>
  );
}
