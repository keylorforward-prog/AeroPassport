// =====================================================
// main.jsx — Punto de entrada de la aplicación
// =====================================================
// Monta el componente raíz <App /> en el div#root del
// index.html. StrictMode activa advertencias extra en
// desarrollo (doble renderizado de efectos, etc.).
// =====================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
