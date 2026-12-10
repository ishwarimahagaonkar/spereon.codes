"use client";

import { useSyncExternalStore } from "react";
import { SITE_REVEALED_EVENT } from "@/lib/motion";

function subscribe(onChange: () => void) {
  window.addEventListener(SITE_REVEALED_EVENT, onChange);
  return () => window.removeEventListener(SITE_REVEALED_EVENT, onChange);
}

const isRevealed = () => document.documentElement.dataset.revealed === "1";
const onServer = () => false;

/**
 * True once the splash screen has handed over to the site, so entrance
 * animations play where the visitor can see them.
 */
export function useSiteRevealed() {
  return useSyncExternalStore(subscribe, isRevealed, onServer);
}
