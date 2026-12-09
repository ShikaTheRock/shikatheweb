import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage } from "@/components/content-pages";
import { articleHead, getPost } from "@/lib/content";

export const Route = createFileRoute("/en_/grimoire/test-post")({
  loader: () => getPost("en"),
  head: ({ loaderData }) => articleHead(loaderData ?? getPost("en")),
  component: TestArticle,
});

function TestArticle() {
  return <ArticlePage post={Route.useLoaderData()} />;
}
