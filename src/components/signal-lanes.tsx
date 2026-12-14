import { useId } from "react";
import type React from "react";
import { cn } from "@/lib/utils";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

const W = 1000;
const H = 640;

const focus: Record<Origin, { x: number; y: number; align: string }> = {
  "top-right": { x: W * 0.92, y: H * 0.2, align: "xMaxYMin" },
  "top-left": { x: W * 0.08, y: H * 0.2, align: "xMinYMin" },
  "bottom-right": { x: W * 0.92, y: H * 0.8, align: "xMaxYMax" },
  "bottom-left": { x: W * 0.08, y: H * 0.8, align: "xMinYMax" },
};

/** Lane heights: perfectly horizontal, with rhythmically varied spacing. */
const lanes = [
  34, 58, 74, 102, 118, 146, 170, 186, 214, 238, 254, 282, 306, 322, 350, 374, 390, 418, 442, 458, 486, 510, 526, 554,
  578, 594, 622,
];

/** Accent packets: [lane index, start x, length]. Fixed, so output is deterministic. */
const packets: [number, number, number][] = [
  [3, 640, 150],
  [7, 760, 90],
  [10, 560, 120],
  [13, 820, 110],
  [17, 700, 70],
  [21, 600, 140],
];

/**
 * "Signal lanes": straight horizontal traces, like buses on a circuit or a
 * trace timeline, with a few accent packets travelling along them. No curves,
 * no diagonals. Decorative, pure SVG, themed via currentColor.
 */
export function SignalLanes({
  origin = "top-right",
  className,
  intensity = 1,
  showMarkers = true,
}: {
  origin?: Origin;
  className?: string;
  intensity?: number;
  /** Accent packets on the lanes. Turn off where they could sit behind text. */
  showMarkers?: boolean;
}) {
  const f = focus[origin];
  const id = `sl-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const mirror = origin.endsWith("left");

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={`${f.align} slice`}
      className={cn("pointer-events-none absolute inset-0 h-full w-full text-fg", className)}
    >
      <defs>
        <radialGradient id={`${id}-g`} cx={f.x} cy={f.y} r={W * 0.75} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-m`}>
          <rect width={W} height={H} fill={`url(#${id}-g)`} />
        </mask>
      </defs>

      <g mask={`url(#${id}-m)`} transform={mirror ? `translate(${W} 0) scale(-1 1)` : undefined}>
        {lanes.map((y, i) => (
          <line
            key={y}
            x1="0"
            x2={W}
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeOpacity={(i % 3 === 0 ? 0.11 : 0.06) * intensity}
            strokeDasharray={i % 5 === 2 ? "3 6" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {showMarkers &&
          packets.map(([lane, x, len]) => {
            const y = lanes[lane];
            return (
              <g
                key={`${lane}-${x}`}
                className="lane-packet"
                style={
                  {
                    "--dur": `${7 + (lane % 4) * 1.6}s`,
                    "--delay": `${-(x % 9)}s`,
                  } as React.CSSProperties
                }
              >
                <line
                  x1={x}
                  x2={x + len}
                  y1={y}
                  y2={y}
                  stroke="var(--accent)"
                  strokeOpacity={0.55 * intensity}
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  x={x - 3}
                  y={y - 3}
                  width="6"
                  height="6"
                  rx="1"
                  fill="var(--accent)"
                  fillOpacity={0.85 * intensity}
                />
              </g>
            );
          })}
      </g>
    </svg>
  );
}
