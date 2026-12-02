import Accordion from "react-bootstrap/Accordion";
import ListGroup from "react-bootstrap/ListGroup";
import Button from "react-bootstrap/Button";
import { NavLink, useLocation } from "react-router-dom";
import { BsPersonCircle, BsBoxArrowRight, BsX } from "react-icons/bs";
import dayjs from "dayjs";
import { sezioniVisibili } from "../config/menu.js";
import { useAuth } from "../auth/useAuth.js";
import ThemeToggle from "./ThemeToggle.jsx";
import Logo from "./Logo.jsx";

// "aperta" e "onChiudi" servono solo per il menu a scomparsa degli schermi piccoli
function Sidebar({
  soloDaPagare,
  onToggleSoloDaPagare,
  aperta = false,
  onChiudi = () => {},
}) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  const sezioni = sezioniVisibili(user.ruolo);
  const sezioneAttiva = sezioni.find((s) =>
    s.items.some((i) => i.path === pathname),
  )?.id;
  const voceCorrente = sezioni
    .flatMap((s) => s.items)
    .find((i) => i.path === pathname);
  const etichettaFiltro = voceCorrente?.filtro ?? "Solo voci da pagare";

  return (
    <aside
      id="menu-laterale"
      className={`app-sidebar${aperta ? " aperta" : ""}`}
    >
      <div className="app-sidebar-testata d-flex align-items-center justify-content-between pe-2">
        <NavLink
          to="/"
          onClick={onChiudi}
          className="d-flex align-items-center gap-2 p-3 fs-5 fw-bold text-white text-decoration-none"
        >
          <Logo height={32} suSfondoScuro />
          STLF
        </NavLink>
        <Button
          type="button"
          variant="link"
          className="d-lg-none text-white p-1"
          aria-label="Chiudi menu"
          onClick={onChiudi}
        >
          <BsX size={28} />
        </Button>
      </div>

      <Accordion defaultActiveKey={sezioneAttiva} flush>
        {sezioni.map((sezione) => (
          <Accordion.Item key={sezione.id} eventKey={sezione.id}>
            <Accordion.Header>{sezione.label}</Accordion.Header>
            <Accordion.Body className="p-0">
              <ListGroup variant="flush">
                {sezione.items.map(({ label, path, icon: Icon }) => (
                  <ListGroup.Item
                    key={path}
                    as={NavLink}
                    to={path}
                    onClick={onChiudi}
                    action
                  >
                    <Icon className="me-2" />
                    {label}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>

      <div className="mt-auto p-3 border-top">
        <Button
          variant={soloDaPagare ? "primary" : "outline-secondary"}
          size="sm"
          className="w-100 mb-3"
          aria-pressed={soloDaPagare}
          onClick={onToggleSoloDaPagare}
        >
          {etichettaFiltro}
        </Button>
        <div className="small text-muted text-center mb-3">
          {dayjs().format("dddd D MMMM YYYY")}
        </div>
        <ThemeToggle className="w-100 mb-3" />
        <div className="d-flex align-items-center mb-2">
          <BsPersonCircle className="me-2 fs-4" />
          <div className="lh-sm">
            <div className="fw-semibold">{user.nome}</div>
            <div className="small text-muted text-capitalize">{user.ruolo}</div>
          </div>
        </div>
        <Button
          variant="outline-danger"
          size="sm"
          className="w-100"
          onClick={logout}
        >
          <BsBoxArrowRight className="me-2" />
          Esci
        </Button>
      </div>
    </aside>
  );
}

export default Sidebar;
