import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "./ThemeProvider.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { CHIAVE_TEMA } from "./temi.js";

const html = () => document.documentElement;

function renderConProvider() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

describe("Tema chiaro/scuro", () => {
  beforeEach(() => {
    localStorage.clear();
    html().removeAttribute("data-bs-theme");
  });

  it("di partenza è chiaro", () => {
    renderConProvider();

    expect(html()).toHaveAttribute("data-bs-theme", "light");
    expect(
      screen.getByRole("button", { name: "Tema scuro" }),
    ).toBeInTheDocument();
  });

  it("il pulsante passa al tema scuro e poi torna al chiaro", async () => {
    const user = userEvent.setup();
    renderConProvider();

    await user.click(screen.getByRole("button", { name: "Tema scuro" }));
    expect(html()).toHaveAttribute("data-bs-theme", "dark");

    await user.click(screen.getByRole("button", { name: "Tema chiaro" }));
    expect(html()).toHaveAttribute("data-bs-theme", "light");
  });

  it("ricorda la scelta nel browser", async () => {
    const user = userEvent.setup();
    renderConProvider();

    await user.click(screen.getByRole("button", { name: "Tema scuro" }));

    expect(localStorage.getItem(CHIAVE_TEMA)).toBe("dark");
  });

  it("riparte dal tema salvato", () => {
    localStorage.setItem(CHIAVE_TEMA, "dark");
    renderConProvider();

    expect(html()).toHaveAttribute("data-bs-theme", "dark");
    expect(
      screen.getByRole("button", { name: "Tema chiaro" }),
    ).toBeInTheDocument();
  });

  it("ignora un valore salvato non valido", () => {
    localStorage.setItem(CHIAVE_TEMA, "viola");
    renderConProvider();

    expect(html()).toHaveAttribute("data-bs-theme", "light");
  });

  it("funziona anche se lo storage del browser non è disponibile", async () => {
    const user = userEvent.setup();
    const bloccaLettura = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("storage bloccato");
      });
    const bloccaScrittura = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("storage bloccato");
      });
    renderConProvider();

    expect(html()).toHaveAttribute("data-bs-theme", "light");
    await user.click(screen.getByRole("button", { name: "Tema scuro" }));
    expect(html()).toHaveAttribute("data-bs-theme", "dark");

    bloccaLettura.mockRestore();
    bloccaScrittura.mockRestore();
  });

  it("senza ThemeProvider il pulsante si disegna senza errori", () => {
    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: "Tema scuro" }),
    ).toBeInTheDocument();
  });

  it("aggiorna il colore della barra del browser", async () => {
    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = "#ffffff";
    document.head.append(meta);

    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    // ...render con ThemeProvider e premi il pulsante del tema, come negli altri test
    await user.click(screen.getByRole("button", { name: "Tema scuro" }));
    expect(meta).toHaveAttribute("content", "#121a22");

    await user.click(screen.getByRole("button", { name: "Tema chiaro" }));
    expect(meta).toHaveAttribute("content", "#ffffff");

    meta.remove();
  });
});
