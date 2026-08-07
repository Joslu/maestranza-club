import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";
import { ClubHeader } from "../components/layout/ClubHeader";
import { Container } from "../components/ui/Container";
import { CurrentReading } from "../components/reading/CurrentReading";
import { NextMeeting } from "../components/reading/NextMeeting";
import { currentReading } from "../data/mockData";
import { getUserDisplayName, hasCompletedAccessSetup } from "../lib/auth";
import { getSupabaseClient } from "../lib/supabase";

export function ClubPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function checkSession() {
      try {
        const supabase = getSupabaseClient();
        const {
          data: { user: currentUser },
        } = await supabase.auth.getUser();

        if (!isMounted) return;

        if (!currentUser) {
          navigate("/login", { replace: true });
          return;
        }

        if (!hasCompletedAccessSetup(currentUser)) {
          navigate("/set-password", { replace: true });
          return;
        }

        setUser(currentUser);
      } catch {
        if (isMounted) {
          navigate("/login", { replace: true });
        }
      } finally {
        if (isMounted) {
          setIsCheckingSession(false);
        }
      }
    }

    checkSession();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  async function handleSignOut() {
    const supabase = getSupabaseClient();
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  }

  if (isCheckingSession) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-6 text-foreground">
        <p className="text-sm text-muted">Verificando acceso...</p>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const userLabel = getUserDisplayName(user);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ClubHeader
        onSignOut={handleSignOut}
        readingTitle={currentReading.title}
        userLabel={userLabel}
      />
      <main className="py-12 sm:py-16">
        <Container>
          <section className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Club privado</p>
            <h1 className="mt-4 font-sans text-5xl font-semibold leading-[1.02] sm:text-7xl">Hola.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">Este espacio es solo para integrantes del club.</p>
          </section>

          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <CurrentReading compact reading={currentReading} />
            <NextMeeting />
          </div>
        </Container>
      </main>
    </div>
  );
}
