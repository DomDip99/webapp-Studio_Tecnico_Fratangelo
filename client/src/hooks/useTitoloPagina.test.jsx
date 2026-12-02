import { renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { it, expect } from "vitest";
import { menu } from "../config/menu.js";
import { useTitoloPagina } from "./useTitoloPagina.js";

function titoloPer(percorso) {
  renderHook(() => useTitoloPagina(), {
    wrapper: ({ children }) => (
      <MemoryRouter initialEntries={[percorso]}>{children}</MemoryRouter>
    ),
  });
  return document.title;
}

const prima = menu[0].items[0];

it("usa il nome della voce di menu", () => {
  expect(titoloPer(prima.path)).toBe(`${prima.label} · STLF`);
});

it.each([
  ["/login", "Accedi · STLF"],
  ["/", "STLF"],
  ["/non-esiste", "STLF"],
])("in %s il titolo è %s", (percorso, atteso) => {
  expect(titoloPer(percorso)).toBe(atteso);
});