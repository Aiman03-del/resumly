import { describe, expect, it } from "vitest";
import { joinContact } from "./contact-line";

describe("joinContact", () => {
  it("joins with the separator", () => {
    expect(joinContact(["a@b.com", "123"])).toBe("a@b.com · 123");
  });

  it("skips empty parts so no separator dangles", () => {
    expect(joinContact(["", "123"])).toBe("123");
    expect(joinContact(["a@b.com", undefined, "  "])).toBe("a@b.com");
    expect(joinContact(["", ""])).toBe("");
  });

  it("supports a custom separator", () => {
    expect(joinContact(["a", "b"], " | ")).toBe("a | b");
  });
});
import { profileLinks } from "./contact-line";

describe("profileLinks", () => {
  it("returns nothing for old resumes without the fields", () => {
    expect(profileLinks({})).toEqual([]);
    expect(profileLinks({ website: "  ", github: undefined })).toEqual([]);
  });

  it("keeps full URLs and bare domains as entered", () => {
    const links = profileLinks({
      website: "https://aiman-uddin.vercel.app",
      github: "github.com/Aiman03-del",
      linkedin: "https://www.linkedin.com/in/aiman-uddin-721011204",
    });
    expect(links.map((l) => l.key)).toEqual(["website", "github", "linkedin"]);
    expect(links[1].url).toBe("github.com/Aiman03-del");
  });

  it("expands plain usernames", () => {
    const links = profileLinks({ github: "@Aiman03-del", linkedin: "aiman-uddin-721011204" });
    expect(links[0].url).toBe("github.com/Aiman03-del");
    expect(links[1].url).toBe("linkedin.com/in/aiman-uddin-721011204");
  });
});
