import { profile } from "../data/profile";
import { projects } from "../data/projects";

describe("portfolio content", () => {
  it("is English-first and includes the strongest profile signals", () => {
    expect(profile.defaultLanguage).toBe("en");
    expect(profile.hero.en.role).toContain("Full Stack Developer");
    expect(profile.hero.en.summary).toContain("Next.js");
    expect(profile.hero.en.summary).toContain("AI");
    expect(profile.credentials.en.join(" ")).toContain("FGV");
    expect(profile.credentials.en.join(" ")).toContain("Brazilian Navy");
  });

  it("keeps a separate plain resume model", () => {
    expect(profile.resume.en.sections.map((section) => section.title)).toEqual([
      "Professional Summary",
      "Core Skills",
      "Experience",
      "Selected Projects",
      "Education",
      "Certifications",
      "Languages"
    ]);
  });

  it("prioritizes interviewer-ready project evidence", () => {
    const names = projects.map((project) => project.name);
    expect(names).toEqual([
      "E-commerce & Services Platform",
      "AWS Warehouse Intake",
      "Logs Microservices",
      "Tutor and Professor"
    ]);
  });
});
