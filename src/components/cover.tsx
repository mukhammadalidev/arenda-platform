import type { Category } from "@/lib/types";

/*
  Covers are drawn, not photographed. Every listing gets the same art it had
  last time because the palette and the lattice are picked from its seed.
  Motifs come from the buildings the listings sit in: the pointed iwan arch
  and the girih lattice that fills a Bukhara portal.
*/

const HOME_PALETTES = [
  { bg: "#17547f", band: "#103b5b", figure: "#f4efe6", accent: "#2a9d9a" },
  { bg: "#2a9d9a", band: "#1d7472", figure: "#fbf8f3", accent: "#f0c04a" },
  { bg: "#0e2a33", band: "#1c4250", figure: "#ebe3d5", accent: "#b9552f" },
];

const CAR_PALETTES = [
  { bg: "#103b5b", band: "#0a2a42", figure: "#f4efe6", accent: "#f0c04a" },
  { bg: "#b9552f", band: "#8f3f21", figure: "#fbf8f3", accent: "#2a9d9a" },
  { bg: "#1d7472", band: "#145351", figure: "#f4efe6", accent: "#f0c04a" },
];

type Props = {
  seed: number;
  category: Category;
  className?: string;
  /** Larger covers carry more lattice detail. */
  detail?: "card" | "full";
};

export function Cover({ seed, category, className, detail = "card" }: Props) {
  const palettes = category === "home" ? HOME_PALETTES : CAR_PALETTES;
  const p = palettes[seed % palettes.length];
  const pid = `lat-${category}-${seed}`;
  const cid = `clip-${category}-${seed}`;
  const step = detail === "full" ? 40 : 32;
  const rotate = (seed % 4) * 15;

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id={pid}
          width={step}
          height={step}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${rotate})`}
        >
          {/* An eight-point girih star: two squares, one turned 45°. */}
          <rect width={step} height={step} fill="none" />
          <rect
            x={step * 0.18}
            y={step * 0.18}
            width={step * 0.64}
            height={step * 0.64}
            fill="none"
            stroke={p.figure}
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          <rect
            x={step * 0.18}
            y={step * 0.18}
            width={step * 0.64}
            height={step * 0.64}
            fill="none"
            stroke={p.figure}
            strokeOpacity="0.28"
            strokeWidth="1.1"
            transform={`rotate(45 ${step / 2} ${step / 2})`}
          />
        </pattern>

        <clipPath id={cid}>
          {category === "home" ? (
            <path d="M128 262 L128 150 Q128 92 200 58 Q272 92 272 150 L272 262 Z" />
          ) : (
            <rect x="40" y="40" width="320" height="220" />
          )}
        </clipPath>
      </defs>

      <rect width="400" height="300" fill={p.bg} />
      <rect y="236" width="400" height="64" fill={p.band} />

      {category === "home" ? (
        <g>
          {/* side pilasters */}
          <rect x="74" y="118" width="26" height="144" fill={p.band} />
          <rect x="300" y="118" width="26" height="144" fill={p.band} />
          <rect x="68" y="104" width="38" height="16" fill={p.figure} opacity="0.9" />
          <rect x="294" y="104" width="38" height="16" fill={p.figure} opacity="0.9" />

          {/* the portal, and the lattice inside it */}
          <path
            d="M128 262 L128 150 Q128 92 200 58 Q272 92 272 150 L272 262 Z"
            fill={p.band}
          />
          <g clipPath={`url(#${cid})`}>
            <rect x="100" y="40" width="200" height="230" fill={`url(#${pid})`} />
          </g>
          <path
            d="M128 262 L128 150 Q128 92 200 58 Q272 92 272 150 L272 262 Z"
            fill="none"
            stroke={p.figure}
            strokeWidth="5"
          />
          <path
            d="M148 262 L148 154 Q148 106 200 78 Q252 106 252 154 L252 262 Z"
            fill="none"
            stroke={p.accent}
            strokeWidth="2.5"
            opacity="0.85"
          />
          {/* doorway */}
          <path
            d="M180 262 L180 214 Q180 196 200 188 Q220 196 220 214 L220 262 Z"
            fill={p.figure}
            opacity="0.92"
          />
        </g>
      ) : (
        <g>
          <circle cx="322" cy="78" r="34" fill={p.accent} opacity="0.9" />
          <g clipPath={`url(#${cid})`} opacity="0.55">
            <rect x="40" y="40" width="320" height="220" fill={`url(#${pid})`} />
          </g>

          {/* car, seen from the side */}
          <path
            d="M70 214 L82 176 Q88 158 108 158 L170 158 L206 128 L262 128 Q288 128 300 152 L316 176 Q330 180 330 196 L330 214 Z"
            fill={p.figure}
          />
          <path
            d="M176 158 L206 134 L252 134 Q268 134 276 150 L282 158 Z"
            fill={p.bg}
            opacity="0.85"
          />
          <rect x="70" y="214" width="260" height="8" fill={p.band} />
          <circle cx="126" cy="218" r="26" fill={p.band} />
          <circle cx="126" cy="218" r="11" fill={p.accent} />
          <circle cx="284" cy="218" r="26" fill={p.band} />
          <circle cx="284" cy="218" r="11" fill={p.accent} />

          {/* road markings */}
          <g fill={p.figure} opacity="0.5">
            <rect x="24" y="266" width="44" height="5" />
            <rect x="96" y="266" width="44" height="5" />
            <rect x="168" y="266" width="44" height="5" />
            <rect x="240" y="266" width="44" height="5" />
            <rect x="312" y="266" width="44" height="5" />
          </g>
        </g>
      )}
    </svg>
  );
}
