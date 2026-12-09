import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { pageHead, site } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(site.es.heading, site.es.description, "/"),
    meta: [
      ...pageHead(site.es.heading, site.es.description, "/").meta,
      { httpEquiv: "refresh", content: "0;url=/es" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navigate to="/es" replace />
      <Link to="/es">Español</Link>
    </>
  );
}
