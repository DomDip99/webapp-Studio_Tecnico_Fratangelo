import Button from "react-bootstrap/Button";
import { BsMoonStars, BsSun } from "react-icons/bs";
import { useTheme } from "../theme/useTheme.js";

function ThemeToggle({ className }) {
  const { tema, cambiaTema } = useTheme();
  const scuro = tema === "dark";

  return (
    <Button
      type="button"
      variant="outline-secondary"
      size="sm"
      className={className}
      onClick={cambiaTema}
    >
      {scuro ? <BsSun className="me-2" /> : <BsMoonStars className="me-2" />}
      {scuro ? "Tema chiaro" : "Tema scuro"}
    </Button>
  );
}

export default ThemeToggle;
