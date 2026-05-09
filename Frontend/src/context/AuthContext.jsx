// =====================================================
// context/AuthContext.jsx — Contexto global de autenticación
// =====================================================
// Provee el estado del usuario autenticado a toda la app.
// Evita "prop drilling" (pasar el usuario por 5 niveles de props).
//
// Expone:
//   - user       → objeto con id, nombre, email, roles (o null si no hay sesión)
//   - loading    → true mientras verifica sesión al cargar la app
//   - login(data)  → guarda el usuario en el contexto
//   - logout()     → limpia el contexto y llama al backend
// =====================================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import AuthService from '../services/authService';
import UsuarioService from '../services/usuarioService';

// Crea el contexto — será undefined si se usa fuera del Provider
const AuthContext = createContext(null);

// Hook personalizado para consumir el contexto de forma limpia
// Uso: const { user, login, logout } = useAuth();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return context;
};

// Provider que envuelve toda la app en main.jsx
export const AuthProvider = ({ children }) => {
  // Estado del usuario — null = no autenticado
  const [user, setUser] = useState(null);

  // Mientras verificamos si hay sesión activa no renderizamos la app
  const [loading, setLoading] = useState(true);

  // Al montar la app, intentamos recuperar el usuario desde localStorage
  // (guardado en el login anterior). Si no hay nada, limpiamos.
  useEffect(() => {
    const savedUser = localStorage.getItem('aeropuerto_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // Si el JSON está corrupto, limpiamos
        localStorage.removeItem('aeropuerto_user');
      }
    }
    setLoading(false);
  }, []);

  // ── login ─────────────────────────────────────────
  // Se llama desde LoginPage.jsx después de que el backend responde OK.
  // @param {Object} userData - { id, nombre, email, roles }
  const login = (userData) => {
    setUser(userData);
    // Guardamos en localStorage para persistir la sesión al recargar
    localStorage.setItem('aeropuerto_user', JSON.stringify(userData));
  };

  // ── logout ────────────────────────────────────────
  // Limpia el contexto, localStorage y llama al endpoint del backend
  // para que borre la cookie httpOnly.
  const logout = async () => {
    try {
      await AuthService.logout(); // Borra la cookie en el servidor
    } catch {
      // Si el backend falla igual limpiamos el estado local
    } finally {
      setUser(null);
      localStorage.removeItem('aeropuerto_user');
    }
  };

  // Valor que estará disponible en toda la app
  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
