import { skills } from "@/data/skills";
import { Section } from "./Section";

/** Three engraved plates: the area and one short line. */
export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ul className="grid gap-4 sm:grid-cols-3">
        {skills.map((group) => (
          <li key={group.id} className="plate px-6 py-7 text-center">
            <span aria-hidden className="mx-auto block size-2 rotate-45 bg-accent" />
            <h3 className="mt-4font-display text-2xl font-semibold leading-tight">{group.title}</h3>
            <p className="mx-auto mt-3 max-w-[22ch] text-[16px] italic leading-relaxed text-muted">{group.items.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
