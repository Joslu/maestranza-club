import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { ThemeToggle } from "../components/ui/ThemeToggle";

export function LoginPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Container className="grid min-h-screen place-items-center py-8">
        <section className="flex min-h-[620px] w-full max-w-lg flex-col rounded-[4px] border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <Link className="font-serif text-3xl leading-none" to="/">
              Maestranza
            </Link>
            <ThemeToggle />
          </div>
          <div className="flex flex-1 items-center">
            <div className="w-full">
              <Link className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent" to="/">
                <ArrowLeft aria-hidden="true" size={16} />
                Volver al inicio
              </Link>
              <h1 className="mt-8 max-w-md font-sans text-5xl font-semibold leading-[1.02]">
                Entra al espacio del club
              </h1>
              <p className="mt-5 max-w-md leading-7 text-muted">
                Copy pendiente de definir.
              </p>
              <form className="mt-9 grid max-w-md gap-5" onSubmit={(event) => event.preventDefault()}>
                <div>
                  <label className="block text-sm font-semibold" htmlFor="email">
                    Correo electrónico
                  </label>
                  <input
                    autoComplete="email"
                    className="mt-2 h-12 w-full rounded-[3px] border border-border bg-background px-3 text-foreground"
                    id="email"
                    name="email"
                    type="email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold" htmlFor="password">
                    Contraseña
                  </label>
                  <input
                    autoComplete="current-password"
                    className="mt-2 h-12 w-full rounded-[3px] border border-border bg-background px-3 text-foreground"
                    id="password"
                    name="password"
                    type="password"
                  />
                </div>
                <Button fullWidth to="/club">
                  Entrar
                </Button>
                <a className="text-center text-sm text-muted transition-colors hover:text-foreground" href="#recuperar">
                  Olvidé mi contraseña
                </a>
              </form>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
