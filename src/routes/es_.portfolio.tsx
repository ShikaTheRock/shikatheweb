import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/es_/portfolio")({
  head: () => pageHead(`${translate("es").labels["portfolio"]} — ${site.name}`, translate("es").construction, "/es/portfolio"),
  component: () => <PlaceholderPage language="es" section="portfolio" />,
});
