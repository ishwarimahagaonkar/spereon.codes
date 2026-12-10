// Spot illustrations in the sticker style: flat shapes, a white outline drawn
// under each silhouette (`.art-outline`), a soft shadow (`.sticker-art`).
// Fixed brand colours so they read the same in light and dark themes.
// Decorative only: no numbers, ratings or text, so nothing reads as a claim.

const C = {
  navy: "#112250",
  cobalt: "#274690",
  sky: "#4F7FFF",
  skyLight: "#C9D6F5",
  skyPale: "#EEF2FB",
  sun: "#FFC94A",
  coral: "#FF6B57",
  cream: "#F3EEE3",
  white: "#FFFFFF",
};

type ArtProps = { className?: string };

function Art({ className = "", children }: ArtProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 240 240" className={`sticker-art ${className}`} aria-hidden="true">
      {children}
    </svg>
  );
}

function starPoints(cx: number, cy: number, outer: number, inner: number) {
  return Array.from({ length: 10 }, (_, k) => {
    const r = k % 2 === 0 ? outer : inner;
    const a = ((-90 + k * 36) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

/** Creativity: scissors cutting a paper star. */
export function CreativityArt({ className }: ArtProps) {
  return (
    <Art className={className}>
      <g className="art-outline">
        <rect x="26" y="34" width="168" height="168" rx="10" fill={C.white} transform="rotate(-5 110 118)" />
      </g>
      <path d="M40 60h10M40 76h6" stroke={C.skyLight} strokeWidth="3" strokeLinecap="round" transform="rotate(-5 110 118)" />
      <g className="art-outline">
        <polygon points={starPoints(108, 122, 72, 32)} fill={C.sun} />
      </g>
      <polygon
        points={starPoints(108, 122, 72, 32)}
        fill="none"
        stroke={C.navy}
        strokeWidth="2"
        strokeDasharray="2 7"
        strokeLinecap="round"
        transform="translate(4 4)"
        opacity="0.5"
      />
      <g transform="translate(170 160) rotate(35)">
        <g className="art-outline">
          <path d="M8 0 L-68 -16 Q-73 -12 -66 -8 L8 6 Z" fill={C.navy} />
          <path d="M8 0 L-68 16 Q-73 12 -66 8 L8 -6 Z" fill={C.cobalt} />
          <circle cx="40" cy="-20" r="13" fill="none" stroke={C.coral} />
          <circle cx="40" cy="20" r="13" fill="none" stroke={C.coral} />
        </g>
        <circle cx="40" cy="-20" r="13" fill="none" stroke={C.coral} strokeWidth="7" />
        <circle cx="40" cy="20" r="13" fill="none" stroke={C.coral} strokeWidth="7" />
        <path d="M8 -3 L28 -14 M8 3 L28 14" stroke={C.coral} strokeWidth="7" strokeLinecap="round" />
        <circle cx="4" cy="0" r="4" fill={C.sun} />
      </g>
      <path d="M200 40c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" fill={C.coral} />
      <path d="M28 206l10-6 4 10Z" fill={C.sky} />
    </Art>
  );
}

/** Strategy: a folded map with a dashed route and a pin. */
export function StrategyArt({ className }: ArtProps) {
  return (
    <Art className={className}>
      <g className="art-outline">
        <polygon points="26,62 86,48 148,62 212,48 212,190 148,204 86,190 26,204" fill={C.skyPale} />
      </g>
      <polygon points="86,48 148,62 148,204 86,190" fill={C.skyLight} />
      <path d="M26 150 L86 132 L148 150 L212 128" stroke={C.white} strokeWidth="7" fill="none" />
      <path d="M118 55 L112 197" stroke={C.white} strokeWidth="5" fill="none" />
      <path
        d="M48 172 C 78 140, 104 176, 126 128 S 168 98, 182 96"
        stroke={C.cobalt}
        strokeWidth="3.5"
        strokeDasharray="2 9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="48" cy="172" r="7" fill={C.sun} stroke={C.navy} strokeWidth="2.5" />
      <g className="art-outline">
        <path d="M182 96 C 170 80, 164 70, 164 60 A 18 18 0 1 1 200 60 C 200 70, 194 80, 182 96 Z" fill={C.coral} />
      </g>
      <circle cx="182" cy="60" r="7" fill={C.white} />
    </Art>
  );
}

/** Technology: a browser window with a cursor and a plug clicking into place. */
export function TechnologyArt({ className }: ArtProps) {
  return (
    <Art className={className}>
      <g className="art-outline">
        <rect x="24" y="34" width="192" height="134" rx="12" fill={C.white} />
      </g>
      <rect x="24" y="34" width="192" height="26" rx="12" fill={C.navy} />
      <rect x="24" y="48" width="192" height="12" fill={C.navy} />
      <circle cx="40" cy="47" r="4" fill={C.coral} />
      <circle cx="53" cy="47" r="4" fill={C.sun} />
      <circle cx="66" cy="47" r="4" fill={C.sky} />
      <rect x="40" y="76" width="92" height="12" rx="6" fill={C.skyLight} />
      <rect x="40" y="96" width="136" height="8" rx="4" fill={C.skyPale} />
      <rect x="40" y="110" width="112" height="8" rx="4" fill={C.skyPale} />
      <rect x="40" y="130" width="58" height="20" rx="10" fill={C.sun} />
      <path d="M120 168 C 120 182, 120 184, 120 190" stroke={C.navy} strokeWidth="5" strokeLinecap="round" fill="none" />
      <g className="art-outline">
        <rect x="104" y="188" width="32" height="20" rx="5" fill={C.coral} />
        <rect x="98" y="216" width="44" height="16" rx="5" fill={C.sky} />
      </g>
      <path d="M113 208v9M127 208v9" stroke={C.navy} strokeWidth="4" strokeLinecap="round" />
      <path d="M160 208c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9Z" fill={C.sun} />
      <g className="art-outline">
        <path d="M156 116 L156 156 L166 146 L174 162 L182 158 L174 143 L188 143 Z" fill={C.navy} />
      </g>
    </Art>
  );
}

/** Data: a bar chart under a magnifier. */
export function DataArt({ className }: ArtProps) {
  const bars = [
    { x: 48, h: 40, fill: C.skyLight },
    { x: 76, h: 62, fill: C.skyLight },
    { x: 104, h: 52, fill: C.skyLight },
    { x: 132, h: 88, fill: C.sky },
  ];
  return (
    <Art className={className}>
      <g className="art-outline">
        <rect x="28" y="44" width="164" height="156" rx="14" fill={C.white} />
      </g>
      <rect x="44" y="60" width="56" height="10" rx="5" fill={C.cream} />
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={182 - b.h} width="20" height={b.h} rx="4" fill={b.fill} />
      ))}
      <path d="M42 184h136" stroke={C.cream} strokeWidth="3" strokeLinecap="round" />
      <path d="M186 134 L214 162" stroke={C.white} strokeWidth="22" strokeLinecap="round" />
      <path d="M186 134 L214 162" stroke={C.navy} strokeWidth="12" strokeLinecap="round" />
      <circle cx="164" cy="110" r="34" fill="none" stroke={C.white} strokeWidth="18" />
      <circle cx="164" cy="110" r="34" fill={C.sun} fillOpacity="0.28" stroke={C.navy} strokeWidth="9" />
      <path d="M150 96a18 18 0 0 1 14-6" stroke={C.white} strokeWidth="4" strokeLinecap="round" fill="none" />
    </Art>
  );
}

/** Banquet: an arched hall with string lights and a booked date. */
export function BanquetArt({ className }: ArtProps) {
  const bulbs = [
    [52, 106],
    [75, 111],
    [98, 108],
    [142, 106],
    [165, 111],
    [188, 108],
  ];
  return (
    <Art className={className}>
      <g className="art-outline">
        <path d="M38 204 L38 98 Q120 34 202 98 L202 204 Z" fill={C.cream} />
      </g>
      <path d="M100 204 L100 150 A20 20 0 0 1 140 150 L140 204 Z" fill={C.navy} />
      <path d="M58 166 L58 138 A11 11 0 0 1 80 138 L80 166 Z" fill={C.sun} />
      <path d="M160 166 L160 138 A11 11 0 0 1 182 138 L182 166 Z" fill={C.sun} />
      <path d="M30 94 Q75 128 120 96 Q165 128 210 94" stroke={C.navy} strokeWidth="2.5" fill="none" />
      {bulbs.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill={C.sun} stroke={C.navy} strokeWidth="2" />
      ))}
      <g transform="rotate(6 186 186)">
        <g className="art-outline">
          <rect x="158" y="160" width="58" height="54" rx="8" fill={C.white} />
        </g>
        <rect x="158" y="160" width="58" height="16" rx="8" fill={C.coral} />
        <rect x="158" y="168" width="58" height="8" fill={C.coral} />
        <path
          d="M187 204 C 175 194, 177 184, 183 184 C 186 184, 187 187, 187 188 C 187 187, 188 184, 191 184 C 197 184, 199 194, 187 204 Z"
          fill={C.coral}
        />
      </g>
    </Art>
  );
}

