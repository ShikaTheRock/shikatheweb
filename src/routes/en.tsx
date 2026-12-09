import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";

export const Route = createFileRoute("/en")({
  head: () => pageHead(site.en.heading, site.en.description, "/en"),
  component: () => <HomePage language="en" />,
});
