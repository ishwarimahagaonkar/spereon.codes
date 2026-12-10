"use client";

import { useCallback, useState } from "react";
import { SplashScreen } from "@/components/splash-screen";
import { SITE_REVEALED_EVENT } from "@/lib/motion";

type SplashScreenLoaderProps = {
  children: React.ReactNode;
};

export function SplashScreenLoader({ children }: SplashScreenLoaderProps) {
  // Always start hidden (matching the server HTML) and reveal via a real
  // state transition — SplashScreen calls onComplete immediately when the
  // splash is skipped, so returning visitors reveal right after hydration.
  const [isRevealed, setIsRevealed] = useState(false);

  const revealSite = useCallback(() => {
    document.body.classList.remove("splash-pending");
    document.documentElement.dataset.revealed = "1";
    window.dispatchEvent(new Event(SITE_REVEALED_EVENT));
    setIsRevealed(true);
  }, []);

  return (
    <>
      <div
        // No transform once revealed: a lingering translate would become the
        // containing block for the fixed mobile menu.
        className={`site-content flex min-h-full flex-1 flex-col transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isRevealed ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {children}
      </div>
      <SplashScreen onComplete={revealSite} />
    </>
  );
}
