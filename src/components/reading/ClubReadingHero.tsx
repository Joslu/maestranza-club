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
      className="grid grid-cols-[90px_minmax(0,1fr)] gap-x-4 gap-y-6 rounded-[4px] border border-border bg-surface p-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:p-8 lg:grid-cols-[220px_1fr_300px] lg:gap-8 lg:items-stretch"
    >
      <div className="aspect-[2/3] w-[90px] overflow-hidden border border-foreground bg-surface-muted sm:w-40 lg:w-full">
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

      <div className="flex min-w-0 flex-col justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Libro actual
          </p>
          <h2 id="club-lectura-actual" className="mt-3 max-w-3xl font-serif text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
            {reading.title}
          </h2>
          <p className="mt-2 text-base text-muted sm:text-lg">{reading.author}</p>
        </div>
        <p className="mt-5 hidden max-w-2xl font-serif text-xl leading-8 text-muted sm:block sm:text-2xl">
          {reading.description}
        </p>
      </div>

      <p className="col-span-2 font-serif text-lg leading-7 text-muted sm:hidden">
        {reading.description}
      </p>

      <aside className="col-span-2 flex flex-col border-t border-border pt-5 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Próximo encuentro
        </p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3 lg:mt-6 lg:grid-cols-1 lg:gap-5">
          <div className="border border-border bg-background/45 p-3 lg:border-0 lg:bg-transparent lg:p-0">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Fecha y hora
            </dt>
            <dd className="mt-1 leading-6 text-muted lg:mt-2">{reading.meetingAt}</dd>
          </div>
          <div className="border border-border bg-background/45 p-3 lg:border-0 lg:bg-transparent lg:p-0">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Lugar
            </dt>
            <dd className="mt-1 leading-6 text-muted lg:mt-2">{reading.location}</dd>
          </div>
          <div className="border border-border bg-background/45 p-3 lg:border-0 lg:bg-transparent lg:p-0">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Ritmo
            </dt>
            <dd className="mt-1 leading-6 text-muted lg:mt-2">Un libro por ciclo</dd>
          </div>
        </dl>
        {calendarUrl ? (
          <a
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[3px] border border-foreground bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:border-accent-hover hover:bg-accent-hover lg:mt-auto"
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
