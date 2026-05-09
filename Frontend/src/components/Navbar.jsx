// =====================================================
// components/Navbar.jsx — Barra de navegación global
// =====================================================
// Visible en todas las páginas autenticadas.
// Muestra los links de navegación según el rol del usuario.
// ID_Rol 1 = Administrador (ve menú completo)
// ID_Rol 2 = Usuario/Pasajero (ve solo sus secciones)
// =====================================================

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Verificamos si el usuario tiene rol de administrador (ID_Rol: 1)
  const esAdmin = user?.roles?.some(r => r.id === 1);

  // Obtiene las iniciales del nombre para el avatar
  const iniciales = user?.nombre
    ? user.nombre.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">

        {/* Logo */}
        <NavLink to="/dashboard" className="navbar__logo">
          <span className="navbar__logo-icon">✈️</span>
          <span>Aeropuerto<span>Pro</span></span>
        </NavLink>

        {/* Links de navegación */}
        <ul className="navbar__links">
          <li>
            <NavLink to="/dashboard" className="navbar__link">
              📊 Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/vuelos" className="navbar__link">
              🛫 Vuelos
            </NavLink>
          </li>
          <li>
            <NavLink to="/reservas" className="navbar__link">
              📑 Reservas
            </NavLink>
          </li>
          <li>
            <NavLink to="/pasajes" className="navbar__link">
              🎟️ Pasajes
            </NavLink>
          </li>

          {/* Solo para administradores */}
          {esAdmin && (
            <>
              <li>
                <NavLink to="/aerolineas" className="navbar__link">
                  🏢 Aerolíneas
                </NavLink>
              </li>
              <li>
                <NavLink to="/aviones" className="navbar__link">
                  ✈️ Aviones
                </NavLink>
              </li>
              <li>
                <NavLink to="/asientos" className="navbar__link">
                  💺 Asientos
                </NavLink>
              </li>
              <li>
                <NavLink to="/usuarios" className="navbar__link">
                  👥 Usuarios
                </NavLink>
              </li>
            </>
          )}
        </ul>

        {/* Sección derecha: usuario + logout */}
        <div className="navbar__right">
          <NavLink to="/perfil" className="navbar__user">
            <div className="navbar__avatar">{iniciales}</div>
            <span className="navbar__username">{user?.nombre ?? 'Usuario'}</span>
          </NavLink>
          <button className="navbar__logout" onClick={handleLogout}>
            🚪 Salir
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
