import { Link } from "react-router-dom";
import { landingContent } from "../../data/mockData";
import { Container } from "../ui/Container";
import { ThemeToggle } from "../ui/ThemeToggle";

export function PublicHeader() {
  return (
    <header className="border-b border-border bg-background/95">
      <Container className="flex min-h-20 items-center justify-between gap-5">
        <Link className="font-serif text-3xl leading-none" to="/">
          {landingContent.brand}
        </Link>
        <nav aria-label="Navegación pública" className="hidden items-center gap-8 text-sm text-muted sm:flex">
          <a className="transition-colors hover:text-accent" href="/#lectura-actual">
            {landingContent.nav.reading}
          </a>
          <a className="transition-colors hover:text-accent" href="/#el-club">
            {landingContent.nav.club}
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <span className="hidden border border-border px-4 py-2 text-sm font-semibold text-muted sm:inline-flex">
            {landingContent.nav.access}
          </span>
        </div>
      </Container>
    </header>
  );
}
