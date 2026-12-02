import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../auth/AuthProvider.jsx";
import Layout from "./Layout.jsx";

function renderLayout() {
  sessionStorage.setItem(
    "stlf-user",
    JSON.stringify({ username: "admin", nome: "Admin Demo", ruolo: "admin" }),
  );

  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<p>Pagina</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

const menu = () => screen.getByRole("complementary");
const apri = () => screen.getByRole("button", { name: "Apri menu" });

describe("Layout: menu a scomparsa", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("di partenza il menu è chiuso", () => {
    renderLayout();

    expect(menu()).not.toHaveClass("aperta");
    expect(apri()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByTestId("sfondo-menu")).not.toBeInTheDocument();
  });

  it("il pulsante in alto apre il menu", async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(apri());

    expect(menu()).toHaveClass("aperta");
    expect(apri()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByTestId("sfondo-menu")).toBeInTheDocument();
  });

  it("il pulsante Chiudi menu lo chiude", async () => {
    const user = userEvent.setup();
    renderLayout();
    await user.click(apri());

    await user.click(screen.getByRole("button", { name: "Chiudi menu" }));

    expect(menu()).not.toHaveClass("aperta");
  });

  it("toccare lo sfondo lo chiude", async () => {
    const user = userEvent.setup();
    renderLayout();
    await user.click(apri());

    await user.click(screen.getByTestId("sfondo-menu"));

    expect(menu()).not.toHaveClass("aperta");
    expect(screen.queryByTestId("sfondo-menu")).not.toBeInTheDocument();
  });

  it("il tasto Esc lo chiude", async () => {
    const user = userEvent.setup();
    renderLayout();
    await user.click(apri());

    await user.keyboard("{Escape}");

    expect(menu()).not.toHaveClass("aperta");
  });

  it("scegliere una voce lo chiude", async () => {
    const user = userEvent.setup();
    renderLayout();
    await user.click(apri());

    await user.click(screen.getByRole("link", { name: "STLF" }));

    expect(menu()).not.toHaveClass("aperta");
  });

  it("aprire una sezione dell'elenco non lo chiude", async () => {
    const user = userEvent.setup();
    renderLayout();
    await user.click(apri());

    await user.click(screen.getByRole("button", { name: "Tabelle" }));

    expect(menu()).toHaveClass("aperta");
  });
});
