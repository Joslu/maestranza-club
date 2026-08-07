import { Link } from "react-router-dom";
import { landingContent } from "../../data/mockData";
import { Container } from "../ui/Container";
import { ThemeToggle } from "../ui/ThemeToggle";

export function PublicHeader() {
  return (
    <header className="border-b border-border bg-background/95">
      <Container className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-4 sm:min-h-20 sm:flex-nowrap sm:py-0">
        <Link className="font-serif text-3xl leading-none" to="/">
          {landingContent.brand}
        </Link>
        <nav
          aria-label="Navegación pública"
          className="order-3 flex w-full items-center gap-4 border-t border-border pt-3 text-sm text-muted sm:order-none sm:w-auto sm:border-t-0 sm:pt-0"
        >
          <a className="flex-1 transition-colors hover:text-accent sm:flex-none" href="/#lectura-actual">
            {landingContent.nav.reading}
          </a>
          <span aria-hidden="true" className="text-border sm:hidden">
            /
          </span>
          <a className="flex-1 text-right transition-colors hover:text-accent sm:flex-none sm:text-left" href="/#el-club">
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
