import { CalendarPlus } from "lucide-react";
import type { Reading } from "../../data/mockData";

type ClubReadingHeroProps = {
  reading: Reading;
};

export function ClubReadingHero({ reading }: ClubReadingHeroProps) {
  const calendarUrl = getGoogleCalendarUrl(reading);

  return (
    <section
      aria-labelledby="club-lectura-actual"
      className="grid gap-8 rounded-[4px] border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[220px_1fr_300px] lg:items-stretch"
    >
      <div className="aspect-[2/3] w-40 overflow-hidden border border-foreground bg-surface-muted sm:w-52 lg:w-full">
        {reading.coverUrl ? (
          <img
            alt={`Portada referencial de ${reading.title}`}
            className="h-full w-full object-cover"
            src={reading.coverUrl}
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-surface px-4 py-5">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">Lectura</span>
            <div>
              <p className="font-serif text-2xl leading-7">{reading.title}</p>
              <p className="mt-3 text-sm text-muted">{reading.author}</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Libro actual
          </p>
          <h2 id="club-lectura-actual" className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] sm:text-6xl">
            {reading.title}
          </h2>
          <p className="mt-3 text-lg text-muted">{reading.author}</p>
        </div>
        <p className="mt-8 max-w-2xl font-serif text-xl leading-8 text-muted sm:text-2xl">
          {reading.description}
        </p>
      </div>

      <aside className="flex flex-col border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Próximo encuentro
        </p>
        <dl className="mt-6 grid gap-5 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Fecha y hora
            </dt>
            <dd className="mt-2 leading-6 text-muted">{reading.meetingAt}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Lugar
            </dt>
            <dd className="mt-2 leading-6 text-muted">{reading.location}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Ritmo
            </dt>
            <dd className="mt-2 leading-6 text-muted">Un libro por ciclo</dd>
          </div>
        </dl>
        {calendarUrl ? (
          <a
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-[3px] border border-foreground bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:border-accent-hover hover:bg-accent-hover lg:mt-auto"
            href={calendarUrl}
            rel="noreferrer"
            target="_blank"
          >
            <CalendarPlus aria-hidden="true" size={16} />
            Guardar en calendario
          </a>
        ) : null}
      </aside>
    </section>
  );
}

function getGoogleCalendarUrl(reading: Reading) {
  if (!reading.meetingStartsAt || !reading.meetingEndsAt) {
    return "";
  }

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Maestranza: ${reading.title}`,
    dates: `${toGoogleCalendarDate(reading.meetingStartsAt)}/${toGoogleCalendarDate(reading.meetingEndsAt)}`,
    details: `Lectura actual: ${reading.title}, de ${reading.author}.`,
    location: reading.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function toGoogleCalendarDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}
