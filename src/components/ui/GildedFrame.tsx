import { cn } from "@/lib/utils";

const GOLD_LIGHT = "#f2d28a";
const GOLD = "#d4ad5a";
const GOLD_DARK = "#6a4814";

/**
 * A slim gilt moulding around a picture (`.gilt` in globals.css).
 * `small` is a hairline version for gallery thumbnails.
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
  return (
    <div className={cn("gilt", small && "gilt-sm", className)}>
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
