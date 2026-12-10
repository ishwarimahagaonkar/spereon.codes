"use client";

import { Fragment, useEffect, useRef } from "react";
import { Sparkle, Squiggle } from "@/components/illustrations/doodles";

/**
 * The large tagline moment (SKILL.md B11). Words start muted and reach full
 * colour one at a time, in reading order, as the section scrolls up the
 * screen. A rAF throttled scroll reading runs only while the section is near
 * the viewport. Each sentence gets its own line, so breaks follow the thought.
 */
export function TaglineReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const sentences = text.split(/(?<=\.)\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".tagline-word"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.dataset.on = ""));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the text enters the lower 15% of the screen, 1 half a screen later.
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - top) / (vh * 0.5)));
      const count = Math.round(progress * words.length);
      words.forEach((w, i) => {
        if (i < count) w.dataset.on = "";
        else delete w.dataset.on;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    let listening = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        window.addEventListener("scroll", onScroll, { passive: true }); // design-allow: rAF throttled, only while near view (B11)
        listening = true;
        update();
      } else if (!entry.isIntersecting && listening) {
        window.removeEventListener("scroll", onScroll);
        listening = false;
        update();
      }
    });
    io.observe(el);
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <section aria-label="Our promise" className="py-20 sm:py-24">
      <div className="container-site relative text-center">
        <Sparkle className="mx-auto h-6 w-6 text-sun" />
        <p ref={ref} className="heading-3 mx-auto mt-8 max-w-[680px] text-ink lg:heading-2">
          {sentences.map((sentence, si) => (
            <span key={si} className="block text-balance">
              {sentence.split(" ").map((word, wi) => (
                <Fragment key={wi}>
                  <span className="tagline-word">{word}</span>{" "}
                </Fragment>
              ))}
            </span>
          ))}
        </p>
        <Squiggle className="mx-auto mt-8 h-4 w-16 text-coral" />
      </div>
    </section>
  );
}
