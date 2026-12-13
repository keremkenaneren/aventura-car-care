"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ThemeSwitcherProps {
  showLabel?: boolean;
}

export function ThemeSwitcher({ showLabel = false }: ThemeSwitcherProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();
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
      className="group relative inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
    >
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        {!mounted ? (
          <span className="h-3.5 w-3.5 rounded-full border border-current opacity-60" />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="moon"
                initial={prefersReduced ? false : { opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="sun"
                initial={prefersReduced ? false : { opacity: 0, rotate: 45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.7 }}
                transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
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
