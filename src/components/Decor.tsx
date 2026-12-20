import { useId } from "react";

/** Capsule field: rows of diagonal capsules that grow toward the lower-left (the reference's halftone motif). */
export function PillField({ className = "", cols = 9, rows = 8, tone = "indigo" }: { className?: string; cols?: number; rows?: number; tone?: "indigo" | "light" }) {
  const id = useId().replace(/:/g, "");
  const cell = 66, items: { x: number; y: number; len: number; w: number; o: number }[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const t = Math.max(0, 1 - (c / cols) * 0.7 - (1 - r / rows) * 0.4);
    if (t < 0.1) continue;
    items.push({ x: c * cell + (r % 2) * 18, y: r * cell, len: 22 + t * 78, w: 12 + t * 30, o: 0.4 + t * 0.6 });
  }
  const [a, b] = tone === "indigo" ? ["#3938dd", "#d7d7ef"] : ["#3938dd", "#ffffff"];
  return (
    <svg viewBox={`-70 -70 ${cols * cell + 140} ${rows * cell + 140}`} className={className} aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} stopOpacity=".3" /></linearGradient></defs>
      {items.map((p, i) => (
        <rect key={i} x={p.x - p.w / 2} y={p.y - p.len / 2} width={p.w} height={p.len} rx={p.w / 2} fill={`url(#${id})`} opacity={p.o} transform={`rotate(45 ${p.x} ${p.y})`} />
      ))}
    </svg>
  );
}

/** Radial burst of tapering capsules emanating from a point. */
export function Burst({ className = "", rays = 22, spread = 160, rings = 3 }: { className?: string; rays?: number; spread?: number; rings?: number }) {
  const id = useId().replace(/:/g, "");
  const out: React.ReactNode[] = [];
  for (let ring = 0; ring < rings; ring++) for (let i = 0; i < rays; i++) {
    const ang = -spread / 2 + (spread / (rays - 1)) * i + (ring % 2) * (spread / rays / 2);
    const r0 = 110 + ring * 130, len = 120 + ring * 50;
    out.push(<rect key={`${ring}-${i}`} x={-8} y={r0} width={16} height={len} rx={8} fill={`url(#${id})`} opacity={1 - ring * 0.18} transform={`rotate(${ang})`} />);
  }
  return (
    <svg viewBox="-700 -20 1400 520" className={className} aria-hidden="true" preserveAspectRatio="xMidYMin slice">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d7d7ef" /><stop offset="1" stopColor="#3938dd" /></linearGradient></defs>
      {out}
    </svg>
  );
}

/** Halftone slab used in section art. */
export function Halftone({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) {
    const t = (c + 1) / 8 * (1 - r * 0.06);
    dots.push(<rect key={`${r}-${c}`} x={c * 64} y={r * 64 - (t * 22) / 2 + 20} width={10 + t * 44} height={10 + t * 14} rx={14} fill={`url(#${id})`} transform={`rotate(${-8 - t * 36} ${c * 64} ${r * 64})`} />);
  }
  return (
    <svg viewBox="-20 -20 560 470" className={className} aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3938dd" /><stop offset="1" stopColor="#d7d7ef" /></linearGradient></defs>
      {dots}
    </svg>
  );
}
