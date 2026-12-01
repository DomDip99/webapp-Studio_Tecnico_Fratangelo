import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext.js";
import { leggiTema, salvaTema } from "./temi.js";

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(leggiTema);

  // Bootstrap legge il tema da questo attributo sul tag <html>
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute("content", "#212529");
    document.documentElement.setAttribute("data-bs-theme", tema);
  }, [tema]);

  function cambiaTema() {
    const nuovo = tema === "dark" ? "light" : "dark";
    setTema(nuovo);
    salvaTema(nuovo);
  }

  return (
    <ThemeContext.Provider value={{ tema, cambiaTema }}>
      {children}
    </ThemeContext.Provider>
  );
}
