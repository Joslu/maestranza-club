import { useState } from "react";
import { ClubHeader } from "../components/layout/ClubHeader";
import { Container } from "../components/ui/Container";
import { CurrentReading } from "../components/reading/CurrentReading";
import { NextMeeting } from "../components/reading/NextMeeting";
import { PersonalProgress } from "../components/reading/PersonalProgress";
import { ReadingProgressBoard } from "../components/reading/ReadingProgressBoard";
import { currentReading, memberProgress } from "../data/mockData";

const currentMemberId = "jose-luis";

export function ClubPage() {
  const [members, setMembers] = useState(memberProgress);
  const currentMember = members.find((member) => member.id === currentMemberId) ?? memberProgress[2];

  function handleProgressChange(page: number) {
    setMembers((previousMembers) =>
      previousMembers.map((member) =>
        member.id === currentMemberId ? { ...member, currentPage: page } : member,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ClubHeader readingTitle={currentReading.title} />
      <main className="py-12 sm:py-16">
        <Container>
          <section className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Club privado</p>
            <h1 className="mt-4 font-sans text-5xl font-semibold leading-[1.02] sm:text-7xl">Hola, José Luis.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">Esta es la lectura actual del club.</p>
          </section>

          <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <div className="grid gap-8">
              <CurrentReading compact reading={currentReading} />
              <PersonalProgress
                currentPage={currentMember.currentPage}
                onProgressChange={handleProgressChange}
                totalPages={currentReading.totalPages}
              />
              <NextMeeting />
            </div>
            <ReadingProgressBoard members={members} totalPages={currentReading.totalPages} />
          </div>
        </Container>
      </main>
    </div>
  );
}
