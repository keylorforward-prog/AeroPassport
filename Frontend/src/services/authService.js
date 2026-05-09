// =====================================================
// services/authService.js — Autenticación (Login / Register / Logout)
// =====================================================
// Consume los endpoints de /api/auth del backend.
// Estas son las ÚNICAS rutas públicas (no requieren token).
//
// FLUJO DE AUTENTICACIÓN:
//   1. El usuario llama a login()
//   2. El backend valida credenciales y responde con:
//      - Un campo "token" en el body (para Swagger)
//      - Una cookie httpOnly "token" (para la app)
//   3. El navegador guarda la cookie automáticamente.
//   4. Todas las peticiones siguientes (vía api.js)
//      envían la cookie gracias a withCredentials: true.
//
// CAMPOS REQUERIDOS POR EL BACKEND:
//   Login:
//     - email_usuario  (string, email válido)
//     - password       (string, texto plano — el back lo compara con el hash)
//
//   Register:
//     - nombre_usuario    (string, requerido)
//     - apellido_usuario  (string, requerido)
//     - email_usuario     (string, requerido, único)
//     - password          (string, requerido)
//     - telefono_usuario  (string, opcional)
//     - fecha_registro    (string, formato: YYYY-MM-DD, requerido)
//
//   Logout:
//     - Sin body. El backend limpia la cookie del lado del servidor.
// =====================================================

import api from './api';

const AuthService = {

  // ── LOGIN ────────────────────────────────────────────
  // POST /api/auth/login
  // @param {Object} credenciales - { email_usuario, password }
  // Retorna el objeto con message, token y user (id, nombre, email, roles)
  login: async (credenciales) => {
    const { data } = await api.post('/auth/login', credenciales);
    return data;
  },

  // ── REGISTER ─────────────────────────────────────────
  // POST /api/auth/register
  // El backend asigna automáticamente el rol de "Usuario" (ID_Rol: 2)
  // @param {Object} nuevoUsuario - { nombre_usuario, apellido_usuario,
  //   email_usuario, password, telefono_usuario?, fecha_registro }
  register: async (nuevoUsuario) => {
    const { data } = await api.post('/auth/register', nuevoUsuario);
    return data;
  },

  // ── LOGOUT ───────────────────────────────────────────
  // POST /api/auth/logout
  // El backend sobrescribe la cookie con una vacía que expira de inmediato
  logout: async () => {
    const { data } = await api.post('/auth/logout');
    return data;
  },
};

export default AuthService;
