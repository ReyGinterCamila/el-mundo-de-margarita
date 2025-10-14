import Header from "./components/Header";
import ThemeProvider from "./components/ThemeProvider";

import { useState } from 'react';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
      setDarkMode (!darkMode);
  };

  return (
    <div className={darkMode ? 'dark' : 'light'}>
      <button onClick={toggleTheme}>
        Cambiar a {darkMode ? 'modo claro' : 'modo oscuro'}
      </button>
      <h1>Nuestras creaciones</h1>
      <p>Descubrí un mundo de colores, texturas y detalles únicos</p>
      <button clasName='btn'> Ver Catálogo</button>
    </div>
  );
}

export default App;
