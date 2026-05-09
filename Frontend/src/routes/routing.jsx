// =====================================================
// routes/routing.jsx — Sistema de rutas de la app
// =====================================================
// Define TODAS las rutas de la aplicación.
//
// Tipos de ruta:
//   - Pública:     /login — accesible sin sesión
//   - Privada:     /dashboard, /vuelos, etc. — requiere token
//   - Admin only:  /aerolineas, /usuarios — requiere ID_Rol: 1
//
// PrivateRoute → verifica sesión en AuthContext
// adminOnly   → verifica que el rol sea Administrador (ID 1)
// =====================================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// ── Guardia de rutas ─────────────────────────────────
import PrivateRoute from '../components/PrivateRoute';

// ── Páginas ──────────────────────────────────────────
import LoginPage      from '../pages/LoginPage';
import DashboardPage  from '../pages/DashboardPage';
import VuelosPage     from '../pages/VuelosPage';
import ReservasPage   from '../pages/ReservasPage';
import PasajesPage    from '../pages/PasajesPage';
import AerolineasPage from '../pages/AerolineasPage';
import AvionesPage    from '../pages/AvionesPage';
import AsientosPage   from '../pages/AsientosPage';
import UsuariosPage   from '../pages/UsuariosPage';
import PerfilPage     from '../pages/PerfilPage';

const Routing = () => {
  return (
    <Router>
      <Routes>

        {/* ── Ruta raíz: redirige al dashboard ── */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* ── Ruta pública ── */}
        <Route path="/login" element={<LoginPage />} />

        {/* ── Rutas privadas (requieren sesión activa) ── */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/vuelos"
          element={
            <PrivateRoute>
              <VuelosPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/reservas"
          element={
            <PrivateRoute>
              <ReservasPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/pasajes"
          element={
            <PrivateRoute>
              <PasajesPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/perfil"
          element={
            <PrivateRoute>
              <PerfilPage />
            </PrivateRoute>
          }
        />

        {/* ── Rutas solo Admin (ID_Rol: 1) ── */}
        <Route
          path="/aerolineas"
          element={
            <PrivateRoute adminOnly>
              <AerolineasPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <PrivateRoute adminOnly>
              <UsuariosPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/aviones"
          element={
            <PrivateRoute adminOnly>
              <AvionesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/asientos"
          element={
            <PrivateRoute adminOnly>
              <AsientosPage />
            </PrivateRoute>
          }
        />

        {/* ── Ruta 404: redirige al dashboard ── */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </Router>
  );
};

export default Routing;