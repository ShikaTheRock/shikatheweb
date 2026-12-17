import { describe, expect, it } from "vitest";
import { getPost, latestPosts, parseOrbit, project } from "@/lib/content";

describe("File-based article rules", () => {
  it("uses the requested shared test article metadata", () => {
    const post = getPost("es");
    expect(post.id).toBe("test-post");
    expect(post.template).toBe("tech");
    expect(post.tags).toEqual(["test"]);
    expect(post.toc).toBe(false);
  });

  it("keeps the same article when changing languages", () => {
    const spanish = getPost("es");
    const english = getPost("en");
    expect(spanish.id).toBe("test-post");
    expect(english.id).toBe("test-post");
    expect(spanish.language).toBe("es");
    expect(english.language).toBe("en");
    expect(spanish.title).not.toBe(english.title);
    expect(spanish.html).not.toBe(english.html);
  });
});

describe("Home content rules", () => {
  it("keeps omitted orbit fields empty without discarding supplied content", () => {
    expect(parseOrbit("playing: Cosas")).toEqual({ playing: "Cosas", listening: "", building: "", reading: "" });
  });
  it("keeps an empty orbit file empty", () => {
    expect(parseOrbit("")).toEqual({ playing: "", listening: "", building: "", reading: "" });
  });
  it("excludes the test article from recent posts", () => {
    expect(getPost("es").test).toBe(true);
    expect(latestPosts("es")).toEqual([]);
    expect(latestPosts("en")).toEqual([]);
  });
  it("shows only the latest three posts with the requested translation", () => {
    const sources: Record<string, string> = {};
    for (let index = 1; index <= 5; index++) {
      sources[`/content/posts/post-${index}/meta.yml`] = `id: post-${index}\ndate: 2026-12-0${index}\ntemplate: tech\ntags: []\ntoc: false`;
      sources[`/content/posts/post-${index}/es.md`] = `---\ntitle: Post ${index}\ndescription: Description ${index}\n---\nBody ${index}`;
    }
    sources["/content/posts/post-5/en.md"] = "---\ntitle: English post\ndescription: English description\n---\nEnglish body";
    expect(latestPosts("es", sources).map(post => post.id)).toEqual(["post-5", "post-4", "post-3"]);
    expect(latestPosts("en", sources).map(post => post.id)).toEqual(["post-5"]);
  });
  it("uses the supplied featured project and repository", () => {
    expect(project.title).toBe("Py_PolishKCalc");
    expect(project.repo).toBe("https://github.com/ShikaTheRock/Py_PolishKCalc");
    expect(project.es.description).toBe("Calculadora en Python con Tkinter, nacida de un script anterior en Bash.");
    expect(project.en.description).toBe("A Python calculator built with Tkinter, born from an earlier Bash script.");
  });
});
describe("Personal room content rules", () => {
  it("keeps every object list empty until real content is supplied", async () => {
    const { personal, parsePersonal } = await import("@/lib/content");
    for (const language of ["es", "en"] as const) {
      expect(personal[language].shelf).toEqual([]);
      expect(personal[language].about).toBe("");
      expect(personal[language].ficha.type).toBe("Legendary Artifact Creature — Mage Shapeshifter");
    }
    expect(parsePersonal("ficha: { name: a, type: b, aspect: c }\ntv: [\"Juego | PC\"]").tv).toEqual(["Juego | PC"]);
  });
});
