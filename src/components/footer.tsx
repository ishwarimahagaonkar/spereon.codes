"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  EnvelopeSimpleIcon,
  MapPinIcon,
  PaperPlaneTiltIcon,
  PhoneIcon,
} from "@phosphor-icons/react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/social-icons";
import { Logo } from "@/components/logo";
import { divisions, products, siteConfig } from "@/lib/data";
import { DUR, EASE, REVEAL_Y } from "@/lib/motion";

const companyLinks = [
  { href: "/about", label: "About us" },
  // { href: "/careers", label: "Careers" }, // re-enable when hiring opens
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const resourceLinks = [
  { href: "/blog", label: "Insights" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms", label: "Terms and conditions" },
];

const fadeUp = {
  hidden: { opacity: 0, y: REVEAL_Y },
  show: { opacity: 1, y: 0, transition: { duration: DUR.reveal, ease: EASE } },
};

const CURVE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const linkClass = `focus-ring body-6 rounded text-white/70 transition-colors duration-300 ${CURVE} hover:text-sun`;
const headingClass = "title-4 text-white";

function LinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((l) => (
        <li key={`${l.href}-${l.label}`}>
          <Link href={l.href} className={linkClass}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address, like name@company.com.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  const socials = [
    { icon: LinkedinIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
    { icon: TwitterIcon, href: siteConfig.social.twitter, label: "Twitter" },
    { icon: FacebookIcon, href: siteConfig.social.facebook, label: "Facebook" },
    { icon: InstagramIcon, href: siteConfig.social.instagram, label: "Instagram" },
  ];

  return (
    <footer className="bg-navy-block text-white">
      <div className="container-site py-16 sm:py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-12 lg:grid-cols-[1.4fr_2fr]"
        >
          <motion.div variants={fadeUp}>
            <Logo variant="light" />
            <p className="body-6 mt-6 max-w-sm text-white/70">
              Digital marketing first, backed by our own software products,
              SaaS subscriptions and market research. Creativity, strategy,
              technology and data for growing businesses.
            </p>
            <div className="mt-6 space-y-3">
              <a href={`mailto:${siteConfig.email}`} className={`${linkClass} flex items-center gap-3`}>
                <EnvelopeSimpleIcon size={18} weight="duotone" className="text-sun" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className={`${linkClass} flex items-center gap-3`}
              >
                <PhoneIcon size={18} weight="duotone" className="text-sun" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <p className="body-6 flex items-center gap-3 text-white/70">
                <MapPinIcon size={18} weight="duotone" className="text-sun" aria-hidden="true" />
                {siteConfig.address}
              </p>
            </div>
            <ul className="mt-6 flex gap-3">
              {socials.map(({ icon: SocialIcon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-[color,background-color,border-color,transform] duration-300 ${CURVE} hover:-translate-y-0.5 hover:border-sun hover:bg-sun hover:text-night`}
                  >
                    <SocialIcon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="grid gap-10 sm:grid-cols-3">
            <motion.div variants={fadeUp}>
              <h2 className={headingClass}>What we offer</h2>
              <LinkList
                items={divisions.map((d) => ({ href: `/services/${d.slug}`, label: d.title }))}
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <h2 className={headingClass}>Products</h2>
              <LinkList items={products.map((p) => ({ href: `/products/${p.slug}`, label: p.name }))} />
              <h2 className={`${headingClass} mt-8`}>Company</h2>
              <LinkList items={companyLinks} />
            </motion.div>

            <motion.div variants={fadeUp}>
              <h2 className={headingClass}>Resources</h2>
              <LinkList items={resourceLinks} />
              <h2 className={`${headingClass} mt-8`}>Newsletter</h2>
              <p className="body-6 mt-4 text-white/70">
                Product updates and engineering insights, monthly.
              </p>
              {subscribed ? (
                <p role="status" className="body-5 mt-4 text-sun">
                  You&apos;re subscribed. Look out for our next update.
                </p>
              ) : (
                <form onSubmit={subscribe} className="mt-4" noValidate>
                  <div className="flex overflow-hidden rounded-full border border-white/15 bg-white/5 focus-within:border-sun">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address for the newsletter
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="you@company.com"
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? "newsletter-error" : undefined}
                      className="body-6 w-full bg-transparent px-4 py-2 text-white placeholder:text-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className={`flex items-center bg-sun px-4 text-night transition-colors duration-300 ${CURVE} hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun`}
                    >
                      <PaperPlaneTiltIcon size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" className="caption-5 mt-2 text-coral">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        </motion.div>

        <div className="caption-2 mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Spereon.codes. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className={linkClass}>
              Privacy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
