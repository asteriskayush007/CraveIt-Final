import { cn } from "@/lib/cn";

interface Props {
  className?: string;
}

const svgProps = (className?: string) => ({
  viewBox: "0 0 240 180",
  className: cn("h-auto w-full max-w-[240px]", className),
  "aria-hidden": true as const,
  fill: "none",
});

const line = "stroke-ink";

export function EmptyCartArt({ className }: Props) {
  return (
    <svg {...svgProps(className)}>
      <ellipse cx="120" cy="160" rx="78" ry="9" className="fill-cream-deep" />
      <path d="M84 70h72l10 84H74z" className={cn("fill-haldi", line)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 70c0-24 8-36 20-36s20 12 20 36" className={line} strokeWidth="3" strokeLinecap="round" />
      <circle cx="106" cy="108" r="4" className="fill-ink" />
      <circle cx="134" cy="108" r="4" className="fill-ink" />
      <path d="M108 128c6-6 18-6 24 0" className={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M176 60c-8-8 8-12 0-22M192 66c-8-8 8-12 0-22" className="stroke-gulabi" strokeWidth="4" strokeLinecap="round" />
      <path d="M52 52l8 8m0-8l-8 8" className="stroke-pudina" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function NoResultsArt({ className }: Props) {
  return (
    <svg {...svgProps(className)}>
      <ellipse cx="120" cy="160" rx="78" ry="9" className="fill-cream-deep" />
      <path d="M50 96h120c0 34-26 56-60 56S50 130 50 96z" className={cn("fill-surface", line)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M44 96h132" className={line} strokeWidth="3" strokeLinecap="round" />
      <circle cx="150" cy="58" r="26" className={cn("fill-haldi-soft", line)} strokeWidth="3" />
      <path d="M169 77l22 22" className={line} strokeWidth="6" strokeLinecap="round" />
      <path d="M142 52c0-8 16-8 16 0 0 6-8 6-8 14" className={line} strokeWidth="3" strokeLinecap="round" />
      <circle cx="150" cy="73" r="2.5" className="fill-ink" />
      <path d="M78 74c-6-6 6-10 0-18M98 76c-6-6 6-10 0-18" className="stroke-gulabi" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function NoOrdersArt({ className }: Props) {
  return (
    <svg {...svgProps(className)}>
      <ellipse cx="120" cy="160" rx="84" ry="9" className="fill-cream-deep" />
      <circle cx="68" cy="136" r="19" className={cn("fill-surface", line)} strokeWidth="3" />
      <circle cx="172" cy="136" r="19" className={cn("fill-surface", line)} strokeWidth="3" />
      <circle cx="68" cy="136" r="5" className="fill-ink" />
      <circle cx="172" cy="136" r="5" className="fill-ink" />
      <path d="M68 136h26l14-42h30l14 42" className={line} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M150 94l12-34h18" className={line} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="58" y="70" width="52" height="40" rx="6" className={cn("fill-haldi", line)} strokeWidth="3" />
      <path d="M72 86h24" className={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M26 100h18M18 116h26" className="stroke-gulabi" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function ErrorPotArt({ className }: Props) {
  return (
    <svg {...svgProps(className)}>
      <ellipse cx="120" cy="160" rx="84" ry="9" className="fill-cream-deep" />
      <g transform="rotate(-24 110 100)">
        <path d="M70 76h80v44c0 14-10 24-24 24H94c-14 0-24-10-24-24z" className={cn("fill-haldi", line)} strokeWidth="3" strokeLinejoin="round" />
        <rect x="64" y="68" width="92" height="12" rx="6" className={cn("fill-surface", line)} strokeWidth="3" />
        <path d="M70 92H52M150 92h18" className={line} strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M156 128c10 0 14 10 24 10s12-8 22-8" className="stroke-gulabi" strokeWidth="5" strokeLinecap="round" />
      <circle cx="196" cy="150" r="5" className="fill-gulabi" />
      <circle cx="170" cy="152" r="4" className="fill-gulabi" />
      <path d="M92 52l-6-12M112 46l0-14M132 52l6-12" className={line} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function NotFoundArt({ className }: Props) {
  return (
    <svg {...svgProps(className)} viewBox="0 0 300 180">
      <ellipse cx="150" cy="164" rx="110" ry="9" className="fill-cream-deep" />
      <text x="20" y="140" className="fill-ink font-display" fontSize="132" fontWeight="800" letterSpacing="-6">4</text>
      <circle cx="150" cy="96" r="52" className={cn("fill-surface", line)} strokeWidth="3" />
      <circle cx="150" cy="96" r="36" className={cn("fill-haldi", line)} strokeWidth="3" />
      <circle cx="140" cy="88" r="4" className="fill-ink" />
      <circle cx="162" cy="88" r="4" className="fill-ink" />
      <path d="M138 108c8 6 16 6 24 0" className={line} strokeWidth="3" strokeLinecap="round" />
      <text x="206" y="140" className="fill-ink font-display" fontSize="132" fontWeight="800" letterSpacing="-6">4</text>
      <path d="M118 30c-6-8 6-12 0-20M150 28c-6-8 6-12 0-20M182 30c-6-8 6-12 0-20" className="stroke-gulabi" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function NoFavoritesArt({ className }: Props) {
  return (
    <svg {...svgProps(className)}>
      <ellipse cx="120" cy="160" rx="78" ry="9" className="fill-cream-deep" />
      <path d="M50 108h140c0 30-30 48-70 48s-70-18-70-48z" className={cn("fill-surface", line)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 92C84 68 90 36 112 40c6 1 8 6 8 6s2-5 8-6c22-4 28 28-8 52z" className={cn("fill-gulabi", line)} strokeWidth="3" strokeLinejoin="round" />
      <path d="M196 64l6 10m0-10l-6 10M40 70l6 10m0-10l-6 10" className="stroke-pudina" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
