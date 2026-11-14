import type { TimelineStep } from "@/data/types";
import { formatDayRange } from "@/lib/format";
import { cn } from "@/lib/utils";

type EventLineProps = {
  id: string;
  title: string;
  /** Right-aligned summary, e.g. "1st place · SAR 25,000". */
  meta: string;
  steps: TimelineStep[];
  children?: React.ReactNode;
};

/**
 * One clean line with a stop for each step: horizontal from the md breakpoint,
 * vertical on phones.
 */
export function StepLine({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="md:grid md:auto-cols-fr md:grid-flow-col">
      {steps.map((step, i) => {
        const next = steps[i + 1];
        const key = step.status === "current" || step.status === "won";
        const moved = step.postponed;
        const upcoming = step.status === "upcoming" && !moved;
        const last = i === steps.length - 1;
        return (
          <li
            key={step.id}
            aria-current={step.status === "current" ? "step" : undefined}
            className="relative pb-4 ps-7 last:pb-0 md:pb-0 md:pe-3.5 md:ps-0"
          >
            {next && (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-0 start-[7px] top-2 md:bottom-auto md:end-0 md:start-0 md:top-[7px]",
                  // A postponed stop is reached by a dashed line: the programme is on hold there.
                  next.postponed
                    ? "w-0 border-s-2 border-dashed border-warn/45 md:h-0 md:w-auto md:border-s-0 md:border-t-2"
                    : cn("w-0.5 md:h-0.5 md:w-auto", next.status === "upcoming" ? "bg-line" : "bg-fg"),
                )}
              />
            )}
            <span
              aria-hidden
              className={cn(
                "absolute start-0 top-0.5 block size-4 rounded-full md:relative md:top-0",
                step.status === "done" && "bg-fg",
                key && "bg-accent ring-[5px] ring-accent-soft",
                upcoming && "bg-bg ring-2 ring-inset ring-muted/40",
                moved && "border-2 border-dashed border-warn bg-warn-soft",
              )}
            />
            {/* Phone: title and date share one row (date on the far side), so each stop is one line. */}
            <div className="flex items-baseline justify-between gap-4 md:block">
              <span
                className={cn(
                  "block text-[15px] font-medium leading-snug md:mt-3",
                  key && "font-semibold text-accent",
                  upcoming && "text-muted",
                )}
              >
                {step.title}
                {upcoming && <span className="sr-only"> (not reached yet)</span>}
              </span>
              <span className="shrink-0 text-end md:block md:text-start">
                {moved ? (
                  <>
                    <span className="sr-only"> (postponed)</span>
                    {/* The dashed line and ring say "postponed"; the new date, if any, sits above the struck original. */}
                    {moved.start && (
                      <time dateTime={moved.start} className="tabular block text-[13px] font-medium text-warn">
                        {formatDayRange(moved.start, moved.end, true)}
                      </time>
                    )}
                    <span className="tabular block text-[13px] text-muted">
                      <span className="sr-only">Originally </span>
                      <del className="decoration-muted/70">
                        <time dateTime={step.start}>{formatDayRange(step.start, step.end, true)}</time>
                      </del>
                    </span>
                  </>
                ) : (
                  <time dateTime={step.start} className="tabular block text-[13px] text-muted">
                    {step.dateLabel ?? formatDayRange(step.start, step.end, last)}
                  </time>
                )}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * A competition with its line of stops. Defenseathon and Black Hat must stay
 * identical, so change this component rather than either competition.
 */
export function EventLine({ id, title, meta, steps, children }: EventLineProps) {
  return (
    // Laptop: the name and result on the left, the line beside them, so each
    // competition is one band instead of a heading row plus a line row.
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 lg:grid lg:grid-cols-[15rem_1fr] lg:items-start lg:gap-x-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:block">
        <h3 id={`${id}-title`} className="font-display text-[1.6rem] leading-tight tracking-[-0.01em] md:text-[1.9rem]">
          {title}
        </h3>
        <p className="tabular italic text-[15px] text-muted lg:mt-1.5">{meta}</p>
      </div>
      <div className="mt-5 lg:mt-1.5">
        <StepLine steps={steps} />
        {children}
      </div>
    </article>
  );
}
