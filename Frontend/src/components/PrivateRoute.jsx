// =====================================================
// components/PrivateRoute.jsx — Protección de rutas
// =====================================================
// Componente que envuelve rutas que requieren sesión.
// Si el usuario no está autenticado → redirige a /login.
// Si el acceso requiere un rol específico → redirige a /dashboard.
//
// Uso en routing.jsx:
//   <Route path="/vuelos" element={<PrivateRoute><Vuelos /></PrivateRoute>} />
//   <Route path="/admin" element={<PrivateRoute adminOnly><Admin /></PrivateRoute>} />
// =====================================================

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  // Mientras cargamos el estado de sesión, no redirigimos aún
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '120px' }}>
        <div className="spinner" />
      </div>
    );
  }

  // No hay sesión → login
  if (!user) return <Navigate to="/login" replace />;

  // Ruta exclusiva de admin y el usuario no tiene rol 1 → dashboard
  if (adminOnly) {
    const esAdmin = user.roles?.some(r => r.id === 1);
    if (!esAdmin) return <Navigate to="/dashboard" replace />;
  }

  // Todo OK → renderiza la página solicitada
  return children;
};

export default PrivateRoute;
