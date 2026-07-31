import { Container } from "../ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-xl text-foreground">Maestranza</p>
        <p>Club de lectura</p>
        <p>Tlaxcala, México</p>
      </Container>
    </footer>
  );
}
