import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/content-pages";
import { pageHead, home } from "@/lib/content";

export const Route = createFileRoute("/en")({
  head: () => pageHead(home.en.title, home.en.description, "/en"),
  component: () => <HomePage language="en" />,
});
