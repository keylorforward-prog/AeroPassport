// =====================================================
// services/vueloService.js — CRUD de Vuelos
// =====================================================
// Consume los endpoints de /api/vuelos del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Las rutas POST / PUT / DELETE son solo para Administradores.
//
// CAMPOS DEL MODELO VUELO (backend — Models/Vuelo.js):
//   - ID_Vuelo               (auto, PK)
//   - ID_Avion               (requerido, integer, FK → AVION)
//   - ID_Aerolinea           (requerido, integer, FK → AEROLINEA)
//   - ID_Aeropuerto_Origen   (requerido, integer, FK → AEROPUERTO)
//   - ID_Aeropuerto_Destino  (requerido, integer, FK → AEROPUERTO)
//   - salida_programada      (requerido, datetime — ej: "2025-07-15T08:30:00")
//   - llegada_programada     (requerido, datetime — ej: "2025-07-15T12:00:00")
//   - estado_vuelo           (requerido, string 50)
//     Valores esperados: "Pendiente" | "En Curso" | "Atrasado" | "Abordando" | "Cancelado"
//   - preciobase_vuelo       (requerido, decimal 10,2 — precio base en USD)
//   - fecha_vuelo            (requerido, dateonly — ej: "2025-07-15")
//   - Timestamp              (auto, fecha de creación)
// =====================================================

import api from './api';

const VueloService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/vuelos
  // Incluye: aeropuerto origen, aeropuerto destino, avión y aerolínea
  // Retorna array de vuelos
  getAll: async () => {
    const { data } = await api.get('/vuelos');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/vuelos/:id
  // Incluye relaciones completas del vuelo (reservas, aeropuertos, etc.)
  // @param {number} id - ID_Vuelo
  getById: async (id) => {
    const { data } = await api.get(`/vuelos/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/vuelos  [Solo Admin]
  // @param {Object} vuelo - { ID_Avion, ID_Aerolinea, ID_Aeropuerto_Origen,
  //   ID_Aeropuerto_Destino, salida_programada, llegada_programada,
  //   estado_vuelo, preciobase_vuelo, fecha_vuelo }
  create: async (vuelo) => {
    const { data } = await api.post('/vuelos', vuelo);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/vuelos/:id  [Solo Admin]
  // Usado para actualizar estado del vuelo (ej: "Atrasado" → "Abordando")
  // @param {number} id - ID_Vuelo
  // @param {Object} vuelo - Campos a modificar (parcial)
  update: async (id, vuelo) => {
    const { data } = await api.put(`/vuelos/${id}`, vuelo);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/vuelos/:id  [Solo Admin]
  // @param {number} id - ID_Vuelo
  remove: async (id) => {
    const { data } = await api.delete(`/vuelos/${id}`);
    return data;
  },
};

export default VueloService;
