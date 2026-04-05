export const THEME_STORAGE_KEY = "smartstudy-theme";
export type AppTheme = "light" | "dark";

export function isAppTheme(value: string | null | undefined): value is AppTheme {
  return value === "light" || value === "dark";
}
