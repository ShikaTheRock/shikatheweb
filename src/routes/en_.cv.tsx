import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/en_/cv")({
  head: () => pageHead(`${translate("en").labels["cv"]} — ${site.name}`, translate("en").construction, "/en/cv"),
  component: () => <PlaceholderPage language="en" section="cv" />,
});
