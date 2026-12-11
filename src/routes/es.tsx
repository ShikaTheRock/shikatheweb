import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/content-pages";
import { pageHead, home } from "@/lib/content";

export const Route = createFileRoute("/es")({
  head: () => pageHead(home.es.title, home.es.description, "/es"),
  component: () => <HomePage language="es" />,
});
