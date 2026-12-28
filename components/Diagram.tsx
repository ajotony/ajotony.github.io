export interface DiagramSpec {
  title: string;
  height: number;
  zones?: { x: number; y: number; w: number; h: number; label: string; labelAt?: "bottom" }[];
  nodes: { id: string; x: number; y: number; w: number; label: string; sub: string }[];
  /** SVG path data for the connectors. Each ends with an arrow. */
  paths: { id: string; d: string }[];
}

// Drawn 340 units wide so the labels stay readable on a phone.
export function Diagram({ id, spec }: { id: string; spec: DiagramSpec }) {
  return (
    <svg viewBox={`0 0 340 ${spec.height}`} role="img" aria-label={spec.title}>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8z" className="d-head" />
        </marker>
      </defs>
      {spec.zones?.map((z) => (
        <g key={`${z.x}-${z.y}`}>
          <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="8" className="d-zone" />
          {z.label && <text x={z.x + 10} y={z.labelAt === "bottom" ? z.y + z.h - 9 : z.y + 17} className="d-zone-label">{z.label}</text>}
        </g>
      ))}
      {spec.paths.map((p) => <path key={p.id} d={p.d} data-edge={p.id} className="d-line" markerEnd={`url(#${id}-arrow)`} />)}
      {spec.nodes.map((n) => (
        <g key={n.id} data-node={n.id} className="d-group">
          <rect x={n.x} y={n.y} width={n.w} height="44" rx="6" className="d-node" />
          <text x={n.x + n.w / 2} y={n.y + 19} className="d-label">{n.label}</text>
          <text x={n.x + n.w / 2} y={n.y + 34} className="d-sub">{n.sub}</text>
        </g>
      ))}
      <circle r="5" className="d-packet" cx="-20" cy="-20" />
    </svg>
  );
}
