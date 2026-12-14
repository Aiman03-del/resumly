import { COMMON_SKILLS } from "@/lib/common-skills";
import { containsTerm } from "@/lib/keyword-match";

/**
 * Deterministic, local ATS scoring for pasted resume text.
 *
 * No AI, no network, no login: the same input always produces the same
 * score, so the public ATS Checker works for everyone, for free.
 *
 * Categories (max points):
 *   contact  15  email, phone, profile link
 *   sections 20  summary / experience / education / skills headings
 *   length   15  word count in a healthy range + bullet usage
 *   impact   25  action verbs, quantified results, weak-phrase penalty
 *   keywords 25  overlap with the job description (only when one is given)
 *
 * Without a job description the keywords category is dropped and the
 * remaining 75 points are scaled to 100.
 */

export type AtsSeverity = "high" | "medium" | "low";

export interface AtsCategory {
  key: "contact" | "sections" | "length" | "impact" | "keywords";
  label: string;
  score: number;
  max: number;
  note: string;
}

export interface AtsIssue {
  title: string;
  detail: string;
  severity: AtsSeverity;
}

export interface AtsAnalysis {
  /** 0-100, scaled when no job description was provided. */
  score: number;
  verdict: string;
  wordCount: number;
  categories: AtsCategory[];
  strengths: string[];
  issues: AtsIssue[];
  /** Job-description keywords found / missing. Empty without a JD. */
  matchedKeywords: string[];
  missingKeywords: string[];
}

const ACTION_VERBS = [
  "achieved", "automated", "built", "created", "cut", "delivered",
  "designed", "developed", "drove", "engineered", "established",
  "generated", "grew", "implemented", "improved", "increased",
  "introduced", "launched", "led", "managed", "mentored", "migrated",
  "negotiated", "optimised", "optimized", "organised", "organized",
  "owned", "planned", "produced", "published", "raised", "reduced",
  "refactored", "resolved", "saved", "shipped", "solved", "streamlined",
  "supervised", "taught", "tested", "trained", "transformed", "won",
  "wrote", "analysed", "analyzed", "coordinated", "deployed", "expanded",
  "founded", "handled", "maintained", "presented", "researched",
  "secured", "sold", "supported", "upgraded",
];

const WEAK_PHRASES = [
  "responsible for",
  "duties included",
  "duties include",
  "worked on",
  "helped with",
  "helped to",
  "tasked with",
  "in charge of",
  "team player",
  "hard worker",
  "hardworking",
  "go-getter",
  "go getter",
  "think outside the box",
  "detail-oriented",
  "detail oriented",
  "various tasks",
  "etc.",
  "synergy",
  "results-driven",
  "self-motivated",
  "fast learner",
];

const SECTION_ALIASES: Record<string, string[]> = {
  summary: ["summary", "professional summary", "profile", "professional profile", "objective", "career objective", "about me", "about"],
  experience: ["experience", "work experience", "professional experience", "employment history", "work history", "career history", "employment"],
  education: ["education", "educational background", "academic background", "academic qualifications", "qualifications"],
  skills: ["skills", "technical skills", "core skills", "key skills", "core competencies", "competencies", "technologies", "tech stack"],
};

