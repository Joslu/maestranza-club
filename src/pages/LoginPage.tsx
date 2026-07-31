import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { ThemeToggle } from "../components/ui/ThemeToggle";

export function LoginPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Container className="grid min-h-screen gap-10 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <section className="mx-auto w-full max-w-md rounded-[4px] border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <Link className="font-serif text-3xl leading-none" to="/">
              Maestranza
            </Link>
            <ThemeToggle />
          </div>
          <div className="mt-12">
            <Link className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent" to="/">
              <ArrowLeft aria-hidden="true" size={16} />
              Volver al inicio
            </Link>
            <h1 className="mt-8 font-sans text-5xl font-semibold leading-[1.02]">
              Entra al espacio del club
            </h1>
            <p className="mt-5 leading-7 text-muted">
              El acceso está limitado a integrantes de Maestranza. Por ahora, este formulario es
              parte del prototipo visual.
            </p>
          </div>
          <form className="mt-9 grid gap-5" onSubmit={(event) => event.preventDefault()}>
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
        </section>
        <section className="hidden rounded-[4px] border border-border bg-surface p-6 lg:block" aria-label="Vista editorial">
          <div className="flex min-h-[620px] flex-col justify-between border border-border bg-surface-muted p-8">
            <p className="max-w-sm font-serif text-5xl leading-[1.02]">
              Una mesa pequeña, una lectura en común y el registro suficiente para volver a la conversación.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-border pt-8 text-sm text-muted">
              <p>Lectura actual</p>
              <p className="text-right">El concepto de la angustia</p>
              <p>Encuentro</p>
              <p className="text-right">31 de enero, 4:00 p. m.</p>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
