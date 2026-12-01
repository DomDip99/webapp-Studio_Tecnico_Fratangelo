import { createContext } from 'react'

// Il valore predefinito permette di disegnare i componenti anche senza ThemeProvider (per esempio nei test)
export const ThemeContext = createContext({ tema: 'light', cambiaTema: () => {} })