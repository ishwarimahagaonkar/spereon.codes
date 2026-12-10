"use client";

import { motion } from "framer-motion";
import { DUR, EASE, REVEAL_Y } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

const viewport = { once: true, margin: "-60px" } as const;

export function Reveal({ children, delay = 0, className, y = REVEAL_Y }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: DUR.reveal, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealX({
  children,
  x = 48,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  x?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewport}
      transition={{ duration: DUR.reveal, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: REVEAL_Y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: DUR.reveal, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
