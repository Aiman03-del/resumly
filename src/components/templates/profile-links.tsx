import type { ResumeData } from "@/types/resume";
import { ResumeLink } from "@/components/resume-link";
import { displayUrl } from "@/lib/link-utils";
import { profileLinks } from "@/lib/contact-line";

/**
 * Website / GitHub / LinkedIn line under the contact details.
 * Renders nothing when none are filled, so existing resumes are unchanged.
 * Links are real anchors (clickable in preview/share and PDF export).
 */
export function ProfileLinks({
  info,
  className = "",
  stacked = false,
}: {
  info: ResumeData["personalInfo"];
  className?: string;
  stacked?: boolean;
}) {
  const links = profileLinks(info);
  if (links.length === 0) return null;

  if (stacked) {
    return (
      <>
        {links.map((link) => (
          <p key={link.key} className="break-all">
            <ResumeLink url={link.url} className="underline underline-offset-2 hover:opacity-80">
              {displayUrl(link.url)}
            </ResumeLink>
          </p>
        ))}
      </>
    );
  }

  return (
    <p className={className}>
      {links.map((link, i) => (
        <span key={link.key}>
          {i > 0 && " · "}
          <ResumeLink url={link.url} className="underline underline-offset-2 hover:opacity-80">
            {displayUrl(link.url)}
          </ResumeLink>
        </span>
      ))}
    </p>
  );
}