const STOPWORDS = new Set([
  "the", "and", "for", "with", "you", "your", "our", "are", "will", "have",
  "has", "this", "that", "from", "they", "them", "their", "who", "what",
  "when", "where", "which", "while", "about", "into", "over", "under",
  "per", "all", "any", "can", "may", "must", "should", "would", "could",
  "than", "then", "also", "more", "most", "other", "some", "such", "only",
  "own", "same", "too", "very", "just", "but", "not", "now", "out", "use",
  "using", "used", "work", "working", "works", "job", "role", "team",
  "teams", "years", "year", "experience", "experienced", "candidate",
  "candidates", "apply", "application", "position", "company", "business",
  "including", "include", "includes", "required", "requirements",
  "preferred", "plus", "strong", "good", "great", "excellent", "ability",
  "able", "skills", "skill", "knowledge", "understanding", "familiar",
  "responsibilities", "responsibility", "duties", "day", "days", "new",
  "help", "ensure", "support", "provide", "across", "within", "well",
  "join", "looking", "seeking", "opportunity", "environment", "benefits",
  "salary", "remote", "office", "full", "time", "part", "based", "level",
  "minimum", "least", "related", "field", "degree", "bachelor", "masters",
  "equivalent", "proven", "track", "record", "etc", "e.g", "i.e", "will",
  "get", "make", "take", "one", "two", "first", "high", "highly",
  "hiring", "build", "building", "integrate", "integrating", "deliver",
  "delivering", "create", "creating", "maintain", "write", "writing",
  "develop", "developing", "design", "designing", "drive", "driving",
]);

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** A section counts when a line is (or starts with) one of its headings. */
function hasSection(lines: string[], aliases: string[]): boolean {
  return lines.some((raw) => {
    const line = raw.trim().toLowerCase().replace(/[:\-–—|]+$/, "").trim();
    if (!line || line.length > 60) return false;
    return aliases.some(
      (alias) =>
        line === alias ||
        line.startsWith(`${alias}:`) ||
        line.startsWith(`${alias} -`) ||
        line.startsWith(`${alias} |`),
    );
  });
}

function countMatches(text: string, terms: string[]): string[] {
  return terms.filter((term) => containsTerm(text, term));
}

/**
 * Keywords worth checking from a job description: known skills named in the
 * posting first, then its most frequent content words / two-word phrases.
 */
