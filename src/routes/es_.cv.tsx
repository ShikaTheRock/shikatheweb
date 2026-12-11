import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/es_/cv")({
  head: () => pageHead(`${translate("es").labels["cv"]} — ${site.name}`, translate("es").construction, "/es/cv"),
  component: () => <PlaceholderPage language="es" section="cv" />,
});
