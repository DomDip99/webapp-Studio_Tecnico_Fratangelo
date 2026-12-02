import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { menu } from "../config/menu.js";

const voci = menu.flatMap((sezione) => sezione.items);

// Il titolo della scheda del browser segue la pagina: "Calendario · STLF"
export function useTitoloPagina() {
  const { pathname } = useLocation();
  const nome =
    pathname === "/login"
      ? "Accedi"
      : voci.find((voce) => voce.path === pathname)?.label;

  useEffect(() => {
    document.title = nome ? `${nome} · STLF` : "STLF";
  }, [nome]);
}