import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage } from "@/components/content-pages";
import { articleHead, getPost } from "@/lib/content";

export const Route = createFileRoute("/es_/grimoire/test-post")({
  loader: () => getPost("es"),
  head: ({ loaderData }) => articleHead(loaderData ?? getPost("es")),
  component: TestArticle,
});

function TestArticle() {
  return <ArticlePage post={Route.useLoaderData()} />;
}
