import { createFileRoute } from "@tanstack/react-router";
import { RoomPage } from "@/components/room-scene";
import { pageHead, site } from "@/lib/content";
import { translate } from "@/i18n";

export const Route = createFileRoute("/es_/personal")({
  head: () => pageHead(`${translate("es").labels["personal"]} — ${site.name}`, translate("es").descriptions["personal"], "/es/personal"),
  component: () => <RoomPage language="es" />,
});
