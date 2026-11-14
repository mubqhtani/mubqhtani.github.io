import { readdirSync } from "node:fs";
import { join } from "node:path";
import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

/** Set NEXT_PUBLIC_SITE_URL to your real domain when deploying (used for SEO / Open Graph URLs). */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const hasArticles = readdirSync(join(process.cwd(), "src/content/articles")).some((f) => f.endsWith(".md"));

// Page order, read top to bottom: who he is, what he's won, what he's built,
// what he knows, how he's learning it, what he's written, how to reach him.
// Section numbers (I., II., ...) follow this list, and page.tsx must match it.
export const nav = [
  { id: "about", label: "About" },
  { id: "achievements", label: "Achievements" },
  // These sections only exist once they have real content.
  ...(projects.length > 0 ? [{ id: "projects", label: "Projects" }] : []),
  { id: "skills", label: "Skills" },
  { id: "learning", label: "Learning" },
  ...(hasArticles || notes.length > 0 ? [{ id: "articles", label: "Articles" }] : []),
  ...(profile.socials.some((s) => s.href) ? [{ id: "contact", label: "Contact" }] : []),
];
