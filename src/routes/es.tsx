import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";

export const Route = createFileRoute("/es")({
  head: () => pageHead(site.es.heading, site.es.description, "/es"),
  component: () => <HomePage language="es" />,
});
