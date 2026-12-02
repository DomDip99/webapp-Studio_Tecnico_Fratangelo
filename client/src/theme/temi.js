export const CHIAVE_TEMA = 'stlf-tema'
const TEMI = ['light', 'dark']

// Lo storage del browser può mancare o lanciare errori: in quel caso si usa il tema chiaro
export function leggiTema() {
  try {
    const salvato = localStorage.getItem(CHIAVE_TEMA)
    return TEMI.includes(salvato) ? salvato : 'light'
  } catch {
    return 'light'
  }
}

export function salvaTema(tema) {
  try {
    localStorage.setItem(CHIAVE_TEMA, tema)
  } catch {
    // senza storage la scelta vale solo finché la pagina resta aperta
  }
}