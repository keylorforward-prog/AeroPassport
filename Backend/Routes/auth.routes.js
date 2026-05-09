'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// auth.routes.js — Rutas para el registro, login y logout de usuarios
// Estas rutas son PÚBLICAS (no requieren token JWT)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { login, register, logout } = require('../Controllers/AuthController');

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: 🔑 Iniciar sesión
 *     description: |
 *       Autentica al usuario con su email y contraseña.
 *       Si las credenciales son correctas, el servidor genera un **JWT** y lo guarda
 *       en una cookie `httpOnly` llamada `token`.
 *       En Swagger UI, copia el token de la respuesta y úsalo en el botón **Authorize 🔒**.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Login exitoso — el JWT queda en la cookie `token`
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: 'Inicio de sesión exitoso' }
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:     { type: integer, example: 1 }
 *                     nombre: { type: string,  example: 'Juan' }
 *                     email:  { type: string,  example: 'juan@vuelos.com' }
 *                     roles:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:     { type: integer, example: 1 }
 *                           nombre: { type: string,  example: 'Administrador' }
 *       400:
 *         description: Faltan campos requeridos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Credenciales inválidas
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/login', login);

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: 📝 Registrar nuevo usuario
 *     description: |
 *       Crea un nuevo usuario en el sistema.
 *       Al registrarse, se le asigna automáticamente el rol **Usuario (ID_Rol = 2)**.
 *       Para obtener el rol de Administrador, un Admin debe asignarlo manualmente via `/api/usuario-roles`.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterInput'
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: 'Usuario registrado exitosamente. Ya puedes iniciar sesión.' }
 *       400:
 *         description: Faltan campos obligatorios o el email ya existe
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/register', register);

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: 🚪 Cerrar sesión
 *     description: |
 *       Cierra la sesión del usuario limpiando la cookie `httpOnly` del JWT.
 *       Después de este llamado, cualquier petición protegida retornará 401.
 *     security: []
 *     responses:
 *       200:
 *         description: Sesión cerrada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: 'Sesión cerrada exitosamente' }
 */
router.post('/logout', logout);

module.exports = router;
