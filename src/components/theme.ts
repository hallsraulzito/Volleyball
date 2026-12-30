export type Theme = "light" | "dark";

export function resolveTheme(saved: string | null): Theme {
  return saved === "light" ? "light" : "dark";
}

export function nextTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}
