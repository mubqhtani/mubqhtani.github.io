import { Fleuron } from "@/components/ui/GildedFrame";
import { profile } from "@/data/profile";

/** Closes the page with a gold ornament and a Roman-type colophon. */
export function Footer() {
  return (
    <footer className="container-x">
      <Fleuron className="mx-auto mb-6" />
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-8 text-[15px] italic text-muted">
        <p>
          © {profile.year} {profile.shortName}
        </p>
        <a href="#top" className="transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
