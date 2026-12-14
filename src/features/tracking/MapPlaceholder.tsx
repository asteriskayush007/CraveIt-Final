import { useLayoutEffect, useRef, useState } from "react";
import { Bike, House, Store } from "lucide-react";

const ROUTE = "M92 276 C 150 276, 160 196, 232 196 S 330 252, 392 214 S 440 118, 508 92";

/** A stylised street map. The rider glides along the route as `progress` grows. */
export function MapPlaceholder({ progress }: { progress: number }) {
  const path = useRef<SVGPathElement>(null);
  const [point, setPoint] = useState({ x: 92, y: 276 });

  useLayoutEffect(() => {
    const p = path.current;
    if (!p || typeof p.getTotalLength !== "function") return;
    const pt = p.getPointAtLength(p.getTotalLength() * progress);
    setPoint({ x: pt.x, y: pt.y });
  }, [progress]);

  return (
    <svg
      viewBox="0 0 600 360"
      role="img"
      aria-label="Map showing the delivery partner moving from the restaurant to your address"
      className="h-auto w-full rounded-card border border-line bg-cream-deep"
    >
      <g className="fill-surface">
        <rect x="24" y="24" width="120" height="84" rx="10" />
        <rect x="170" y="24" width="150" height="56" rx="10" />
        <rect x="346" y="24" width="90" height="120" rx="10" />
        <rect x="24" y="134" width="150" height="90" rx="10" />
        <rect x="200" y="106" width="110" height="60" rx="10" />
        <rect x="346" y="170" width="100" height="70" rx="10" />
        <rect x="462" y="150" width="114" height="110" rx="10" />
        <rect x="200" y="250" width="110" height="86" rx="10" />
        <rect x="24" y="250" width="150" height="86" rx="10" />
        <rect x="346" y="266" width="230" height="70" rx="10" />
      </g>
      <rect x="462" y="24" width="114" height="100" rx="10" className="fill-pudina-soft" />
      <rect x="170" y="190" width="0" height="0" />
      <path d="M0 120 C 120 150, 200 90, 330 150 S 520 130, 600 160" className="fill-none stroke-haldi-soft" strokeWidth="14" strokeLinecap="round" />

      <path ref={path} d={ROUTE} className="fill-none stroke-ink/25" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" />
      <path
        d={ROUTE}
        pathLength={1}
        className="fill-none stroke-haldi"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
        style={{ transition: "stroke-dashoffset 1s linear" }}
      />

      <g transform="translate(92 276)">
        <circle r="22" className="fill-ink" />
        <Store x={-11} y={-11} width={22} height={22} className="stroke-cream" />
      </g>
      <g transform="translate(508 92)">
        <circle r="22" className="fill-gulabi stroke-ink" strokeWidth="2.5" />
        <House x={-11} y={-11} width={22} height={22} className="stroke-ink" />
      </g>
      <g style={{ transform: `translate(${point.x}px, ${point.y}px)`, transition: "transform 1s linear" }}>
        <circle r="20" className="fill-haldi stroke-ink" strokeWidth="3" />
        <Bike x={-12} y={-12} width={24} height={24} className="stroke-ink" />
      </g>
    </svg>
  );
}
