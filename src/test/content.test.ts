import { describe, expect, it } from "vitest";
import { getPost } from "@/lib/content";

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