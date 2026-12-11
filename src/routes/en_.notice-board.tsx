import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/content-pages";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/en_/notice-board")({
  head: () => pageHead(`${translate("en").labels["notice-board"]} — ${site.name}`, translate("en").construction, "/en/notice-board"),
  component: () => <PlaceholderPage language="en" section="notice-board" />,
});
