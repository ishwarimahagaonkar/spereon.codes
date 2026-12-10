"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { forces, type Force } from "@/lib/marketing";
import {
  CreativityArt,
  DataArt,
  StrategyArt,
  TechnologyArt,
} from "@/components/illustrations/spot-art";
import { Reveal } from "@/components/reveal";
import { DUR, EASE } from "@/lib/motion";

const art: Record<Force["key"], (props: { className?: string }) => React.ReactNode> = {
  creativity: CreativityArt,
  strategy: StrategyArt,
  technology: TechnologyArt,
  data: DataArt,
};

/**
 * Problem to solution: the four things growth needs. From lg (with motion
 * allowed) the illustration is pinned and changes as each statement crosses
 * the middle of the screen; otherwise every statement shows its own.
 */
export function FourForces() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="forces-heading" className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal className="max-w-[680px]">
          <p className="eyebrow-rule">Why it works</p>
          <h2 id="forces-heading" className="heading-4 mt-4 sm:heading-3 lg:heading-2">
            Growth needs four things working together.
          </h2>
          <p className="body-3 mt-4 text-muted lg:body-7">
            Each one matters, and none of them works alone.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-16 lg:mt-16 lg:grid-cols-2">
          <ol className="flex flex-col gap-16 lg:gap-0">
            {forces.map((force, i) => {
              const Art = art[force.key];
              return (
                <li
                  key={force.key}
                  ref={(el) => {
                    steps.current[i] = el;
                  }}
                  data-index={i}
                  data-active={active === i ? "" : undefined}
                  className="forces-step flex flex-col justify-center"
                >
                  <Reveal>
                    <div className="forces-inline mb-6">
                      <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-surface-raised p-4">
                        <Art className="h-full w-full" />
                      </div>
                    </div>
                    <p className="caption-1 flex items-center gap-3 text-cobalt">
                      <span className="caption-3 flex h-8 w-8 items-center justify-center rounded-full bg-sun text-night">
                        {force.number}
                      </span>
                      {force.name}
                    </p>
                    <h3 className="heading-5 mt-4 lg:heading-4">{force.title}</h3>
                    <p className="body-3 mt-3 max-w-md text-muted lg:body-7">{force.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>

          <div className="forces-pinned" aria-hidden="true">
            <div className="sticky top-0 flex h-screen items-center">
              <div className="relative mx-auto aspect-square w-full max-w-md rounded-3xl bg-surface-raised">
                {forces.map((force, i) => {
                  const Art = art[force.key];
                  const on = active === i;
                  return (
                    <motion.div
                      key={force.key}
                      className="absolute inset-12"
                      initial={false}
                      animate={
                        on
                          ? { opacity: 1, scale: 1, rotate: 0 }
                          : { opacity: 0, scale: 0.92, rotate: -4 }
                      }
                      transition={{ duration: DUR.layout, ease: EASE }}
                    >
                      <Art className="h-full w-full" />
                    </motion.div>
                  );
                })}
                <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
                  <span className="caption-1 text-muted">
                    {forces[active].number} {forces[active].name}
                  </span>
                  <span className="flex gap-2">
                    {forces.map((force, i) => (
                      <span
                        key={force.key}
                        className={`h-2 w-2 rounded-full transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active === i ? "bg-cobalt" : "bg-line"
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
