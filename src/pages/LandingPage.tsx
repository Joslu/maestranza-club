import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  clubMoments,
  clubHistory,
  currentReading,
  landingContent,
  members,
  pastReadings,
} from "../data/mockData";
import { CurrentReading } from "../components/reading/CurrentReading";
import { Footer } from "../components/layout/Footer";
import { PublicHeader } from "../components/layout/PublicHeader";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />
      <main>
        <section className="border-b border-border py-16 sm:py-24 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {landingContent.hero.eyebrow}
              </p>
              <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                {landingContent.hero.title}
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
                {landingContent.hero.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-[3px] border border-foreground bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:border-accent-hover hover:bg-accent-hover"
                  href="#lectura-actual"
                >
                  {landingContent.hero.primaryAction}
                </a>
                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-[3px] border border-foreground bg-transparent px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
                  href="#el-club"
                >
                  {landingContent.hero.secondaryAction}
                </a>
              </div>
            </div>
            <div className="bg-surface p-3 sm:p-4">
              <ClubStatusWidget />
            </div>
          </Container>
        </section>

        <section id="lectura-actual" className="border-b border-border bg-surface-muted py-14 sm:py-20">
          <Container>
            <SectionHeading
                eyebrow={landingContent.currentReadingSection.eyebrow}
                title={landingContent.currentReadingSection.title}
                description={landingContent.currentReadingSection.description}
            />
            <div className="mt-10">
              <CurrentReading reading={currentReading} />
            </div>
            <div className="mt-6">
              <ReadingSchedulePanel />
            </div>
          </Container>
        </section>

        <section id="el-club" className="py-14 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-start">
              <div>
                <SectionHeading
                  eyebrow={landingContent.clubSection.eyebrow}
                  title={landingContent.clubSection.title}
                  description={landingContent.clubSection.description}
                />
                <div className="mt-8">
                  <MembersCredits />
                </div>
              </div>
              <div className="border-y border-border">
                {clubHistory.map((item) => (
                  <article
                    className="grid gap-4 border-b border-border py-6 last:border-b-0 sm:grid-cols-[120px_1fr]"
                    key={item.id}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      {item.year}
                    </p>
                    <div>
                      <h3 className="font-serif text-3xl leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-3 leading-7 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="mt-12 border-t border-border pt-8">
              <ClubMomentsCarousel />
            </div>
          </Container>
        </section>

        <section className="bg-foreground py-14 text-background sm:py-20">
          <Container>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow={landingContent.archiveSection.eyebrow}
                title={landingContent.archiveSection.title}
                tone="inverse"
              />
              <p className="text-sm text-background/70">
                {pastReadings.length} {landingContent.archiveSection.countSuffix}
              </p>
            </div>
            <PastReadingsMatrix />
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ClubStatusWidget() {
  return (
    <div className="relative min-h-[360px] overflow-hidden bg-surface-muted">
      <img
        alt={landingContent.status.imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        src={landingContent.status.imageSrc}
      />
      <div className="absolute inset-0 bg-foreground/10" />
      <div className="absolute bottom-4 left-4 right-4 bg-surface/95 p-4">
        <div className="flex items-center justify-between gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {landingContent.status.title}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm text-foreground">
          <p className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="text-xs leading-none opacity-60">
              👥
            </span>
            <span>
              {members.length} {landingContent.status.membersLabel}
            </span>
          </p>
          <span aria-hidden="true" className="hidden text-muted sm:inline">
            /
          </span>
          <p className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="text-xs leading-none opacity-60">
              📍
            </span>
            <span>{landingContent.status.location}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function ReadingSchedulePanel() {
  return (
    <div className="border border-border bg-background p-5 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[220px_1fr] lg:items-center">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="grid size-16 place-items-center border border-border bg-surface text-3xl"
          >
            {landingContent.readingSchedule.icon}
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {landingContent.readingSchedule.eyebrow}
          </p>
        </div>
        <dl className="grid gap-3 border-t border-border pt-4 text-sm sm:grid-cols-3 lg:border-l lg:border-t-0 lg:py-0 lg:pl-6">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              {landingContent.readingSchedule.meetingLabel}
            </dt>
            <dd className="mt-2 text-muted">{currentReading.meetingAt}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              {landingContent.readingSchedule.locationLabel}
            </dt>
            <dd className="mt-2 text-muted">{currentReading.location}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              {landingContent.readingSchedule.rhythmLabel}
            </dt>
            <dd className="mt-2 text-muted">
              {landingContent.readingSchedule.rhythmValue}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function MembersCredits() {
  return (
    <aside className="border-l border-border pl-4 text-xs leading-6 text-muted">
      <p className="flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-foreground">
        <span aria-hidden="true">{landingContent.membersSection.icon}</span>
        {landingContent.membersSection.eyebrow}
      </p>
      <p className="mt-2">
        {members.map((member, index) => (
          <span key={member.id}>
            <span>{member.name}</span>
            {index < members.length - 1 ? <span>, </span> : null}
          </span>
        ))}
      </p>
    </aside>
  );
}

function ClubMomentsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMoment = clubMoments[activeIndex];

  function showPreviousMoment() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? clubMoments.length - 1 : currentIndex - 1,
    );
  }

  function showNextMoment() {
    setActiveIndex((currentIndex) =>
      currentIndex === clubMoments.length - 1 ? 0 : currentIndex + 1,
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex items-center justify-between gap-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {landingContent.visualArchive.eyebrow}
        </p>
        <div className="flex items-center gap-2">
          <button
            aria-label={landingContent.visualArchive.previousLabel}
            className="inline-flex size-9 items-center justify-center border border-border bg-surface text-muted transition-colors hover:border-foreground hover:text-foreground"
            onClick={showPreviousMoment}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={15} />
          </button>
          <button
            aria-label={landingContent.visualArchive.nextLabel}
            className="inline-flex size-9 items-center justify-center border border-border bg-surface text-muted transition-colors hover:border-foreground hover:text-foreground"
            onClick={showNextMoment}
            type="button"
          >
            <ArrowRight aria-hidden="true" size={15} />
          </button>
        </div>
      </div>

      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden border border-border bg-surface"
        initial={{ opacity: 0, y: 18 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <motion.img
          alt={activeMoment.alt}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-[16/9] max-h-[420px] w-full object-cover"
          initial={{ opacity: 0.85, scale: 1.02 }}
          key={activeMoment.src}
          loading="lazy"
          src={activeMoment.src}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </motion.div>

      <div className="mt-3 flex items-center justify-center gap-2">
        {clubMoments.map((moment, index) => (
          <button
            aria-label={`${landingContent.visualArchive.imageLabelPrefix} ${index + 1}`}
            aria-pressed={index === activeIndex}
            className="h-1 w-6 bg-border transition-colors aria-pressed:bg-foreground"
            key={moment.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}

const readingsPerPage = 5;

function PastReadingsMatrix() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(pastReadings.length / readingsPerPage);
  const pageStart = page * readingsPerPage;
  const visibleReadings = pastReadings.slice(
    pageStart,
    pageStart + readingsPerPage,
  );

  function showPreviousPage() {
    setPage((currentArchivePage) =>
      currentArchivePage === 0 ? totalPages - 1 : currentArchivePage - 1,
    );
  }

  function showNextPage() {
    setPage((currentArchivePage) =>
      currentArchivePage === totalPages - 1 ? 0 : currentArchivePage + 1,
    );
  }

  function getReadingDate(reading: (typeof pastReadings)[number]) {
    if (reading.startDate && reading.endDate && reading.year) {
      return `${reading.startDate} - ${reading.endDate} / ${reading.year}`;
    }

    if (reading.year) {
      return String(reading.year);
    }

    return landingContent.archiveSection.noDateLabel;
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="overflow-hidden border-y border-background/25">
        <div className="hidden grid-cols-[64px_56px_1.35fr_1fr_150px] border-b border-background/20 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-background/55 lg:grid">
          <span>{landingContent.archiveSection.columns.index}</span>
          <span>{landingContent.archiveSection.columns.signal}</span>
          <span>{landingContent.archiveSection.columns.book}</span>
          <span>{landingContent.archiveSection.columns.author}</span>
          <span>{landingContent.archiveSection.columns.date}</span>
        </div>
        <div className="divide-y divide-background/15 lg:divide-y-0">
          {visibleReadings.map((reading, index) => {
            const absoluteIndex = pageStart + index;
            const readingDate = getReadingDate(reading);

            return (
              <article
                className="grid grid-cols-[44px_1fr] gap-x-3 gap-y-2 px-1 py-4 lg:grid-cols-[64px_56px_1.35fr_1fr_150px] lg:items-center lg:border-b lg:border-background/15 lg:px-4 lg:py-3 lg:text-center lg:last:border-b-0"
                key={reading.id}
              >
                <p className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-background/55 lg:block">
                  #{String(absoluteIndex + 1).padStart(2, "0")}
                </p>
                <p
                  aria-hidden="true"
                  className="row-span-3 grid size-11 place-items-center border border-background/20 text-lg leading-none lg:row-auto lg:size-auto lg:border-0"
                >
                  {reading.emoji}
                </p>
                <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-background/45 lg:hidden">
                  <span>#{String(absoluteIndex + 1).padStart(2, "0")}</span>
                  <span className="text-right">{readingDate}</span>
                </div>
                <h3 className="font-serif text-xl leading-tight text-background sm:text-2xl">
                  {reading.title}
                </h3>
                <p className="text-sm text-background/65">{reading.author}</p>
                <p className="hidden text-xs uppercase tracking-[0.12em] text-background/45 lg:block">
                  {readingDate}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {totalPages > 1 ? (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-background/70">
            {landingContent.archiveSection.pageLabel} {page + 1}{" "}
            {landingContent.archiveSection.pageConnector} {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              aria-label={landingContent.archiveSection.previousLabel}
              className="inline-flex size-9 items-center justify-center border border-background/25 bg-transparent text-background/70 transition-colors hover:border-background hover:text-background"
              onClick={showPreviousPage}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={15} />
            </button>
            <button
              aria-label={landingContent.archiveSection.nextLabel}
              className="inline-flex size-9 items-center justify-center border border-background/25 bg-transparent text-background/70 transition-colors hover:border-background hover:text-background"
              onClick={showNextPage}
              type="button"
            >
              <ArrowRight aria-hidden="true" size={15} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
