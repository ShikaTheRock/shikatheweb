import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/es_/grimoire_")({
  head: () => pageHead(`${translate("es").labels["grimoire"]} — ${site.name}`, translate("es").construction, "/es/grimoire"),
  component: () => <PlaceholderPage language="es" section="grimoire" />,
});
