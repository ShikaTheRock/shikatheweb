import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/es_/personal")({
  head: () => pageHead(`${translate("es").labels["personal"]} — ${site.name}`, translate("es").construction, "/es/personal"),
  component: () => <PlaceholderPage language="es" section="personal" />,
});
