import { Mail } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { profile } from "@/data/profile";
import type { SocialId } from "@/data/types";
import { cn } from "@/lib/utils";
import { Section } from "./Section";

// lucide-react has no brand icons, so these two are drawn here.
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

const ICONS: Partial<Record<SocialId, React.ComponentType<{ className?: string }>>> = {
  email: Mail,
  github: GitHubIcon,
  x: XIcon,
  instagram: InstagramIcon,
};

/** Only rendered once at least one link in src/data/profile.ts has an href. */
export function Contact() {
  const links = profile.socials.filter((s) => s.href);
  if (links.length === 0) return null;

  return (
    <Section id="contact" title="Contact">
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map((s) => {
          const Icon = ICONS[s.id];
          const isEmail = s.id === "email";
          return (
            <li key={s.id} className="relative">
              <a
                href={s.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                className={cn("plate plate-hover group flex items-center gap-4 px-5 py-4", isEmail && "pr-14")}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full text-accent ring-1 ring-accent/50 [box-shadow:inset_0_0_0_4px_var(--color-surface),inset_0_0_0_5px_rgb(212_173_90/0.3)]">
                  {Icon && <Icon className="size-[18px]" />}
                </span>
                <span className="min-w-0">
                  <span className="label block text-[11px]">{s.label}</span>
                  <span className="block break-words text-[17px] font-medium text-fg transition-colors group-hover:text-accent">
                    {s.handle ?? s.href?.replace(/^(mailto:|https?:\/\/)/, "")}
                  </span>
                </span>
              </a>
              {isEmail && s.handle && <CopyButton text={s.handle} label="Copy email address" />}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
