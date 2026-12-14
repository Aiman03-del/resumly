/** Joins non-empty contact parts so hidden or missing details leave no dangling separator. */
export function joinContact(parts: Array<string | null | undefined>, separator = " · "): string {
  return parts
    .map((part) => (typeof part === "string" ? part.trim() : ""))
    .filter(Boolean)
    .join(separator);
}
export interface ProfileLink {
  key: "website" | "github" | "linkedin";
  label: string;
  /** URL as stored/normalized, ready for toHref/displayUrl. */
  url: string;
}

/**
 * Optional profile links from personal info, in display order.
 * Accepts full URLs, bare domains, or a plain GitHub/LinkedIn username.
 * Empty/invalid values are dropped, so old resumes render unchanged.
 */
export function profileLinks(info: {
  website?: string | null;
  github?: string | null;
  linkedin?: string | null;
}): ProfileLink[] {
  const clean = (v?: string | null) => (typeof v === "string" ? v.trim() : "");
  const links: ProfileLink[] = [];
  const website = clean(info.website);
  if (website) links.push({ key: "website", label: "Website", url: website });
  const github = clean(info.github).replace(/^@/, "");
  if (github) {
    links.push({
      key: "github",
      label: "GitHub",
      url: /[./]/.test(github) ? github : `github.com/${github}`,
    });
  }
  const linkedin = clean(info.linkedin).replace(/^@/, "");
  if (linkedin) {
    links.push({
      key: "linkedin",
      label: "LinkedIn",
      url: /[./]/.test(linkedin) ? linkedin : `linkedin.com/in/${linkedin}`,
    });
  }
  return links;
}
