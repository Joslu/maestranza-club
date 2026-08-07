import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";
import { ClubHeader } from "../components/layout/ClubHeader";
import { Container } from "../components/ui/Container";
import { ClubReadingHero } from "../components/reading/ClubReadingHero";
import { ReadingMaterials } from "../components/reading/ReadingMaterials";
import { ReadingPromptNotes } from "../components/reading/ReadingPromptNotes";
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
      <main className="py-12 sm:py-20">
        <Container>
          <section className="mb-12 border-b border-border pb-8 sm:mb-16">
            <h1 className="font-serif text-4xl leading-[1.02] sm:text-5xl">
              Hola @{userLabel}.
            </h1>
          </section>

          <div className="grid gap-14 sm:gap-16">
            <ClubReadingHero reading={currentReading} />
            <ReadingMaterials materials={currentReading.materials} />
            <ReadingPromptNotes reading={currentReading} />
            <footer className="border-t border-border pt-8 text-center">
              <p className="mx-auto max-w-xl font-serif text-lg leading-7 text-muted">
                ¿Prefieres ver morir o ver nacer una estrella?
              </p>
            </footer>
          </div>
        </Container>
      </main>
    </div>
  );
}
