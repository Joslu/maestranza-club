import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { ThemeToggle } from "../ui/ThemeToggle";

type ClubHeaderProps = {
  readingTitle: string;
};

export function ClubHeader({ readingTitle }: ClubHeaderProps) {
  return (
    <header className="border-b border-border bg-background/95">
      <Container className="flex min-h-20 flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
          <Link className="font-serif text-3xl leading-none" to="/club">
            Maestranza
          </Link>
          <span className="truncate text-sm text-muted">Lectura actual: {readingTitle}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">José Luis</span>
          <ThemeToggle />
          <Button to="/" variant="secondary">
            Salir
          </Button>
        </div>
      </Container>
    </header>
  );
}
