import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { ThemeToggle } from "../ui/ThemeToggle";

type ClubHeaderProps = {
  onSignOut: () => void;
  readingTitle: string;
  userLabel: string;
};

export function ClubHeader({ onSignOut, readingTitle, userLabel }: ClubHeaderProps) {
  const greeting = `@${userLabel.replace(/^@/, "")}`;

  return (
    <header className="border-b border-border bg-background/95">
      <Container className="flex min-h-16 items-center gap-4 py-3 sm:min-h-20 sm:py-0">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Link className="font-serif text-3xl leading-none" to="/club">
            Maestranza
          </Link>
          <span className="max-w-48 truncate text-sm font-light leading-5 text-muted sm:hidden">
            {greeting}
          </span>
          <div className="hidden min-w-0 text-sm sm:block">
            <span className="min-w-0 leading-5 text-muted">
              Lectura actual: <span className="text-foreground">{readingTitle}</span>
            </span>
          </div>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden max-w-44 truncate text-right text-sm font-light text-muted sm:block">
            {greeting}
          </span>
          <ThemeToggle />
          <Button onClick={onSignOut} type="button" variant="secondary">
            Salir
          </Button>
        </div>
      </Container>
    </header>
  );
}
