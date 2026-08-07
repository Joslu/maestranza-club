import { ClubHeader } from "../components/layout/ClubHeader";
import { Container } from "../components/ui/Container";
import { CurrentReading } from "../components/reading/CurrentReading";
import { NextMeeting } from "../components/reading/NextMeeting";
import { currentReading } from "../data/mockData";

export function ClubPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ClubHeader readingTitle={currentReading.title} />
      <main className="py-12 sm:py-16">
        <Container>
          <section className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Club privado</p>
            <h1 className="mt-4 font-sans text-5xl font-semibold leading-[1.02] sm:text-7xl">Hola, José Luis.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">Copy pendiente de definir.</p>
          </section>

          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <CurrentReading compact reading={currentReading} />
            <NextMeeting />
          </div>
        </Container>
      </main>
    </div>
  );
}
