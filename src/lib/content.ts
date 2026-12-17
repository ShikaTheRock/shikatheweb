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
  test: z.boolean().default(false),
});
const translationSchema = z.object({ title: z.string(), description: z.string() });

export function getPost(language: Language, id = "test-post") {
  const metadata = metadataSchema.parse(parse(source(`/content/posts/${id}/meta.yml`)));
  const markdown = source(`/content/posts/${id}/${language}.md`);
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

const homeSchema = z.object({ intro: z.string(), title: z.string(), description: z.string() });
export const home = {
  es: homeSchema.parse(parse(source("/content/home/es.yml"))),
  en: homeSchema.parse(parse(source("/content/home/en.yml"))),
};
const orbitSchema = z.object({ playing: z.string().default(""), listening: z.string().default(""), building: z.string().default(""), reading: z.string().default("") });
export function parseOrbit(raw: string) {
  return orbitSchema.parse(parse(raw) ?? {});
}
export const orbit = parseOrbit(source("/content/orbit.yml"));
export const project = z.object({ title: z.string(), es: z.object({ description: z.string() }), en: z.object({ description: z.string() }), repo: z.url() }).parse(parse(source("/content/portfolio/py-polishkcalc.yml")));
export const socialLinks = z.array(z.object({ title: z.string(), url: z.url() })).parse(parse(source("/content/links.yml")));

const personalSchema = z.object({
  ficha: z.object({ name: z.string(), type: z.string(), aspect: z.string() }),
  about: z.string().default(""),
  shelf: z.array(z.string()).default([]),
  tv: z.array(z.string()).default([]),
  cards: z.array(z.string()).default([]),
  music: z.array(z.string()).default([]),
  characters: z.array(z.string()).default([]),
});
export function parsePersonal(raw: string) {
  return personalSchema.parse(parse(raw));
}
export const personal = {
  es: parsePersonal(source("/content/personal/es.yml")),
  en: parsePersonal(source("/content/personal/en.yml")),
};

export function latestPosts(language: Language, sources: Record<string, string> = files): Post[] {
  return Object.entries(sources).filter(([path]) => /^\/content\/posts\/[^/]+\/meta\.yml$/.test(path)).flatMap(([path, raw]) => {
    const metadata = metadataSchema.parse(parse(raw));
    if (metadata.test) return [];
    const markdown = sources[path.replace(/meta\.yml$/, `${language}.md`)];
    if (markdown === undefined) return [];
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(markdown);
    const frontmatter = match?.[1], body = match?.[2];
    if (frontmatter === undefined || body === undefined) throw new Error(`Missing frontmatter: ${path}`);
    return [{ ...metadata, ...translationSchema.parse(parse(frontmatter)), language, html: marked.parse(body, { async: false }) }];
  }).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
}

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
