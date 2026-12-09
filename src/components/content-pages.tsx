import { Link } from "@tanstack/react-router";
import { site, type Language, type Post } from "@/lib/content";

export function HomePage({ language }: { language: Language }) {
  return (
    <main lang={language}>
      <h1>{site[language].heading}</h1>
      <Link to={language === "es" ? "/en" : "/es"} lang={language === "es" ? "en" : "es"}>
        {language === "es" ? "English" : "Español"}
      </Link>
    </main>
  );
}

export function ArticlePage({ post }: { post: Post }) {
  return (
    <main lang={post.language}>
      <article>
        <h1>{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
      <Link
        to={post.language === "es" ? "/en/grimoire/test-post" : "/es/grimoire/test-post"}
        lang={post.language === "es" ? "en" : "es"}
      >
        {post.language === "es" ? "English" : "Español"}
      </Link>
    </main>
  );
}
