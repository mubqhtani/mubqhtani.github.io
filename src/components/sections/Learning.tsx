import { Photo } from "@/components/ui/Lightbox";
import { certifications } from "@/data/certifications";
import { timeline } from "@/data/education";
import type { Certification, MediaSlot, TimelineEntry } from "@/data/types";
import { resolveMedia } from "@/lib/assets";
import { formatDate, formatMonth } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EventLine, StepLine } from "./EventLine";
import { Section } from "./Section";

function Dates({ entry }: { entry: TimelineEntry }) {
  if (entry.dateLabel) return <>{entry.dateLabel}</>;
  return (
    <>
      <time dateTime={entry.start}>{formatDate(entry.start)}</time>
      {entry.end && (
        <>
          {" – "}
          {entry.end === "present" ? "Present" : <time dateTime={entry.end}>{formatDate(entry.end)}</time>}
        </>
      )}
    </>
  );
}

/** Entries grouped by the year they started, in the order written. */
function byYear(entries: TimelineEntry[]) {
  const groups: { year: string; entries: TimelineEntry[] }[] = [];
  for (const e of entries) {
    const year = e.start.slice(0, 4);
    const last = groups[groups.length - 1];
    if (last?.year === year) last.entries.push(e);
    else groups.push({ year, entries: [e] });
  }
  return groups;
}

/**
 * School first, as one band (same look as the competition lines), then
 * everything else on a single gold line, grouped by year like chapters.
 */
export function Learning() {
  // An entry with grade steps and no body is the school: it gets the band.
  const school = timeline.find((e) => e.steps && !e.body);
  const rest = timeline.filter((e) => e !== school);

  return (
    <Section id="learning" title="Learning" note={`Since ${formatMonth(timeline[0].start)}`}>
      {school?.steps && (
        <div className="mb-14 md:mb-16">
          <EventLine id={school.id} title={school.title} meta={school.dateLabel ?? ""} steps={school.steps} />
        </div>
      )}

      <div className="relative">
        {/* The line every year and entry hangs from. */}
        <span aria-hidden className="absolute bottom-3 start-[9px] top-3 w-px bg-gradient-to-b from-accent/70 via-accent/25 to-line" />
        {byYear(rest).map((group) => (
          <section key={group.year} aria-label={group.year} className="relative pb-4 last:pb-0">
            <div className="relative flex items-center gap-5 pb-6">
              <span aria-hidden className="relative ms-[3px] block size-[13px] rotate-45 bg-accent ring-4 ring-bg" />
              <span className="font-display text-[2.25rem] italic leading-none text-accent md:text-[2.75rem]">{group.year}</span>
            </div>
            <ol>
              {group.entries.map((entry) => (
                <Entry key={entry.id} entry={entry} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Section>
  );
}

function Entry({ entry }: { entry: TimelineEntry }) {
  const cert = entry.certificationId ? certifications.find((c) => c.id === entry.certificationId) : undefined;
  const ongoing = entry.end === "present";
  const hasMedia = Boolean(cert || entry.photos);

  return (
    <li className="relative pb-10 ps-10 last:pb-8 md:ps-12">
      <span
        aria-hidden
        className={cn(
          "absolute start-[4px] top-[0.4rem] block size-[11px] rounded-full",
          ongoing ? "bg-accent ring-[5px] ring-accent-soft" : "bg-bg ring-2 ring-accent/60",
        )}
      />
      <div className={cn("min-w-0", hasMedia && "lg:grid lg:grid-cols-[1fr_20rem] lg:gap-12")}>
        <div className="min-w-0">
          <p className="label tabular flex flex-wrap items-center gap-3 text-[12px]">
            <span>
              <Dates entry={entry} />
            </span>
            {ongoing && <span className="badge h-6 min-w-0 text-xs normal-case tracking-normal">Now</span>}
          </p>
          <h3 className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.01em] md:text-[1.75rem]">{entry.title}</h3>
          {entry.org && <p className="mt-1 italic text-[15px] text-muted">{entry.org}</p>}
          {entry.body && <p className="measure mt-3 text-[16px] leading-relaxed text-fg/85">{entry.body}</p>}
          {cert && <Credential cert={cert} />}
          {entry.steps && (
            <div className="mt-6">
              <StepLine steps={entry.steps} />
            </div>
          )}
        </div>
        {entry.photos && <EntryPhotos photos={entry.photos} />}
        {cert && <CertificateImage cert={cert} />}
      </div>
    </li>
  );
}

function EntryPhotos({ photos }: { photos: MediaSlot[] }) {
  return (
    <div className={cn("mt-5 grid max-w-md gap-3 lg:mt-0 lg:max-w-none", photos.length > 1 && "grid-cols-2")}>
      {photos.map((slot) => {
        const image = resolveMedia(slot);
        if (!image) return null;
        return (
          <Photo
            key={slot.src}
            image={image}
            aspect={photos.length > 1 ? "aspect-square" : "aspect-[8/5]"}
            sizes={photos.length > 1 ? "(min-width: 1024px) 154px, 45vw" : "(min-width: 1024px) 320px, 100vw"}
            position={slot.position}
          />
        );
      })}
    </div>
  );
}

/** The certificate's facts, set as an engraved plate: what it is, its ID, where to verify it. */
function Credential({ cert }: { cert: Certification }) {
  return (
    <div className="plate mt-4 max-w-md px-5 py-4">
      <p className="label text-[11px]">Credential</p>
      <p className="mt-1.5 text-[16px] leading-snug">
        <span className="font-display text-lg font-semibold text-accent">{cert.code}</span>
        <span className="text-fg/85"> · {cert.title}</span>
      </p>
      {(cert.credentialId || cert.verifyUrl) && (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-muted">
          {cert.credentialId && (
            <span>
              ID <span className="font-mono text-[13px] text-fg">{cert.credentialId}</span>
            </span>
          )}
          {cert.verifyUrl && (
            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="link">
              Verify ↗
            </a>
          )}
        </p>
      )}
    </div>
  );
}

function CertificateImage({ cert }: { cert: Certification }) {
  const image = resolveMedia(cert.image);
  if (!image) return null;
  return (
    <Photo
      image={image}
      aspect="aspect-[1179/815]"
      sizes="(min-width: 1024px) 320px, 100vw"
      fit="contain"
      className="mt-5 max-w-md lg:mt-0 lg:max-w-none"
    />
  );
}
