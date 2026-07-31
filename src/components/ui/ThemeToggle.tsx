import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../theme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      aria-label={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      aria-pressed={isDark}
      className="inline-flex size-11 items-center justify-center rounded-[3px] border border-border bg-transparent text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:bg-foreground active:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
      onClick={toggleTheme}
      type="button"
    >
      {isDark ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
    </button>
  );
}
