import { cn } from "@/lib/utils";

const GOLD_LIGHT = "#f6e2a0";
const GOLD = "#d4ad5a";
const GOLD_DARK = "#6a4814";

/** A small carved rosette for a frame corner. */
function Rosette({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("absolute z-10", className)}>
      <g fill={GOLD} stroke={GOLD_DARK} strokeWidth="0.8">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} cx="12" cy="5.5" rx="2.6" ry="5" transform={`rotate(${a} 12 12)`} />
        ))}
      </g>
      <circle cx="12" cy="12" r="3.6" fill={GOLD_LIGHT} stroke={GOLD_DARK} strokeWidth="0.8" />
      <circle cx="12" cy="12" r="1.4" fill={GOLD_DARK} />
    </svg>
  );
}

/**
 * A Victorian gilded picture frame: gold moulding lit from the top left, a
 * beaded edge, a carved rosette in each corner and a dark inner lip. Styles
 * are `.gilt` / `.gilt-inner` in globals.css. `small` is for thumbnails.
 */
export function GildedFrame({
  children,
  className,
  innerClassName,
  small,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  small?: boolean;
}) {
  // Rosettes sit centred on the moulding at each corner.
  const size = small ? "size-3" : "size-[clamp(18px,3vw,30px)]";
  const corners = small
    ? ["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"]
    : ["left-[1px] top-[1px]", "right-[1px] top-[1px]", "left-[1px] bottom-[1px]", "right-[1px] bottom-[1px]"];
  return (
    <div className={cn("gilt", small && "gilt-sm", className)}>
      {corners.map((pos) => (
        <Rosette key={pos} className={cn(size, pos)} />
      ))}
      <div className={cn("gilt-inner", innerClassName)}>{children}</div>
    </div>
  );
}

/**
 * A gold fleuron: a central diamond between two scrolled rules, as in the
 * ornaments of Victorian printing. Used between sections and in the footer.
 */
export function Fleuron({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 220 24" className={cn("block h-6 w-[13.75rem]", className)}>
      <g stroke={GOLD} strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M4 12 H78" />
        <path d="M216 12 H142" />
        <path d="M78 12 c8 0 10 -8 18 -8 c-6 2 -6 8 0 8" />
        <path d="M142 12 c-8 0 -10 -8 -18 -8 c6 2 6 8 0 8" />
        <path d="M78 12 c8 0 10 8 18 8 c-6 -2 -6 -8 0 -8" />
        <path d="M142 12 c-8 0 -10 8 -18 8 c6 -2 6 -8 0 -8" />
      </g>
      <path d="M110 3 L119 12 L110 21 L101 12 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="0.8" />
      <circle cx="110" cy="12" r="2.4" fill={GOLD_LIGHT} />
      <circle cx="4" cy="12" r="1.8" fill={GOLD} />
      <circle cx="216" cy="12" r="1.8" fill={GOLD} />
    </svg>
  );
}
