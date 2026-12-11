import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/en_/portfolio")({
  head: () => pageHead(`${translate("en").labels["portfolio"]} — ${site.name}`, translate("en").construction, "/en/portfolio"),
  component: () => <PlaceholderPage language="en" section="portfolio" />,
});
