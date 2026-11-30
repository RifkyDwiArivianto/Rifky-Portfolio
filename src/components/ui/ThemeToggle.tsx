"use client";

import { Icon } from "@/components/ui/Icon";
import { toggleTheme } from "@/lib/theme";

interface ThemeToggleProps {
  /** "icon" = tombol bulat di navbar (desktop), "menu" = tombol lebar di menu layar penuh */
  variant?: "icon" | "menu";
}

export function ThemeToggle({ variant = "icon" }: ThemeToggleProps) {
  if (variant === "menu") {
    return (
      <button className="btn ghost" type="button" onClick={toggleTheme}>
        Ganti tema
        <Icon name="contrast" size={20} strokeWidth={2} />
      </button>
    );
  }

  return (
    <button
      className="icon-btn theme-btn"
      type="button"
      aria-label="Ganti tema"
      data-tip="Ganti tema"
      onClick={toggleTheme}
    >
      <Icon name="contrast" size={20} strokeWidth={2} />
    </button>
  );
}
