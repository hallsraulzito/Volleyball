import { useEffect, useState } from "react";
import { nextTheme, resolveTheme, type Theme } from "./theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial: Theme = "dark";
    try {
      initial = resolveTheme(localStorage.getItem("volleyball-theme"));
    } catch {
      /* Armazenamento opcional. */
    }
    document.documentElement.setAttribute("data-theme", initial);
    setTheme(initial);
    setReady(true);
  }, []);

  function toggle() {
    const next = nextTheme(theme);
    document.documentElement.setAttribute("data-theme", next);
    setTheme(next);
    try {
      localStorage.setItem("volleyball-theme", next);
    } catch {
      /* O tema ainda funciona sem armazenamento. */
    }
  }

  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      disabled={!ready}
      aria-pressed={!isDark}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
          </>
        ) : (
          <path d="M20.8 13a9 9 0 1 1-9.8-9.8A7 7 0 0 0 20.8 13Z" />
        )}
      </svg>
      <span>{isDark ? "Modo claro" : "Modo escuro"}</span>
    </button>
  );
}
