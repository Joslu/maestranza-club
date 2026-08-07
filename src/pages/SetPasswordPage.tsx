import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { getSupabaseClient } from "../lib/supabase";

export function SetPasswordPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const supabase = getSupabaseClient();

    async function checkSession() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!isMounted) return;

        if (!session?.user) {
          setError("Inicia sesión con tu acceso temporal para completar tu perfil.");
          return;
        }

        setUser(session.user);
      } catch {
        if (isMounted) {
          setError("No se pudo verificar la invitación.");
        }
      } finally {
        if (isMounted) {
          setIsCheckingSession(false);
        }
      }
    }

    checkSession();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted && session?.user) {
        setUser(session.user);
        setError("");
        setIsCheckingSession(false);
      }
    });

    return () => {
      isMounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    const formData = new FormData(event.currentTarget);
    const username = String(formData.get("username") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const passwordConfirmation = String(formData.get("passwordConfirmation") ?? "");

    if (username.length < 2) {
      setError("Escribe un username de al menos 2 caracteres.");
      setIsSaving(false);
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      setIsSaving(false);
      return;
    }

    if (password !== passwordConfirmation) {
      setError("Las contraseñas no coinciden.");
      setIsSaving(false);
      return;
    }

    try {
      const supabase = getSupabaseClient();
      const { error: updateError } = await supabase.auth.updateUser({
        password,
        data: {
          username,
        },
      });

      if (updateError) {
        setError("No se pudo guardar tu acceso. Inténtalo otra vez.");
        return;
      }

      navigate("/club", { replace: true });
    } catch {
      setError("No se pudo conectar con el acceso del club.");
    } finally {
      setIsSaving(false);
    }
  }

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
                Crea tu acceso
              </h1>
              <p className="mt-5 max-w-md leading-7 text-muted">
                Define tu username y una contraseña nueva para entrar al espacio del club.
              </p>

              {isCheckingSession ? (
                <p className="mt-9 text-sm text-muted">Verificando invitación...</p>
              ) : (
                <form className="mt-9 grid max-w-md gap-5" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-sm font-semibold" htmlFor="username">
                      Username
                    </label>
                    <input
                      autoComplete="nickname"
                      className="mt-2 h-12 w-full rounded-[3px] border border-border bg-background px-3 text-foreground"
                      defaultValue={user?.user_metadata.username ?? ""}
                      id="username"
                      name="username"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold" htmlFor="password">
                      Contraseña
                    </label>
                    <input
                      autoComplete="new-password"
                      className="mt-2 h-12 w-full rounded-[3px] border border-border bg-background px-3 text-foreground"
                      id="password"
                      minLength={8}
                      name="password"
                      required
                      type="password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold" htmlFor="passwordConfirmation">
                      Confirmar contraseña
                    </label>
                    <input
                      autoComplete="new-password"
                      className="mt-2 h-12 w-full rounded-[3px] border border-border bg-background px-3 text-foreground"
                      id="passwordConfirmation"
                      minLength={8}
                      name="passwordConfirmation"
                      required
                      type="password"
                    />
                  </div>
                  {error ? (
                    <p className="text-sm leading-6 text-muted" role="alert">
                      {error}
                    </p>
                  ) : null}
                  <Button disabled={isSaving || !user} fullWidth type="submit">
                    {isSaving ? "Guardando..." : "Entrar al club"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
