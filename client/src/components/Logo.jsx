import { useTheme } from "../theme/useTheme.js";
import logoChiaro from "../assets/logo-LF-trasparente.svg";
import logoScuro from "../assets/logo-LF-scuro.svg";

// Il logo ha proporzioni 4:5 (larghezza = 0,8 × altezza)
function Logo({ height = 40, className = "", suSfondoScuro = false }) {
  const { tema } = useTheme();
  const versineChiara = tema === "dark" || suSfondoScuro;
  return (
    <img
      src={versineChiara ? logoScuro : logoChiaro}
      alt=""
      height={height}
      width={Math.round(height * 0.8)}
      className={className}
    />
  );
}

export default Logo;
