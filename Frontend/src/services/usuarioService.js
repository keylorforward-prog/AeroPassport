// =====================================================
// services/usuarioService.js — Gestión de Usuarios
// =====================================================
// Consume los endpoints de /api/usuarios del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
//
// PERMISOS:
//   - getAll()    → Solo Administradores (ID_Rol: 1)
//   - getById()   → Usuario autenticado (solo su propio perfil idealmente)
//   - update()    → Usuario autenticado (solo sus propios datos)
//   - create()    → Solo Administradores (registro vía admin panel)
//   - remove()    → Solo Administradores
//
// CAMPOS DEL MODELO USUARIO (backend — Models/Usuario.js):
//   - ID_Usuario        (auto, PK)
//   - nombre_usuario    (requerido, string 100)
//   - apellido_usuario  (requerido, string 100)
//   - email_usuario     (requerido, string 150, único, formato email)
//   - password_usuario  (manejado solo en backend — nunca se envía al frontend)
//   - telefono_usuario  (opcional, string 20)
//   - tipo_usuario      (opcional, string 50 — ej: "Administrador" | "Pasajero")
//   - fecha_registro    (requerido, dateonly — formato: YYYY-MM-DD)
//   - timestamp         (auto, fecha de creación)
//
// NOTA: El campo password_usuario NUNCA se usa desde este service.
//       El cambio de contraseña debería ir por /api/auth/register o
//       un endpoint dedicado que aún no existe en el backend.
// =====================================================

import api from './api';

const UsuarioService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/usuarios  [Solo Admin]
  // Incluye: roles asignados, reservas y pasajes del usuario
  // Retorna array de usuarios (sin exponer password_usuario)
  getAll: async () => {
    const { data } = await api.get('/usuarios');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/usuarios/:id  [Autenticado]
  // @param {number} id - ID_Usuario
  getById: async (id) => {
    const { data } = await api.get(`/usuarios/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/usuarios  [Solo Admin]
  // Para crear usuarios con contraseña, usar authService.register() en su lugar.
  // @param {Object} usuario - { nombre_usuario, apellido_usuario, email_usuario,
  //   password, telefono_usuario?, tipo_usuario?, fecha_registro }
  create: async (usuario) => {
    const { data } = await api.post('/usuarios', usuario);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/usuarios/:id  [Autenticado]
  // No incluir password_usuario aquí — el backend no lo actualiza en este endpoint.
  // @param {number} id - ID_Usuario
  // @param {Object} usuario - { nombre_usuario?, apellido_usuario?,
  //   email_usuario?, telefono_usuario?, tipo_usuario?, fecha_registro? }
  update: async (id, usuario) => {
    const { data } = await api.put(`/usuarios/${id}`, usuario);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/usuarios/:id  [Solo Admin]
  // ⚠️ Si el usuario tiene reservas o pasajes activos, el backend
  //    devolverá un error de FK constraint.
  // @param {number} id - ID_Usuario
  remove: async (id) => {
    const { data } = await api.delete(`/usuarios/${id}`);
    return data;
  },
};

export default UsuarioService;
