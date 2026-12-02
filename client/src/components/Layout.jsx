import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Button from "react-bootstrap/Button";
import { BsList } from "react-icons/bs";
import Sidebar from "./Sidebar.jsx";
import { useTitoloPagina } from "../hooks/useTitoloPagina.js";

function Layout() {
  useTitoloPagina();

  const [soloDaPagare, setSoloDaPagare] = useState(false);
  const [menuAperto, setMenuAperto] = useState(false);

  // Con il menu aperto, il tasto Esc lo chiude
  useEffect(() => {
    if (!menuAperto) return undefined;

    function chiudiConEsc(event) {
      if (event.key === "Escape") setMenuAperto(false);
    }

    document.addEventListener("keydown", chiudiConEsc);
    return () => document.removeEventListener("keydown", chiudiConEsc);
  }, [menuAperto]);

  return (
    <div className="app-shell">
      <Sidebar
        soloDaPagare={soloDaPagare}
        onToggleSoloDaPagare={() => setSoloDaPagare((v) => !v)}
        aperta={menuAperto}
        onChiudi={() => setMenuAperto(false)}
      />

      <div className="app-content">
        <header className="app-topbar d-lg-none">
          <Button
            type="button"
            variant="outline-secondary"
            aria-label="Apri menu"
            aria-expanded={menuAperto}
            aria-controls="menu-laterale"
            onClick={() => setMenuAperto(true)}
          >
            <BsList />
          </Button>
          <span className="fw-bold">STLF</span>
        </header>

        <main className="app-main p-3 p-lg-4">
          <Outlet context={{ soloDaPagare }} />
        </main>
      </div>

      {menuAperto && (
        <div
          className="app-backdrop d-lg-none"
          role="presentation"
          data-testid="sfondo-menu"
          onClick={() => setMenuAperto(false)}
        />
      )}
    </div>
  );
}

export default Layout;
