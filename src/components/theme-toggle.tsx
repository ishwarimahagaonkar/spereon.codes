"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // The saved theme is only known in the browser: read it after mount so the
  // server HTML and the first client render match.
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-cobalt hover:text-cobalt"
    >
      {mounted ? (
        dark ? (
          <SunIcon size={18} weight="bold" aria-hidden="true" />
        ) : (
          <MoonIcon size={18} weight="bold" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}
