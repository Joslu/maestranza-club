import { BookOpen, DoorOpen } from "lucide-react";
import { currentReading, getReadingPercentage, memberProgress } from "../data/mockData";
import { CurrentReading } from "../components/reading/CurrentReading";
import { Footer } from "../components/layout/Footer";
import { PublicHeader } from "../components/layout/PublicHeader";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { ProgressTrack } from "../components/ui/ProgressTrack";
import { SectionHeading } from "../components/ui/SectionHeading";

export function LandingPage() {
  const previewMembers = memberProgress.slice(0, 5);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />
      <main>
        <section className="border-b border-border py-16 sm:py-24 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Club de lectura privado
              </p>
              <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                Un club para leer con otros.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
                Maestranza tiene varias acepciones. Esta es la que guía al club: la gente que te
                ayuda a sostener el ritmo, compartir preguntas y volver a cada libro.
              </p>
              <div className="mt-9">
                <Button fullWidth className="sm:w-auto" to="/login">
                  Entrar al club
                </Button>
              </div>
            </div>
            <div className="rounded-[4px] border border-border bg-surface p-5 sm:p-7">
              <ClubStatusWidget />
            </div>
          </Container>
        </section>

        <section id="lectura-actual" className="py-14 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="Lectura actual"
              title="El libro que reúne al club este mes"
              description="Una vista breve del libro, la fecha de encuentro y el lugar de conversación."
            />
            <div className="mt-10">
              <CurrentReading reading={currentReading} />
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
              <SectionHeading
                eyebrow="Vista previa"
                title="Un avance común, sin convertir la lectura en carrera"
                description="Cada integrante puede ubicar su progreso dentro del ritmo del grupo."
              />
              <div className="rounded-[4px] border border-border bg-surface p-5 sm:p-7">
                {previewMembers.map((member) => {
                  const percentage = getReadingPercentage(member.currentPage, currentReading.totalPages);

                  return (
                    <div className="grid gap-3 border-b border-border py-5 last:border-b-0 sm:grid-cols-[160px_1fr_110px] sm:items-center" key={member.id}>
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-[4px] border border-border bg-background text-sm font-semibold">
                          {member.initials}
                        </span>
                        <span className="truncate font-medium">{member.name}</span>
                      </div>
                      <ProgressTrack label={`${member.name} ha leído ${percentage} por ciento`} percentage={percentage} />
                      <p className="text-sm text-muted sm:text-right">
                        <span aria-hidden="true" className="mr-1 opacity-70">📄</span>pág. {member.currentPage} · {percentage}%
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        <section id="el-club" className="border-y border-border bg-surface-muted py-14 sm:py-20">
          <Container className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <SectionHeading title="Nos reunimos para leer, conversar y compartir las preguntas que deja cada libro." />
            </div>
            <DoorOpen aria-hidden="true" className="hidden text-accent md:block" size={48} strokeWidth={1.4} />
          </Container>
        </section>

        <section className="py-14 sm:py-20">
          <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-sans text-5xl font-semibold leading-[1.05]">La conversación continúa aquí.</h2>
            <Button fullWidth className="sm:w-auto" to="/login">
              Entrar a Maestranza
            </Button>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ClubStatusWidget() {
  return (
    <div className="relative grid min-h-[360px] place-items-center overflow-hidden bg-surface-muted p-5">
      <p aria-hidden="true" className="font-serif text-[160px] leading-none text-foreground/85">
        M
      </p>
      <div className="absolute bottom-5 left-5 right-5 border border-border bg-surface/95 p-4">
        <div className="flex items-center justify-between gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Estado del club</p>
          <BookOpen aria-hidden="true" className="text-muted" size={16} strokeWidth={1.7} />
        </div>
        <div className="mt-4 grid gap-2 text-sm text-foreground sm:grid-cols-3">
          <p className="flex items-center justify-between gap-6">
            <span aria-hidden="true" className="opacity-70">👥</span>
            <span>10 miembros</span>
          </p>
          <p className="flex items-center justify-between gap-6">
            <span aria-hidden="true" className="opacity-70">📖</span>
            <span>1 libro actual</span>
          </p>
          <p className="flex items-center justify-between gap-6">
            <span aria-hidden="true" className="opacity-70">📍</span>
            <span>Tlaxcala</span>
          </p>
        </div>
      </div>
    </div>
  );
}
