import { createFileRoute } from "@tanstack/react-router";
import { RoomPage } from "@/components/room-scene";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/en_/personal")({
  head: () => pageHead(`${translate("en").labels["personal"]} — ${site.name}`, translate("en").descriptions["personal"], "/en/personal"),
  component: () => <RoomPage language="en" />,
});
