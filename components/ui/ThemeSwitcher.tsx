"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ThemeSwitcherProps {
  showLabel?: boolean;
}

export function ThemeSwitcher({ showLabel = false }: ThemeSwitcherProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const tA11y = useTranslations("Accessibility");
  const tCommon = useTranslations("Common");

  const isDark = mounted ? theme === "dark" : true;
  const label = isDark ? tA11y("themeToggleToLight") : tA11y("themeToggleToDark");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={mounted ? isDark : undefined}
      title={label}
      className="group relative inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
    >
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        {!mounted ? (
          <span className="h-3.5 w-3.5 rounded-full border border-current opacity-60" />
        ) : isDark ? (
          <Moon
            key="moon"
            className="theme-switch-icon h-4 w-4"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        ) : (
          <Sun
            key="sun"
            className="theme-switch-icon h-4 w-4"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        )}
      </span>
      {showLabel && (
        <span className="text-[var(--text-secondary)]">
          {mounted ? (isDark ? tCommon("themeDark") : tCommon("themeLight")) : tCommon("themeLabel")}
        </span>
      )}
    </button>
  );
}
