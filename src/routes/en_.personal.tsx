import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/en_/personal")({
  head: () => pageHead(`${translate("en").labels["personal"]} — ${site.name}`, translate("en").construction, "/en/personal"),
  component: () => <PlaceholderPage language="en" section="personal" />,
});
