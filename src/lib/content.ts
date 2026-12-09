import { marked } from "marked";
import { parse } from "yaml";
import { z } from "zod";

export type Language = "es" | "en";

// Vite embeds these local files at build time; no runtime filesystem or network reads.
const files = import.meta.glob<string>("/content/**/*.{md,yml}", {
  query: "?raw",
  import: "default",
  eager: true,
});

function source(path: string): string {
  const text = files[path];
  if (text === undefined) throw new Error(`Missing content file: ${path}`);
  return text;
}

const pageSchema = z.object({ heading: z.string(), description: z.string() });
export const site = z.object({
  name: z.string(),
  es: pageSchema,
  en: pageSchema,
}).parse(parse(source("/content/site.yml")));

const metadataSchema = z.object({
  id: z.string(),
  date: z.string(),
  template: z.literal("tech"),
  tags: z.array(z.string()),
  toc: z.boolean(),
});
const translationSchema = z.object({ title: z.string(), description: z.string() });

export function getPost(language: Language) {
  const metadata = metadataSchema.parse(parse(source("/content/posts/test-post/meta.yml")));
  const markdown = source(`/content/posts/test-post/${language}.md`);
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(markdown);
  const frontmatter = match?.[1];
  const body = match?.[2];
  if (frontmatter === undefined || body === undefined) {
    throw new Error(`Missing frontmatter: ${language}`);
  }
  const translation = translationSchema.parse(parse(frontmatter));
  return { ...metadata, ...translation, language, html: marked.parse(body, { async: false }) };
}

export type Post = ReturnType<typeof getPost>;

export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function articleHead(post: Post) {
  const head = pageHead(`${post.title} — ${site.name}`, post.description, `/${post.language}/grimoire/${post.id}`);
  return {
    ...head,
    meta: head.meta.map((tag) => tag.property === "og:type" ? { ...tag, content: "article" } : tag),
  };
}
