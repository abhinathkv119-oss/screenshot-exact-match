import { describe, expect, it } from "vitest";

import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { skillCategories, skillLevels } from "@/data/skills";
import { contactSchema, looksAutomated, MIN_FILL_TIME_MS } from "@/lib/contact.schema";
import { isCertificateEarned, isServablePath, safeUrl } from "@/lib/portfolio";

const valid = {
  fullName: "Priya Rao",
  email: "priya@example.com",
  phone: "",
  subject: "Internship opening",
  message: "We have an internship opening you may like.",
};

describe("contact form", () => {
  it("accepts a complete message with the phone left empty", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, email, subject and message", () => {
    for (const key of ["fullName", "email", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
  });

  it("rejects a badly formatted email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "priya@" }).success).toBe(false);
  });

  it("treats a filled hidden field or an instant submit as automated", () => {
    expect(looksAutomated({ website: "http://spam", elapsedMs: 60_000 })).toBe(true);
    expect(looksAutomated({ website: "", elapsedMs: MIN_FILL_TIME_MS - 1 })).toBe(true);
    expect(looksAutomated({ website: "", elapsedMs: MIN_FILL_TIME_MS })).toBe(false);
  });
});

describe("certificates", () => {
  it("count as earned only with an uploaded file or a credential link", () => {
    expect(isCertificateEarned({ file_path: null, credential_url: null })).toBe(false);
    expect(isCertificateEarned({ file_path: null, credential_url: "   " })).toBe(false);
    expect(isCertificateEarned({ file_path: "certificates/a.pdf", credential_url: null })).toBe(true);
    expect(isCertificateEarned({ file_path: null, credential_url: "https://example.com/c/1" })).toBe(true);
  });
});

describe("honest presentation", () => {
  it("never shows a skill above the beginner / learning / developing levels", () => {
    for (const category of skillCategories) {
      for (const [, level] of category.skills) expect(skillLevels).toContain(level);
    }
  });

  it("labels every project as a sample or a practical learning project", () => {
    expect(projects).toHaveLength(8);
    for (const project of projects) expect(["sample", "practical"]).toContain(project.type);
  });

  it("links every service to projects that exist", () => {
    expect(services).toHaveLength(8);
    const slugs = new Set(projects.map((project) => project.slug));
    for (const service of services) {
      for (const slug of service.relatedProjects) expect(slugs.has(slug)).toBe(true);
    }
  });
});

describe("links and files", () => {
  it("only turns http(s) addresses into links", () => {
    expect(safeUrl("javascript:alert(1)")).toBeNull();
    expect(safeUrl("linkedin.com/in/abhinath")).toBe("https://linkedin.com/in/abhinath");
    expect(safeUrl("")).toBeNull();
  });

  it("serves files only from the portfolio folders", () => {
    expect(isServablePath("resume/abc-cv.pdf")).toBe(true);
    expect(isServablePath("private/abc.pdf")).toBe(false);
    expect(isServablePath("resume/../secret.pdf")).toBe(false);
  });
});
