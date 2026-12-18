import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RoomPage } from "@/components/room-scene";

const labels = {
  es: { pc: "Ordenador · ficha", links: "Corcho · otros rincones", moon: "Lámpara de lava · luna de hoy", shelf: "Estantería · miniaturas y figuras", dialog: "Ficha de Shika" },
  en: { pc: "Computer · profile", links: "Cork board · elsewhere", moon: "Lava lamp · tonight's moon", shelf: "Shelf · miniatures and figures", dialog: "Shika's profile" },
} as const;

describe("Personal room interactions", () => {
  it.each(["es", "en"] as const)("shows only available objects in %s", language => {
    const text = labels[language];
    render(<RoomPage language={language} />);

    expect(screen.getByRole("button", { name: text.pc })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: text.links })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: text.moon })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: text.shelf })).not.toBeInTheDocument();
  });

  it("opens the profile and closes it with q", () => {
    render(<RoomPage language="es" />);
    fireEvent.click(screen.getByRole("button", { name: labels.es.pc }));

    expect(screen.getByRole("dialog", { name: labels.es.dialog })).toBeInTheDocument();
    expect(screen.queryByText("SOBRE MÍ")).not.toBeInTheDocument();

    fireEvent.keyDown(document, { key: "q" });
    expect(screen.queryByRole("dialog", { name: labels.es.dialog })).not.toBeInTheDocument();
  });
});
