import { HeroArt } from "./HeroArt";
import { profile } from "@/data/profile";
import { resolveMedia } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * Name, one line of role and a short intro, with the painting. Results live
 * in Achievements and contact links in Contact, so neither is repeated here.
 *
 * Phone: the painting sits in its own column beside the name (never under or
 * behind the text); the role and intro run full width below both.
 * Laptop and up: two columns, the painting on the right next to everything.
 */
export function Hero() {
  const character = resolveMedia(profile.character);
  const [first, ...rest] = profile.shortName.split(" ");
  const github = profile.socials.find((s) => s.id === "github")?.href;

  return (
    // No rule under the navbar: the navbar draws its own hairline once you scroll,
    // so the hero opens straight onto the name.
    <header id="top" className="container-x pt-24 md:pt-28">
      <div
        className={cn(
          "grid items-center [grid-template-areas:'name''rest']",
          character &&
            "grid-cols-[1fr_40%] gap-x-3 [grid-template-areas:'name_art''rest_rest'] md:grid-cols-[1.15fr_0.85fr] md:gap-x-10 md:[grid-template-areas:'name_art''rest_art']",
        )}
      >
        <div className="min-w-0 pt-4 [grid-area:name] md:self-end md:pt-10">
          <p className="label">Based in {profile.location.split(",")[0]}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,0.6rem+6vw,3.25rem)] font-semibold leading-[0.98] tracking-[-0.02em] md:mt-6 md:text-[clamp(3.5rem,1.4rem+5.4vw,6.25rem)] md:leading-[0.95]">
            {first}
            <br />
            <span className="whitespace-nowrap italic text-fg/90">{rest.join(" ")}</span>
            <span className="text-accent">.</span>
          </h1>
        </div>

        <div className="pb-4 [grid-area:rest] md:self-start md:pb-10">
          <p className="mt-6 font-display text-xl font-bold leading-snug text-fg md:mt-8 md:text-2xl">{profile.role}</p>
          <p className="measure mt-3 max-w-[46ch] text-[17px] leading-relaxed text-muted">{profile.intro}</p>
          {/* For a recruiter skimming: the two next steps, without leaving the page. */}
          <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[16px]">
            <a
              href="#contact"
              className="border-b border-accent pb-0.5 font-semibold tracking-[0.04em] text-accent transition-colors hover:border-fg hover:text-fg"
            >
              Get in touch
            </a>
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="link italic">
                GitHub ↗
              </a>
            )}
          </p>
        </div>

        {character && <HeroArt image={character} className="w-full [grid-area:art] md:ms-auto md:max-w-[27rem]" />}
      </div>
    </header>
  );
}