/** Software products: a phone showing an app screen. */
export function SoftwareArt({ className }: ArtProps) {
  const rows = [
    { y: 86, fill: C.sun },
    { y: 110, fill: C.coral },
    { y: 134, fill: C.sky },
  ];
  return (
    <Art className={className}>
      <g className="art-outline">
        <rect x="76" y="24" width="88" height="184" rx="18" fill={C.navy} />
      </g>
      <rect x="85" y="40" width="70" height="152" rx="10" fill={C.white} />
      <rect x="94" y="52" width="52" height="12" rx="6" fill={C.skyLight} />
      {rows.map((r) => (
        <g key={r.y}>
          <circle cx="101" cy={r.y} r="7" fill={r.fill} />
          <rect x="113" y={r.y - 4} width="34" height="8" rx="4" fill={C.skyPale} />
        </g>
      ))}
      <rect x="94" y="164" width="52" height="16" rx="8" fill={C.cobalt} />
      <g className="art-outline">
        <circle cx="172" cy="62" r="18" fill={C.sun} />
      </g>
      <path d="M163 62 L170 69 L182 56" stroke={C.navy} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Art>
  );
}

/** SaaS subscriptions: stacked layers inside a refresh loop. */
export function SaasArt({ className }: ArtProps) {
  const layers = [
    { cy: 150, fill: C.cobalt },
    { cy: 122, fill: C.sky },
    { cy: 94, fill: C.sun },
  ];
  return (
    <Art className={className}>
      <path d="M200 120 A 80 80 0 0 0 120 40" stroke={C.white} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M40 120 A 80 80 0 0 0 120 200" stroke={C.white} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M200 120 A 80 80 0 0 0 120 40" stroke={C.coral} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M40 120 A 80 80 0 0 0 120 200" stroke={C.coral} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M132 29 L120 40 L132 51" stroke={C.coral} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M108 189 L120 200 L108 211" stroke={C.coral} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g className="art-outline">
        {layers.map((l) => (
          <path key={l.cy} d={`M120 ${l.cy - 30} L176 ${l.cy} L120 ${l.cy + 30} L64 ${l.cy} Z`} fill={l.fill} />
        ))}
      </g>
    </Art>
  );
}

/** Market research: a magnifier over a pie chart. */
export function ResearchArt({ className }: ArtProps) {
  return (
    <Art className={className}>
      <g className="art-outline">
        <circle cx="104" cy="124" r="64" fill={C.sky} />
      </g>
      <path d="M104 124 L104 60 A64 64 0 0 1 165 144 Z" fill={C.sun} />
      <path d="M104 124 L165 144 A64 64 0 0 1 78 182 Z" fill={C.coral} />
      <path d="M104 124 L104 60 M104 124 L165 144 M104 124 L78 182" stroke={C.white} strokeWidth="3" />
      <path d="M184 116 L212 144" stroke={C.white} strokeWidth="22" strokeLinecap="round" />
      <path d="M184 116 L212 144" stroke={C.navy} strokeWidth="12" strokeLinecap="round" />
      <circle cx="160" cy="92" r="32" fill="none" stroke={C.white} strokeWidth="18" />
      <circle cx="160" cy="92" r="32" fill={C.white} fillOpacity="0.35" stroke={C.navy} strokeWidth="9" />
    </Art>
  );
}
