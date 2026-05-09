// =====================================================
// App.jsx — Raíz de la aplicación
// =====================================================
// Envuelve el sistema de rutas con el AuthProvider para
// que el contexto de autenticación esté disponible en
// TODOS los componentes de la app.
//
// Árbol de componentes:
//   <AuthProvider>       ← provee user, login, logout
//     <Routing />        ← BrowserRouter + todas las rutas
// =====================================================

import React from 'react';
import { AuthProvider } from './context/AuthContext';
import Routing from './routes/routing';

// Importamos los estilos globales una sola vez aquí
import './styles/global.css';

function App() {
  return (
    // AuthProvider debe envolver al Router para que
    // PrivateRoute y Navbar tengan acceso a useAuth()
    <AuthProvider>
      <Routing />
    </AuthProvider>
  );
}

export default App;
