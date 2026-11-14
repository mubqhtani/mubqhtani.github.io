import { Gallery, Photo } from "@/components/ui/Lightbox";
import { achievements, blackHat } from "@/data/achievements";
import type { Achievement } from "@/data/types";
import { resolveGallery, resolveMedia } from "@/lib/assets";
import { formatSAR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EventLine } from "./EventLine";
import { Section } from "./Section";

/**
 * Laptop: the first win full width, the others two across.
 * Phone: one swipeable row of cards (the next one peeks in from the edge),
 * so three tall photos don't stack into a long scroll.
 */
export function Achievements() {
  const total = achievements.length;

  return (
    <Section id="achievements" title="Achievements">
      <div className="space-y-14 md:space-y-16">
        <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {achievements.map((a, i) => (
            <Entry key={a.id} a={a} wide={i === 0} index={i} total={total} />
          ))}
        </div>
        <Competitions />
      </div>
    </Section>
  );
}

function Entry({ a, wide, index, total }: { a: Achievement; wide?: boolean; index: number; total: number }) {
  const image = a.image && resolveMedia(a.image);
  const gallery = resolveGallery(a.gallery);
  const meta = [a.prize && formatSAR(a.prize.amount), a.context].filter(Boolean).join(" · ");

  return (
    <article
      id={a.id}
      aria-labelledby={`${a.id}-title`}
      className={cn("w-[84%] shrink-0 snap-start scroll-mt-24 sm:w-auto", wide && "sm:col-span-2")}
    >
      {image && (
        <div className="relative">
          <Photo
            image={image}
            aspect={wide ? "aspect-[4/5] sm:aspect-[16/9]" : "aspect-[4/5]"}
            sizes={wide ? "(min-width: 1080px) 1016px, (min-width: 640px) 100vw, 84vw" : "(min-width: 1080px) 500px, (min-width: 640px) 50vw, 84vw"}
            position={a.image?.position}
          />
          {/* Phone only: where this card sits in the row. */}
          <span
            aria-hidden
            className="tabular pointer-events-none absolute end-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[13px] italic text-fg backdrop-blur-sm sm:hidden"
          >
            {index + 1} / {total}
          </span>
        </div>
      )}
      <div className="mt-5 flex items-start gap-4">
        <span className="badge mt-0.5">{a.rank}</span>
        <div className="min-w-0">
          <h3 id={`${a.id}-title`} className="font-display text-[1.5rem] leading-tight tracking-[-0.01em] sm:text-[1.75rem] md:text-[2rem]">
            {a.name}
          </h3>
          {meta && <p className="tabular mt-1.5 italic text-[15px] text-muted">{meta}</p>}
          {a.note && <p className="measure mt-3 text-[15px] leading-relaxed text-muted">{a.note}</p>}
          {a.project?.summary && <p className="measure mt-3 text-[15px] text-muted">{a.project.summary}</p>}
          {a.project?.href && (
            <a href={a.project.href} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block text-[15px]">
              View project
            </a>
          )}
          <Gallery images={gallery} title="More photos" />
        </div>
      </div>
    </article>
  );
}

function Competitions() {
  const { steps } = blackHat;
  const current = steps.find((s) => s.status === "current");
  const done = steps.filter((s) => s.status === "done").length;
  return (
    <div className="space-y-12">
      {achievements.map(
        (a) =>
          a.timeline && (
            <EventLine
              key={a.id}
              id={`${a.id}-line`}
              title={a.name}
              meta={[a.placement, a.prize && formatSAR(a.prize.amount)].filter(Boolean).join(" · ")}
              steps={a.timeline}
            />
          ),
      )}
      <EventLine
        id={blackHat.id}
        title={blackHat.name}
        meta={`${current ? `${current.label} of ${steps.length}` : `${done} of ${steps.length} stages completed`} · ${blackHat.location}`}
        steps={steps}
      >
        <Gallery images={resolveGallery(blackHat.gallery)} title="More photos" />
      </EventLine>
    </div>
  );
}
