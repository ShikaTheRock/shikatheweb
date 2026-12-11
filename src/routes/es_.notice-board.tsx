import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/es_/notice-board")({
  head: () => pageHead(`${translate("es").labels["notice-board"]} — ${site.name}`, translate("es").construction, "/es/notice-board"),
  component: () => <PlaceholderPage language="es" section="notice-board" />,
});
