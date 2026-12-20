import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RoomPage } from "@/components/room-scene";
import { personal } from "@/lib/content";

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

  it.each([
    ["shelf", "Estantería · miniaturas y figuras", "vim"],
    ["tv", "Televisor y consola · videojuegos", "htop"],
    ["cards", "Escritorio · mazos de Magic", "less"],
    ["music", "Discos · música", "cmus"],
    ["characters", "Pared · personajes", "man"],
  ] as const)("opens %s only when its content list has an item", (key, label, app) => {
    const { rerender } = render(<RoomPage language="es" />);
    expect(screen.queryByRole("button", { name: label })).not.toBeInTheDocument();
    personal.es[key].push("Contenido de prueba");
    try {
      rerender(<RoomPage language="es" />);
      fireEvent.click(screen.getByRole("button", { name: label }));
      const panel = within(screen.getByRole("dialog", { name: label }));
      expect(panel.getByText(app, { exact: true })).toBeInTheDocument();
      expect(panel.getByText(/Contenido de prueba/)).toBeInTheDocument();
      fireEvent.keyDown(document, { key: "Escape" });
      expect(screen.queryByRole("dialog", { name: label })).not.toBeInTheDocument();
    } finally {
      personal.es[key].pop();
    }
  });

  it("keeps keyboard navigation within the links panel", () => {
    render(<RoomPage language="en" />);
    fireEvent.click(screen.getByRole("button", { name: labels.en.links }));
    const panel = within(screen.getByRole("dialog", { name: labels.en.links }));
    const github = panel.getByRole("link", { name: /GitHub/ });
    const linkedin = panel.getByRole("link", { name: /LinkedIn/ });
    const quit = panel.getByRole("button", { name: "[q] quit" });
    expect(github).toHaveAttribute("href", "https://github.com/ShikaTheRock");
    expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/shikatherock/");
    expect(github).toHaveFocus();
    fireEvent.keyDown(document, { key: "ArrowDown" });
    expect(linkedin).toHaveFocus();
    fireEvent.keyDown(document, { key: "ArrowUp" });
    expect(github).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(quit).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(github).toHaveFocus();
    fireEvent.click(quit);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("computes the moon only when opened, using the current browser date", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2000-01-06T18:14:00Z"));
    try {
      render(<RoomPage language="en" />);
      expect(screen.queryByText(/Illuminated:/)).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: labels.en.moon }));
      const panel = within(screen.getByRole("dialog", { name: labels.en.moon }));
      expect(panel.getByText("New moon", { exact: true })).toBeInTheDocument();
      expect(panel.getByText(/Illuminated:\s+0%/)).toBeInTheDocument();
      expect(panel.getByText(/Date:\s+06\/01\/2000/)).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});