export function extractJobKeywords(jobDescription: string, limit = 20): string[] {
  const keywords: string[] = [];
  const seen = new Set<string>();
  const add = (term: string) => {
    const key = term.toLowerCase();
    if (key.length < 3 || seen.has(key)) return;
    seen.add(key);
    keywords.push(term);
  };

  const knownTerms = [
    ...COMMON_SKILLS,
    "Jest", "Vitest", "Cypress", "Playwright", "CI/CD", "Unit Testing",
    "Accessibility", "Responsive Design", "Performance Optimisation",
    "Performance Optimization", "HTML", "CSS", "Tailwind CSS", "Next.js",
    "REST APIs", "TypeScript", "JavaScript",
  ];
  for (const skill of knownTerms) {
    if (containsTerm(jobDescription, skill)) add(skill);
  }

  const words = jobDescription
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .map((word) => word.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((word) => word.length >= 3 && !STOPWORDS.has(word) && !/^\d+$/.test(word));

  const frequency = new Map<string, number>();
  for (const word of words) frequency.set(word, (frequency.get(word) ?? 0) + 1);
  for (let i = 0; i + 1 < words.length; i += 1) {
    const bigram = `${words[i]} ${words[i + 1]}`;
    frequency.set(bigram, (frequency.get(bigram) ?? 0) + 1);
  }

  const ranked = [...frequency.entries()]
    .filter(([term, count]) => count >= 2 || term.includes(" ") === false)
    .sort((a, b) => {
      // Repeated phrases beat single words; then raw frequency; then length.
      const phraseBonus = (term: string, count: number) =>
        term.includes(" ") && count >= 2 ? 100 : 0;
      const diff =
        phraseBonus(b[0], b[1]) + b[1] * 2 + b[0].length / 20 -
        (phraseBonus(a[0], a[1]) + a[1] * 2 + a[0].length / 20);
      return diff;
    })
    .map(([term]) => term);

  for (const term of ranked) {
    if (keywords.length >= limit) break;
    // Skip a single word already covered by a chosen phrase (and vice versa).
    if (keywords.some((k) => k.toLowerCase().includes(term) || term.includes(k.toLowerCase()))) {
      continue;
    }
    add(term);
  }
  return keywords.slice(0, limit);
}

export function analyzeResumeText(
  resumeText: string,
  jobDescription = "",
): AtsAnalysis {
  const text = resumeText.trim();
  const lines = text.split(/\r?\n/);
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = text ? words.length : 0;

  const issues: AtsIssue[] = [];
  const strengths: string[] = [];
  const categories: AtsCategory[] = [];

  /* ---------------- Contact & basics (15) ---------------- */
  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);
  const hasPhone =
    /(?:\+\d[\d\s().-]{6,}\d)/.test(text) ||
    /\b01[3-9]\d{8}\b/.test(text) ||
    /\b\d{3}[-.\s]\d{3,4}[-.\s]\d{4}\b/.test(text);
  const hasLink = /(linkedin\.com|github\.com|https?:\/\/|www\.)/i.test(text);

  const contactScore = (hasEmail ? 7 : 0) + (hasPhone ? 5 : 0) + (hasLink ? 3 : 0);
  categories.push({
    key: "contact",
    label: "Contact & basics",
    score: contactScore,
    max: 15,
    note: [
      hasEmail ? "email found" : "no email",
      hasPhone ? "phone found" : "no phone",
      hasLink ? "profile link found" : "no LinkedIn/GitHub link",
    ].join(" · "),
  });
  if (hasEmail && hasPhone) strengths.push("Email and phone number are easy for an ATS to find.");
  if (!hasEmail) {
    issues.push({
      title: "Add an email address",
      detail: "No email address was found. Put a professional email at the very top of your resume — recruiters and ATS software look for it first.",
      severity: "high",
    });
  }
  if (!hasPhone) {
    issues.push({
      title: "Add a phone number",
      detail: "No phone number was found. Add one with your country code (for example +880 …) next to your email.",
      severity: "high",
    });
  }
  if (!hasLink) {
    issues.push({
      title: "Add a LinkedIn or portfolio link",
      detail: "A LinkedIn, GitHub or portfolio URL gives recruiters a quick way to verify your work.",
      severity: "low",
    });
  }

  /* ---------------- Sections (20) ---------------- */
  const sectionPoints: Record<string, number> = {
    summary: 5,
    experience: 7,
    education: 4,
    skills: 4,
  };
  const foundSections = Object.entries(SECTION_ALIASES).map(([key, aliases]) => ({
    key,
    found: hasSection(lines, aliases),
  }));
  const sectionsScore = foundSections.reduce(
    (sum, section) => sum + (section.found ? sectionPoints[section.key] : 0),
    0,
  );
  categories.push({
    key: "sections",
    label: "Sections",
    score: sectionsScore,
    max: 20,
    note: foundSections
      .map((s) => `${s.key} ${s.found ? "✓" : "✗"}`)
      .join(" · "),
  });
  const missingSections = foundSections.filter((s) => !s.found);
  if (missingSections.length === 0) {
    strengths.push("All four core sections (summary, experience, education, skills) are present with clear headings.");
  }
  for (const section of missingSections) {
    const label = section.key[0].toUpperCase() + section.key.slice(1);
    issues.push({
      title: `Add a clear “${label}” heading`,
      detail:
        section.key === "summary"
          ? "Open with a 2–4 line summary naming your role and strongest results. Use the exact heading “Summary” so ATS software recognises it."
          : section.key === "experience"
            ? "Use the exact heading “Experience” (or “Work Experience”) above your jobs, with dates for each role."
            : section.key === "education"
              ? "Use the exact heading “Education” above your degree and institution."
              : "Use the exact heading “Skills” and list specific tools and technologies, not vague traits.",
      severity: section.key === "experience" || section.key === "skills" ? "high" : "medium",
    });
  }

  /* ---------------- Length & bullets (15) ---------------- */
  let wordScore: number;
  if (wordCount >= 400 && wordCount <= 900) wordScore = 9;
  else if (wordCount >= 250 && wordCount < 400) wordScore = 7;
  else if (wordCount > 900 && wordCount <= 1200) wordScore = 7;
  else if (wordCount >= 150 && wordCount < 250) wordScore = 4;
  else if (wordCount > 1200 && wordCount <= 1600) wordScore = 4;
  else wordScore = wordCount === 0 ? 0 : 2;

  const bulletCount = lines.filter((line) => /^\s*[•·▪◦*\-–]\s+\S/.test(line)).length;
  const bulletScore = bulletCount >= 8 ? 6 : bulletCount >= 5 ? 5 : bulletCount >= 3 ? 3 : bulletCount >= 1 ? 2 : 0;

  categories.push({
    key: "length",
    label: "Length & readability",
    score: wordScore + bulletScore,
    max: 15,
    note: `${wordCount} words · ${bulletCount} bullet point${bulletCount === 1 ? "" : "s"}`,
  });
  if (wordCount >= 400 && wordCount <= 900) {
    strengths.push(`Length is in the healthy range (${wordCount} words — roughly one to two pages).`);
  } else if (wordCount < 400) {
    issues.push({
      title: "Your resume looks too short",
      detail: `At ${wordCount} words there may not be enough detail for an ATS (or a recruiter) to match you to a job. Aim for roughly 400–900 words: expand each role with 3–5 result-focused bullets.`,
      severity: wordCount < 200 ? "high" : "medium",
    });
  } else {
    issues.push({
      title: "Your resume may be too long",
      detail: `At ${wordCount} words, trim older or less relevant detail. Most roles are best served by 400–900 words (one to two pages).`,
      severity: "medium",
    });
  }
  if (bulletCount >= 5) {
    strengths.push("Achievements are broken into scannable bullet points.");
  } else {
    issues.push({
      title: "Use bullet points for achievements",
      detail: "Long paragraphs are hard for ATS software and recruiters to scan. Turn each achievement into a short bullet starting with an action verb.",
      severity: bulletCount === 0 ? "medium" : "low",
    });
  }

  /* ---------------- Impact language (25) ---------------- */
  const verbsFound = countMatches(text, ACTION_VERBS);
  const verbScore =
    verbsFound.length >= 10 ? 10 : verbsFound.length >= 7 ? 8 : verbsFound.length >= 4 ? 6 : verbsFound.length >= 2 ? 3 : verbsFound.length;

  // Quantified results: numbers that are not years, phone digits or dates.
  const withoutContactNoise = text
    .replace(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi, " ")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, " ")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, " ")
    .replace(/\b(?:19|20)\d{2}\s*[-–—/]\s*(?:\d{2,4}|present|current)\b/gi, " ");
  const quantified = (withoutContactNoise.match(/\d[\d,]*(?:\.\d+)?\s*(?:%|percent|x\b|k\b|m\b|\+)?/gi) ?? []).filter(
    (token) => {
      const value = parseFloat(token.replace(/,/g, ""));
      if (!Number.isFinite(value)) return false;
      if (Number.isInteger(value) && value >= 1900 && value <= 2099 && !/[%xkm+]/.test(token)) return false;
      if (value >= 100000) return false; // phone / ID numbers
      return true;
    },
  ).length;
  const quantifiedScore =
    quantified >= 8 ? 10 : quantified >= 5 ? 8 : quantified >= 3 ? 6 : quantified >= 1 ? 3 : 0;

  const weakFound = countMatches(text, WEAK_PHRASES);
  const firstPerson = (text.match(/\b(I|my|me|we|our)\b/g) ?? []).length;
  const weakPenalty = clamp(weakFound.length + (firstPerson >= 6 ? 2 : firstPerson >= 3 ? 1 : 0), 0, 5);
  const weakScore = 5 - weakPenalty;

  categories.push({
    key: "impact",
    label: "Impact language",
    score: verbScore + quantifiedScore + weakScore,
    max: 25,
    note: `${verbsFound.length} action verbs · ${quantified} quantified results · ${weakFound.length} weak phrase${weakFound.length === 1 ? "" : "s"}`,
  });
  if (verbsFound.length >= 7) {
    strengths.push(`Strong action verbs throughout (${verbsFound.slice(0, 4).join(", ")}…).`);
  } else {
    issues.push({
      title: "Start bullets with stronger action verbs",
      detail: "Lead each bullet with a verb like built, led, improved, reduced or shipped, instead of “responsible for” or “worked on”.",
      severity: verbsFound.length < 3 ? "medium" : "low",
    });
  }
  if (quantified >= 5) {
    strengths.push("Achievements are backed by numbers, which both ATS ranking and recruiters reward.");
  } else {
    issues.push({
      title: "Quantify your achievements",
      detail: "Add numbers wherever you honestly can — %, ৳/$, users, clients, time saved, team size. “Cut load time 38%” beats “improved performance”.",
      severity: quantified === 0 ? "high" : "medium",
    });
  }
  if (weakFound.length > 0) {
    issues.push({
      title: "Replace weak or generic phrases",
      detail: `Found: ${weakFound.map((phrase) => `“${phrase}”`).join(", ")}. Swap these for a specific action and result — generic traits rarely match job keywords.`,
      severity: weakFound.length >= 3 ? "medium" : "low",
    });
  }
  if (firstPerson >= 3) {
    issues.push({
      title: "Drop first-person pronouns",
      detail: "Resumes read stronger without “I / my / we”. Start straight with the verb: “Built…”, “Led…”.",
      severity: "low",
    });
  }

  /* ---------------- Keywords vs job description (25) ---------------- */
  const jd = jobDescription.trim();
  let matchedKeywords: string[] = [];
  let missingKeywords: string[] = [];
  if (jd) {
    const keywords = extractJobKeywords(jd);
    const matchesKeyword = (keyword: string) =>
      [keyword, keyword.replace(/isation/g, "ization"), keyword.replace(/ization/g, "isation"),
       keyword.replace(/optimis/g, "optimiz"), keyword.replace(/optimiz/g, "optimis")]
        .some((variant) => containsTerm(text, variant));
    matchedKeywords = keywords.filter(matchesKeyword);
    missingKeywords = keywords.filter((keyword) => !matchesKeyword(keyword));
    const ratio = keywords.length ? matchedKeywords.length / keywords.length : 0;
    categories.push({
      key: "keywords",
      label: "Keyword match",
      score: Math.round(ratio * 25),
      max: 25,
      note: `${matchedKeywords.length} of ${keywords.length} job keywords found`,
    });
    if (ratio >= 0.7) {
      strengths.push("Your resume already covers most of this job's key terms.");
    } else if (missingKeywords.length > 0) {
      issues.push({
        title: "Add the job's missing keywords (where true)",
        detail: `This posting emphasises terms your resume does not mention: ${missingKeywords.slice(0, 10).join(", ")}. Add the ones you genuinely have experience with, in your skills section and bullets.`,
        severity: ratio < 0.35 ? "high" : "medium",
      });
    }
  }

  const earned = categories.reduce((sum, category) => sum + category.score, 0);
  const possible = categories.reduce((sum, category) => sum + category.max, 0);
  const score = possible ? Math.round((earned / possible) * 100) : 0;

  const verdict =
    score >= 85
      ? "Strong — this resume should parse cleanly and read well. Polish the remaining points below."
      : score >= 70
        ? "Good foundation — a few targeted fixes will make it noticeably stronger."
        : score >= 50
          ? "Getting there — fix the high-priority issues first, then re-check."
          : "Needs work — start with the high-priority issues; each one is a quick, concrete fix.";

  const severityRank: Record<AtsSeverity, number> = { high: 0, medium: 1, low: 2 };
  issues.sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);

  return {
    score: clamp(score, 0, 100),
    verdict,
    wordCount,
    categories,
    strengths: strengths.slice(0, 5),
    issues,
    matchedKeywords,
    missingKeywords,
  };
}
