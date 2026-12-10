"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { DUR, EASE } from "@/lib/motion";

const MARKETING = "/services/digital-marketing";

const links = [
  { href: MARKETING, label: "Marketing" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
  // { href: "/careers", label: "Careers" }, // re-enable when hiring opens
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/services") {
    return pathname.startsWith("/services") && !pathname.startsWith(MARKETING);
  }
  return pathname.startsWith(href);
}

const CURVE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const menuItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.layout, ease: EASE } },
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scrolled state without a scroll listener: watch a 1px marker at the top.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      rootMargin: "12px 0px 0px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // While the menu is open: Escape closes it, focus returns to the toggle,
  // and the page behind stops scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px"
      />

      <header className="pointer-events-none sticky top-0 z-50 px-4 pt-4">
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto relative isolate mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-line px-3 py-2 backdrop-blur-xl lg:w-fit lg:gap-8"
          style={{ backgroundColor: "var(--nav-bg)" }}
        >
          {/* Stronger surface once scrolled; fades in (opacity only) */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 -z-10 rounded-full bg-surface shadow-[var(--sticker-shadow)] transition-opacity duration-300 ${CURVE} ${
              scrolled || open ? "opacity-100" : "opacity-0"
            }`}
          />

          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`focus-ring group title-4 relative block rounded-full px-3 py-2 transition-colors duration-300 ${CURVE} ${
                      active ? "text-cobalt" : "text-muted hover:text-ink"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-sun transition-transform duration-500 ${CURVE} ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact" className="btn-primary button-sm hidden lg:inline-flex">
              Book a free consultation
              <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-4">
                <span
                  className={`absolute top-0 left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-500 motion-reduce:transition-none ${CURVE} ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-500 motion-reduce:transition-none ${CURVE} ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.hover, ease: EASE }}
            className="fixed inset-0 z-40 bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
              className="container-site flex h-full flex-col justify-center gap-2 pt-24 pb-12"
            >
              {links.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <motion.li key={link.href} variants={menuItem}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`focus-ring heading-4 inline-flex items-center gap-3 rounded-2xl py-2 ${
                        active ? "text-cobalt" : "text-ink"
                      }`}
                    >
                      {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sun" />}
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
              <motion.li variants={menuItem} className="mt-6">
                <Link href="/contact" onClick={close} className="btn-primary button-md">
                  Book a free consultation
                  <ArrowRightIcon size={18} weight="bold" aria-hidden="true" />
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
