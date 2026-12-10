import type { CSSProperties } from "react";

/**
 * Cut-paper sticker: white outline, soft shadow and a slight tilt that eases
 * toward level on hover. Content inside should use a 16px radius
 * (`rounded-2xl`) so it nests inside the 24px outer corner.
 */
export function Sticker({
  children,
  rotate = 0,
  className = "",
}: {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
}) {
  return (
    <div
      className={`sticker ${className}`}
      style={{ "--r": `${rotate}deg` } as CSSProperties}
    >
      {children}
    </div>
  );
}
