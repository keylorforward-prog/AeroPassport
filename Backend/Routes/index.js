// =====================================================
// Routes/index.js  –  Registra todas las rutas de la API
// =====================================================
const router = require('express').Router();

// ── Autenticación (Login / Register) ──────────────────
router.use('/auth',          require('./auth.routes'));

// ── Entidades raíz (sin dependencias) ─────────────────
router.use('/aerolineas',    require('./aerolinea.routes'));
router.use('/aeropuertos',   require('./aeropuerto.routes'));
router.use('/roles',         require('./rol.routes'));
router.use('/usuarios',      require('./usuario.routes'));

// ── Tablas de relación y dependientes ─────────────────
router.use('/usuario-roles', require('./usuarioRol.routes'));
router.use('/aviones',       require('./avion.routes'));
router.use('/asientos',      require('./asiento.routes'));
router.use('/vuelos',        require('./vuelo.routes'));
router.use('/reservas',      require('./reserva.routes'));
router.use('/pasajes',       require('./pasaje.routes'));
router.use('/equipajes',     require('./equipaje.routes'));
router.use('/pagos',         require('./pago.routes'));

module.exports = router;
