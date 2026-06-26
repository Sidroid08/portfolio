import type { ArchitectureDiagram as Diagram, DiagramNode } from "@/data/projects";

interface Props {
  diagram: Diagram;
  /** Accessible description of the system for screen readers. */
  title: string;
}

const NODE_W = 188;
const NODE_H = 60;
const NODE_GAP = 24;
const TIER_GAP = 40;
const LABEL_W = 64;
const PAD = 16;
const SVG_W = 760;

function variantFill(variant: DiagramNode["variant"]) {
  switch (variant) {
    case "ai":
      return { fill: "#eef4ff", stroke: "#5d8cf7", text: "#22459d" };
    case "store":
      return { fill: "#f4f6fb", stroke: "#9aabcd", text: "#26345a" };
    case "edge":
      return { fill: "#ffffff", stroke: "#c6d0e4", text: "#1a2540" };
    default:
      return { fill: "#ffffff", stroke: "#c6d0e4", text: "#1a2540" };
  }
}

/**
 * Renders a structured architecture diagram as a clean, neutral SVG.
 * Data-driven from the project's `architecture` tiers — easy to replace.
 */
export function ArchitectureDiagram({ diagram, title }: Props) {
  const { tiers, note } = diagram;
  const contentW = SVG_W - LABEL_W - PAD * 2;

  // Pre-compute vertical position of each tier.
  const tierTops: number[] = [];
  let y = PAD;
  tiers.forEach((_, i) => {
    tierTops[i] = y;
    y += NODE_H + TIER_GAP;
  });
  const svgH = y - TIER_GAP + PAD;

  return (
    <figure className="overflow-hidden rounded-xl border border-navy-100 bg-white">
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${SVG_W} ${svgH}`}
          width="100%"
          role="img"
          aria-label={`Architecture diagram for ${title}. ${tiers
            .map(
              (t) =>
                `${t.label} tier: ${t.nodes.map((n) => n.label).join(", ")}`
            )
            .join(". ")}.`}
          className="min-w-[600px]"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="#9aabcd" />
            </marker>
          </defs>

          {/* Connectors between consecutive tiers. */}
          {tiers.slice(0, -1).map((_, i) => {
            const x = LABEL_W + PAD + contentW / 2;
            const y1 = tierTops[i] + NODE_H;
            const y2 = tierTops[i + 1];
            return (
              <line
                key={`conn-${i}`}
                x1={x}
                y1={y1}
                x2={x}
                y2={y2}
                stroke="#9aabcd"
                strokeWidth={1.5}
                markerEnd="url(#arrow)"
              />
            );
          })}

          {tiers.map((tier, ti) => {
            const top = tierTops[ti];
            const n = tier.nodes.length;
            const totalW = n * NODE_W + (n - 1) * NODE_GAP;
            const startX = LABEL_W + PAD + (contentW - totalW) / 2;

            return (
              <g key={tier.label}>
                {/* Tier label */}
                <text
                  x={PAD}
                  y={top + NODE_H / 2}
                  dominantBaseline="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#6a80b0"
                  style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}
                >
                  {tier.label}
                </text>

                {tier.nodes.map((node, ni) => {
                  const x = startX + ni * (NODE_W + NODE_GAP);
                  const c = variantFill(node.variant);
                  return (
                    <g key={node.id}>
                      <rect
                        x={x}
                        y={top}
                        width={NODE_W}
                        height={NODE_H}
                        rx={10}
                        fill={c.fill}
                        stroke={c.stroke}
                        strokeWidth={1.5}
                      />
                      <text
                        x={x + NODE_W / 2}
                        y={node.sublabel ? top + NODE_H / 2 - 8 : top + NODE_H / 2}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="13"
                        fontWeight="600"
                        fill={c.text}
                      >
                        {node.label}
                      </text>
                      {node.sublabel ? (
                        <text
                          x={x + NODE_W / 2}
                          y={top + NODE_H / 2 + 10}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize="11"
                          fill="#6a80b0"
                        >
                          {node.sublabel}
                        </text>
                      ) : null}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      {note ? (
        <figcaption className="border-t border-navy-100 bg-navy-50 px-4 py-2.5 text-xs text-navy-500">
          {note}
        </figcaption>
      ) : null}
    </figure>
  );
}
