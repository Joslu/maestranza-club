import { Container } from "../ui/Container";

function BrandIcon({ brand }: { brand: "discord" | "instagram" }) {
  if (brand === "instagram") {
    return (
      <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17">
        <rect height="18" rx="5" stroke="currentColor" strokeWidth="1.7" width="18" x="3" y="3" />
        <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17.5" cy="6.5" fill="currentColor" r="1" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" fill="currentColor" height="17" viewBox="0 0 24 24" width="17">
      <path d="M19.54 5.33a16.7 16.7 0 0 0-4.1-1.27l-.5 1.02a15.2 15.2 0 0 0-5.88 0l-.5-1.02a16.7 16.7 0 0 0-4.1 1.27C1.86 9.05 1.15 12.68 1.5 16.26a16.7 16.7 0 0 0 5.04 2.55l1.22-1.62c-.67-.25-1.3-.56-1.9-.92l.47-.36c3.67 1.7 7.64 1.7 11.27 0l.48.36c-.6.36-1.24.67-1.91.92l1.22 1.62a16.7 16.7 0 0 0 5.04-2.55c.42-4.15-.72-7.75-2.89-10.93ZM8.8 14.2c-1.1 0-2-.98-2-2.19s.88-2.2 2-2.2c1.13 0 2.02.99 2 2.2 0 1.21-.88 2.19-2 2.19Zm6.4 0c-1.1 0-2-.98-2-2.19s.88-2.2 2-2.2c1.13 0 2.02.99 2 2.2 0 1.21-.88 2.19-2 2.19Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex items-center justify-between gap-6 text-sm text-muted">
        <p className="font-serif text-xl leading-none text-foreground">Maestranza</p>
        <nav aria-label="Redes sociales" className="flex items-center gap-5">
          <a
            aria-label="Instagram de Maestranza"
            className="inline-flex items-center text-foreground transition-opacity hover:opacity-70"
            href="https://www.instagram.com/maestranzacl"
            rel="noreferrer"
            target="_blank"
            title="Instagram"
          >
            <BrandIcon brand="instagram" />
          </a>
          <a
            aria-label="Discord de Maestranza"
            className="inline-flex items-center text-foreground transition-opacity hover:opacity-70"
            href="https://discord.gg/zRHKeJ6sTw"
            rel="noreferrer"
            target="_blank"
            title="Discord"
          >
            <BrandIcon brand="discord" />
          </a>
        </nav>
      </Container>
    </footer>
  );
}
