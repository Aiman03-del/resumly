import type { ResumeData } from "@/types/resume";
import { ResumeLink } from "@/components/resume-link";
import { displayUrl } from "@/lib/link-utils";
import { joinContact } from "@/lib/contact-line";
import { ProfileLinks } from "./profile-links";
import { normalizeOrder, pickOrder, type SectionKey } from "@/lib/section-order";
import { renderSections } from "@/lib/render-sections";
import { AdditionalResumeSections } from "./additional-resume-sections";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const order = pickOrder(normalizeOrder(data.sectionOrder), [
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
    "languages",
    "achievements",
    "awards",
    "publications",
    "courses",
  ]);

  const sections: Record<SectionKey, React.ReactNode> = {
    summary: data.summary ? (
      <section key="summary" className="mb-6">
        <h2 className="text-primary font-semibold uppercase text-xs tracking-wider mb-2">Summary</h2>
        <p>{data.summary}</p>
      </section>
    ) : null,
    experience: (
      <section key="experience" className="mb-6">
        <h2 className="text-primary font-semibold uppercase text-xs tracking-wider mb-2">Experience</h2>
        {data.experience.map((exp, index) => (
          <div key={index} className="mb-4">
            <div className="flex justify-between gap-3">
              <p className="font-medium min-w-0">{exp.role} · {exp.company}</p>
              <p className="text-neutral-500 text-xs shrink-0 whitespace-nowrap">
                {exp.startDate} - {exp.endDate ?? "Present"}
              </p>
            </div>
            <p className="text-neutral-700 mt-1">{exp.description}</p>
          </div>
        ))}
      </section>
    ),
    education: (
      <section key="education" className="mb-6">
        <h2 className="text-primary font-semibold uppercase text-xs tracking-wider mb-2">Education</h2>
        {data.education.map((edu, index) => (
          <div key={index} className="flex justify-between gap-3 mb-2">
            <p className="font-medium min-w-0">{edu.degree}, {edu.institution}</p>
            <p className="text-neutral-500 text-xs shrink-0 whitespace-nowrap">
              {edu.startDate} - {edu.endDate ?? "Present"}
            </p>
          </div>
        ))}
      </section>
    ),
    skills: (
      <section key="skills">
        <h2 className="text-primary font-semibold uppercase text-xs tracking-wider mb-2">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, index) => (
            <span key={index} className="bg-primary/10 text-primary px-2.5 py-1 rounded-full text-xs">
              {skill}
            </span>
          ))}
        </div>
      </section>
    ),
    projects: data.projects?.length > 0 ? (
      <section key="projects" className="mt-6">
        <h2 className="text-primary font-semibold uppercase text-xs tracking-wider mb-2">Projects</h2>
        {data.projects.map((project, index) => {
          const currentLinks = project.links?.filter((link) => link.trim()) ?? [];
          const links = currentLinks.length ? currentLinks : project.link ? [project.link] : [];
          return (
            <div key={index} className="mb-3">
              <div className="flex justify-between gap-3">
                <p className="font-medium min-w-0">{project.name}</p>
                {links.length > 0 && (
                  <span className="text-primary text-xs shrink-0 whitespace-nowrap">
                    {links.map((link, i) => (
                      <span key={i}>
                        {i > 0 && " · "}
                        <ResumeLink url={link} className="underline underline-offset-2 hover:opacity-80">
                          {displayUrl(link)}
                        </ResumeLink>
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <p className="text-neutral-700 mt-0.5">{project.description}</p>
            </div>
          );
        })}
      </section>
    ) : null,
    certifications: <AdditionalResumeSections data={data} section="certifications" />,
    languages: <AdditionalResumeSections data={data} section="languages" />,
    achievements: <AdditionalResumeSections data={data} section="achievements" />,
    awards: <AdditionalResumeSections data={data} section="awards" />,
    publications: <AdditionalResumeSections data={data} section="publications" />,
    courses: <AdditionalResumeSections data={data} section="courses" />,
  };

  return (
    <div className="bg-white text-neutral-900 p-10 max-w-[800px] mx-auto font-sans text-sm leading-relaxed">
      <header className="flex items-center gap-5 border-b-2 border-primary pb-5 mb-6">
        {data.personalInfo.photoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.personalInfo.photoUrl}
            alt={data.personalInfo.fullName}
            className="w-20 h-20 rounded-full object-cover"
          />
        )}
        <div>
          <h1 className="text-2xl font-bold">{data.personalInfo.fullName}</h1>
          {data.personalInfo.role && (
            <p className="text-primary text-sm font-medium">{data.personalInfo.role}</p>
          )}
          <p className="text-neutral-600 mt-1">
            {joinContact([data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location])}
          </p>
          <ProfileLinks info={data.personalInfo} className="text-neutral-600 mt-0.5 break-all" />
        </div>
      </header>

      {renderSections(order, sections)}
    </div>
  );
}