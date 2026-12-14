import { describe, expect, it } from "vitest";
import { analyzeResumeText, extractJobKeywords } from "@/lib/ats-score";

const STRONG = `Alex Rahman
Frontend Developer — Dhaka
alex@example.com · +880 1712-345678 · linkedin.com/in/alex

Summary
Frontend developer with 3 years building React and Next.js products for clients in 3 countries, focused on fast pages and measurable results for every release shipped to production users.

Experience
Frontend Developer — WebStudio, 2023–Present
• Built 14 production pages in React and TypeScript used by 40,000 monthly visitors
• Cut page load time 38% by optimising images and splitting bundles
• Led a redesign that increased signups 32% in the first month
• Mentored 3 junior developers and reviewed 120 pull requests
• Shipped 6 client websites and improved Lighthouse scores from 61 to 94
• Automated image resizing, saving the team 5 hours every week
• Delivered a component library reused across 6 projects
• Reduced support tickets 25% by redesigning the onboarding flow

Skills
React, Next.js, TypeScript, JavaScript, Tailwind CSS, Git, REST APIs, Figma

Education
BSc in Computer Science — University of Dhaka, 2018–2022`;

const WEAK = `John
I was responsible for various tasks and helped with things. I am a hard worker and a team player who worked on projects etc.`;

describe("analyzeResumeText", () => {
  it("scores a strong resume highly without a job description", () => {
    const result = analyzeResumeText(STRONG);
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.categories.map((c) => c.key)).not.toContain("keywords");
    expect(result.strengths.length).toBeGreaterThan(0);
  });

  it("scores a weak resume low and flags the big problems", () => {
    const result = analyzeResumeText(WEAK);
    expect(result.score).toBeLessThan(40);
    const titles = result.issues.map((issue) => issue.title).join(" | ");
    expect(titles).toContain("email");
    expect(titles).toContain("phone");
    expect(titles).toContain("Quantify");
    expect(result.issues[0].severity).toBe("high");
  });

  it("adds a keyword category and lists missing keywords with a job description", () => {
    const jd =
      "Frontend Developer with React, TypeScript and GraphQL experience. " +
      "You will write Jest tests, own CI/CD pipelines and improve SEO. " +
      "GraphQL and Jest experience is required for this React role.";
    const result = analyzeResumeText(STRONG, jd);
    expect(result.categories.map((c) => c.key)).toContain("keywords");
    expect(result.matchedKeywords.map((k) => k.toLowerCase())).toContain("react");
    expect(result.missingKeywords.map((k) => k.toLowerCase())).toContain("graphql");
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
  });

  it("is deterministic", () => {
    expect(analyzeResumeText(STRONG, "React role")).toEqual(
      analyzeResumeText(STRONG, "React role"),
    );
  });

  it("handles empty input without crashing", () => {
    const result = analyzeResumeText("");
    expect(result.score).toBeLessThan(20);
    expect(result.wordCount).toBe(0);
  });
});

describe("extractJobKeywords", () => {
  it("prefers known skills and drops stopwords", () => {
    const keywords = extractJobKeywords(
      "We are looking for a developer with React and Docker experience who will work with the team.",
    );
    expect(keywords).toContain("React");
    expect(keywords).toContain("Docker");
    expect(keywords.map((k) => k.toLowerCase())).not.toContain("the");
    expect(keywords.map((k) => k.toLowerCase())).not.toContain("experience");
  });
});
