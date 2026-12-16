import type { Category } from "@/lib/types";

/*
  Covers are drawn, not photographed. A listing keeps the same art because the
  palette and the composition are both picked from its seed. The motifs are
  the ones on the buildings the listings sit in: the pointed iwan portal, the
  arcade of a madrasa courtyard, and the eight-point girih star that fills
  them. Cars get the three body shapes people actually rent here.
*/

const HOME_PALETTES = [
  { bg: "#17547f", band: "#103b5b", figure: "#f4efe6", accent: "#f0c04a" },
  { bg: "#2a9d9a", band: "#1d7472", figure: "#fbf8f3", accent: "#f0c04a" },
  { bg: "#0e2a33", band: "#1c4250", figure: "#ebe3d5", accent: "#b9552f" },
  { bg: "#103b5b", band: "#0a2a42", figure: "#f4efe6", accent: "#2a9d9a" },
];

const CAR_PALETTES = [
  { bg: "#103b5b", band: "#0a2a42", figure: "#f4efe6", accent: "#f0c04a" },
  { bg: "#b9552f", band: "#8f3f21", figure: "#fbf8f3", accent: "#f0c04a" },
  { bg: "#1d7472", band: "#145351", figure: "#f4efe6", accent: "#f0c04a" },
  { bg: "#1c4250", band: "#0e2a33", figure: "#ebe3d5", accent: "#2a9d9a" },
];

type Props = {
  seed: number;
  category: Category;
  className?: string;
  detail?: "card" | "full";
};

/** A pointed iwan arch: straight sides, then a shouldered point. */
function arch(cx: number, base: number, w: number, top: number) {
  const half = w / 2;
  const spring = base - (base - top) * 0.52;
  return [
    `M${cx - half} ${base}`,
    `L${cx - half} ${spring}`,
    `Q${cx - half} ${top + (spring - top) * 0.18} ${cx} ${top}`,
    `Q${cx + half} ${top + (spring - top) * 0.18} ${cx + half} ${spring}`,
    `L${cx + half} ${base}`,
    "Z",
  ].join(" ");
}

