import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/en_/grimoire_")({
  head: () => pageHead(`${translate("en").labels["grimoire"]} — ${site.name}`, translate("en").construction, "/en/grimoire"),
  component: () => <PlaceholderPage language="en" section="grimoire" />,
});
