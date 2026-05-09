'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// aeropuerto.routes.js — Rutas CRUD para Aeropuerto
// GET público | POST/PUT/DELETE → solo Administradores (ID_Rol = 1)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/AeropuertoController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;

/**
 * @openapi
 * /aeropuertos:
 *   get:
 *     tags: [Aeropuertos]
 *     summary: 🟢 Listar todos los aeropuertos
 *     description: Retorna todos los aeropuertos con sus vuelos de origen y destino. **Público**.
 *     security: []
 *     responses:
 *       200:
 *         description: Lista de aeropuertos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AeropuertoResponse'
 *       500:
 *         description: Error interno
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *   post:
 *     tags: [Aeropuertos]
 *     summary: 🔴 Crear un nuevo aeropuerto
 *     description: Crea un nuevo aeropuerto. **Solo Administradores.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AeropuertoInput'
 *     responses:
 *       201:
 *         description: Aeropuerto creado exitosamente
 *       400:
 *         description: Faltan campos obligatorios
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 */
router.get   ('/',    getAll);
router.post  ('/',    verifyToken, checkRole([ADMIN]), create);

/**
 * @openapi
 * /aeropuertos/{id}:
 *   get:
 *     tags: [Aeropuertos]
 *     summary: 🟢 Obtener un aeropuerto por ID
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del aeropuerto (ID_Aeropuerto)
 *     responses:
 *       200:
 *         description: Aeropuerto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AeropuertoResponse'
 *       404:
 *         description: Aeropuerto no encontrado
 *   put:
 *     tags: [Aeropuertos]
 *     summary: 🔴 Actualizar un aeropuerto
 *     description: Actualiza los datos de un aeropuerto. **Solo Administradores.**
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AeropuertoInput'
 *     responses:
 *       200:
 *         description: Aeropuerto actualizado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Aeropuerto no encontrado
 *   delete:
 *     tags: [Aeropuertos]
 *     summary: 🔴 Eliminar un aeropuerto
 *     description: Elimina un aeropuerto. **Solo Administradores.** ⚠️ Error de FK si tiene vuelos asociados.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Aeropuerto eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Aeropuerto no encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', verifyToken, checkRole([ADMIN]), update);
router.delete('/:id', verifyToken, checkRole([ADMIN]), remove);

module.exports = router;
