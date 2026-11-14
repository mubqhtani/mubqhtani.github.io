import { Fleuron } from "@/components/ui/GildedFrame";
import { nav } from "@/lib/site";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/**
 * A page section, opened like a chapter in a Victorian book: a gold fleuron,
 * then the chapter's Roman numeral and the serif heading. Numbered in the
 * order the navbar lists sections, so the two always agree.
 */
export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  /** Short fact shown across from the heading. */
  note?: string;
  children: React.ReactNode;
}) {
  const index = nav.findIndex((n) => n.id === id);
  return (
    <section id={id} data-nav={id} aria-labelledby={`${id}-title`} className="container-x">
      <div className="py-14 md:py-20">
        <Fleuron className="mx-auto mb-10 opacity-80 md:mb-14" />
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            {index >= 0 && (
              <p aria-hidden className="mb-2 font-display text-lg italic text-accent">
                {ROMAN[index] ?? index + 1}.
              </p>
            )}
            <h2 id={`${id}-title`} className="section-title">
              {title}
            </h2>
          </div>
          {note && <p className="label tabular">{note}</p>}
        </div>
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}
