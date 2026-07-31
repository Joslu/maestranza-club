import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { ThemeToggle } from "../ui/ThemeToggle";

export function PublicHeader() {
  return (
    <header className="border-b border-border bg-background/95">
      <Container className="flex min-h-20 items-center justify-between gap-5">
        <Link className="font-serif text-3xl leading-none" to="/">
          Maestranza
        </Link>
        <nav aria-label="Navegación pública" className="hidden items-center gap-8 text-sm text-muted sm:flex">
          <a className="transition-colors hover:text-accent" href="/#lectura-actual">
            Lectura actual
          </a>
          <a className="transition-colors hover:text-accent" href="/#el-club">
            El club
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button to="/login" variant="secondary">
            Entrar
          </Button>
        </div>
      </Container>
    </header>
  );
}
