export type ThemeMode = "light" | "dark" | "system";

export interface NavItem {
  name: string;
  href: string;
  icon: string;
  badge?: string;
}
