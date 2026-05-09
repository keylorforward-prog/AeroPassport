// =====================================================
// pages/LoginPage.jsx — Página de inicio de sesión
// =====================================================
// Ruta pública: /login
// Si el usuario ya tiene sesión activa → redirige a /dashboard.
// Al login exitoso guarda el usuario en AuthContext y navega.
// =====================================================

import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthService from '../services/authService';
import '../styles/login.css';
import '../styles/global.css';

const LoginPage = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  // Estado del formulario — campos del backend: email_usuario y password
  const [form, setForm] = useState({ email_usuario: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Si ya hay sesión, no mostramos el login
  if (user) return <Navigate to="/dashboard" replace />;

  // Actualiza el estado al escribir en cada input
  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError(''); // Limpia el error al modificar el form
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // POST /api/auth/login — retorna { message, token, user: {id, nombre, email, roles} }
      const data = await AuthService.login(form);

      // Guardamos el objeto user en el contexto global
      login(data.user);

      // Redirigimos al dashboard
      navigate('/dashboard');
    } catch (err) {
      // El backend retorna { message: '...' } en el body del error
      setError(err.response?.data?.message ?? 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Encabezado */}
        <div className="login-card__header">
          <span className="login-card__icon">✈️</span>
          <h1 className="login-card__title">AeropuertoPro</h1>
          <p className="login-card__subtitle">Sistema de gestión aeroportuaria</p>
        </div>

        {/* Formulario */}
        <form className="login-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label className="form-label" htmlFor="email_usuario">Correo electrónico</label>
            <input
              id="email_usuario"
              name="email_usuario"
              type="email"
              className="form-input"
              placeholder="admin@vuelos.com"
              value={form.email_usuario}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Error del servidor */}
          {error && <p className="error-msg">{error}</p>}

          <button
            type="submit"
            className="login-form__submit"
            disabled={loading}
          >
            {loading ? 'Verificando...' : 'Iniciar sesión'}
          </button>
        </form>

        {/* Credenciales de prueba para desarrollo */}
        <div className="login-hints">
          <p className="login-hints__title">Credenciales de prueba</p>
          <p>👑 Admin: admin@vuelos.com / Admin123!</p>
          <p>✈️ Usuario: juan@vuelos.com / Usuario123!</p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
