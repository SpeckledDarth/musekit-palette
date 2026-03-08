"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  darkModeOption?: "user-choice" | "force-light" | "force-dark";
}

export function ThemeToggle({ darkModeOption = "user-choice" }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("palette-theme");
    if (darkModeOption === "force-dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("palette-theme", "dark");
      setIsDark(true);
    } else if (darkModeOption === "force-light") {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("palette-theme", "light");
      setIsDark(false);
    } else {
      const dark = stored === "dark";
      setIsDark(dark);
      if (dark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
    setMounted(true);
  }, [darkModeOption]);

  if (!mounted) {
    return <div style={{ width: 36, height: 36 }} />;
  }

  if (darkModeOption !== "user-choice") {
    return null;
  }

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("palette-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("palette-theme", "light");
    }
  };

  const Icon = isDark ? Sun : Moon;

  return (
    <button
      onClick={toggle}
      style={{
        width: 36,
        height: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "var(--muted-fg)",
        transition: "color var(--transition-duration, 150ms) var(--transition-easing, ease-out)",
        borderRadius: 8,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = "var(--foreground-color)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = "var(--muted-fg)"; }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-testid="theme-toggle"
    >
      <Icon style={{ width: 20, height: 20 }} />
    </button>
  );
}
