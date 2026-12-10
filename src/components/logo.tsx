import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  variant?: "default" | "light";
};

/** The S mark plus the lowercase "spereon.codes" wordmark from the brand files. */
export function Logo({ className = "", variant = "default" }: LogoProps) {
  const light = variant === "light";

  return (
    <Link
      href="/"
      className={`focus-ring inline-flex items-center gap-2 rounded-full ${className}`}
      aria-label="Spereon.codes home"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-navy">
        <Image
          src="/brand/logo-spereon-dark.jpeg"
          alt=""
          width={40}
          height={40}
          className="h-full w-full object-cover"
        />
      </span>
      <span className={`heading-6 ${light ? "text-white" : "text-ink"}`}>
        spereon
        <span className={light ? "text-white/70" : "text-cobalt"}>.codes</span>
      </span>
    </Link>
  );
}