export function Cover({ seed, category, className, detail = "card" }: Props) {
  const palettes = category === "home" ? HOME_PALETTES : CAR_PALETTES;
  const p = palettes[seed % palettes.length];
  /* Homes: 0 portal, 1 arcade, 2 domed. Cars: 0 saloon, 1 crossover, 2 van. */
  const variant = seed % 3;
  /* The domed variant drops its portal to make room for the dome above it. */
  const portalTop = variant === 2 ? 128 : 56;
  const pid = `girih-${category}-${seed}`;
  const cid = `clip-${category}-${seed}`;
  const step = detail === "full" ? 52 : 44;

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={pid} width={step} height={step} patternUnits="userSpaceOnUse">
          {/* eight-point star: two squares, one turned 45°, plus a centre */}
          <g
            fill="none"
            stroke={p.figure}
            strokeOpacity="0.4"
            strokeWidth={detail === "full" ? 1.8 : 1.5}
          >
            <rect
              x={step * 0.15}
              y={step * 0.15}
              width={step * 0.7}
              height={step * 0.7}
            />
            <rect
              x={step * 0.15}
              y={step * 0.15}
              width={step * 0.7}
              height={step * 0.7}
              transform={`rotate(45 ${step / 2} ${step / 2})`}
            />
          </g>
          <circle
            cx={step / 2}
            cy={step / 2}
            r={step * 0.07}
            fill={p.accent}
            opacity="0.55"
          />
        </pattern>

        <clipPath id={cid}>
          {category === "home" ? (
            variant === 1 ? (
              <g>
                <path d={arch(118, 258, 76, 126)} />
                <path d={arch(200, 258, 76, 104)} />
                <path d={arch(282, 258, 76, 126)} />
              </g>
            ) : (
              <path d={arch(200, 262, 148, variant === 2 ? 128 : 56)} />
            )
          ) : (
            <rect x="0" y="0" width="400" height="300" />
          )}
        </clipPath>
      </defs>

      <rect width="400" height="300" fill={p.bg} />

      {category === "home" ? (
        <g>
          {/* ground */}
          <rect y="262" width="400" height="38" fill={p.band} />

          {variant === 2 && (
            /* a ribbed dome on its drum, standing behind the portal */
            <g>
              <path
                d="M200 20 Q166 44 166 70 Q166 92 200 92 Q234 92 234 70 Q234 44 200 20 Z"
                fill={p.band}
                stroke={p.figure}
                strokeWidth="4"
              />
              <path
                d="M200 24 L200 92 M183 30 Q176 60 180 92 M217 30 Q224 60 220 92"
                fill="none"
                stroke={p.figure}
                strokeOpacity="0.5"
                strokeWidth="2"
              />
              <rect
                x="170"
                y="92"
                width="60"
                height="18"
                fill={p.band}
                stroke={p.figure}
                strokeWidth="4"
              />
              <circle cx="200" cy="14" r="6" fill={p.accent} />
            </g>
          )}

          {variant === 1 ? (
            <g>
              {/* an arcade: three bays, the middle one taller */}
              <rect x="40" y="96" width="320" height="166" fill={p.band} />
              <g clipPath={`url(#${cid})`}>
                <rect
                  x="40"
                  y="60"
                  width="320"
                  height="210"
                  fill={`url(#${pid})`}
                />
              </g>
              <g fill="none" stroke={p.figure} strokeWidth="4">
                <path d={arch(118, 258, 76, 126)} />
                <path d={arch(200, 258, 76, 104)} />
                <path d={arch(282, 258, 76, 126)} />
              </g>
              <rect x="40" y="84" width="320" height="14" fill={p.figure} />
              <rect x="40" y="76" width="320" height="6" fill={p.accent} />
            </g>
          ) : (
            <g>
              {/* a single portal flanked by pilasters */}
              <rect x="66" y={portalTop + 40} width="32" height={222 - portalTop} fill={p.band} />
              <rect x="302" y={portalTop + 40} width="32" height={222 - portalTop} fill={p.band} />
              <rect x="60" y={portalTop + 26} width="44" height="16" fill={p.figure} />
              <rect x="296" y={portalTop + 26} width="44" height="16" fill={p.figure} />

              <path d={arch(200, 262, 148, portalTop)} fill={p.band} />
              <g clipPath={`url(#${cid})`}>
                <rect
                  x="110"
                  y={portalTop - 16}
                  width="180"
                  height={282 - portalTop}
                  fill={`url(#${pid})`}
                />
              </g>
              <path
                d={arch(200, 262, 148, portalTop)}
                fill="none"
                stroke={p.figure}
                strokeWidth="5"
              />
              <path
                d={arch(200, 262, 110, portalTop + 30)}
                fill="none"
                stroke={p.accent}
                strokeWidth="2.5"
                opacity="0.9"
              />
              {/* doorway */}
              <path d={arch(200, 262, 48, 196)} fill={p.figure} opacity="0.95" />
            </g>
          )}
        </g>
      ) : (
        <g>
          <g clipPath={`url(#${cid})`} opacity="0.4">
            <rect width="400" height="300" fill={`url(#${pid})`} />
          </g>
          <circle cx="324" cy="74" r="32" fill={p.accent} opacity="0.95" />
          <rect y="236" width="400" height="64" fill={p.band} />

          {variant === 0 && (
            /* saloon */
            <g>
              <path
                d="M58 220 L70 180 Q76 164 96 164 L158 164 L198 132 L256 132 Q284 132 296 158 L312 180 Q330 184 330 200 L330 220 Z"
                fill={p.figure}
              />
              <path
                d="M166 164 L200 138 L250 138 Q266 138 274 154 L280 164 Z"
                fill={p.bg}
                opacity="0.9"
              />
            </g>
          )}
          {variant === 1 && (
            /* crossover: taller roof, squarer back */
            <g>
              <path
                d="M52 220 L60 172 Q64 150 90 150 L150 150 L188 116 L268 116 Q296 116 306 142 L320 172 Q336 178 336 198 L336 220 Z"
                fill={p.figure}
              />
              <path
                d="M158 150 L192 122 L262 122 Q280 122 288 140 L292 150 Z"
                fill={p.bg}
                opacity="0.9"
              />
              <rect x="300" y="186" width="34" height="8" fill={p.band} opacity="0.5" />
            </g>
          )}
          {variant === 2 && (
            /* minibus */
            <g>
              <path
                d="M48 220 L48 136 Q48 112 76 112 L250 112 Q274 112 288 132 L322 180 Q340 186 340 204 L340 220 Z"
                fill={p.figure}
              />
              <g fill={p.bg} opacity="0.9">
                <rect x="66" y="130" width="56" height="40" />
                <rect x="132" y="130" width="56" height="40" />
                <rect x="198" y="130" width="52" height="40" />
                <path d="M262 130 L286 130 L312 172 L262 172 Z" />
              </g>
            </g>
          )}

          <rect x="48" y="218" width="292" height="8" fill={p.band} />
          <circle cx="120" cy="222" r="27" fill={p.band} />
          <circle cx="120" cy="222" r="11" fill={p.accent} />
          <circle cx="286" cy="222" r="27" fill={p.band} />
          <circle cx="286" cy="222" r="11" fill={p.accent} />

          <g fill={p.figure} opacity="0.45">
            <rect x="16" y="268" width="48" height="5" />
            <rect x="94" y="268" width="48" height="5" />
            <rect x="172" y="268" width="48" height="5" />
            <rect x="250" y="268" width="48" height="5" />
            <rect x="328" y="268" width="48" height="5" />
          </g>
        </g>
      )}
    </svg>
  );
}
